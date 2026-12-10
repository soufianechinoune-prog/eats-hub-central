import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { requireSuperAdmin } from "../_shared/requireCaller.ts";
import { authenticateCronRequest } from "../_shared/cron-auth.ts";

const BASE = "https://gateway.myli.io/v2";
const GROUPS: Record<number, string> = {
  2611: "110e05b8-5136-45cc-a385-265360104844", // Chicken Street
  7451: "ce67f809-d017-41c5-8bd0-a98086cd3881", // TASTY CROUSTY
};
const BUDGET_MS = 110_000;
const PAGE = 200;
const Body = z.object({ mode: z.enum(["daily", "backfill", "locations"]).default("daily") });

// deno-lint-ignore no-explicit-any
type Any = any;
const iso = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");
const UBER_RE = /merchants\.ubereats\.com\/manager\/home\/([0-9a-f-]{36})\//i;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, s = 200) =>
    new Response(JSON.stringify(b), { status: s, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  // Cron (managed secret) or super admin / service
  if (authenticateCronRequest(req) !== null) {
    const refusal = await requireSuperAdmin(req);
    if (refusal) return refusal;
  }
  const raw = await req.text();
  let parsedBody: unknown = {};
  if (raw.trim()) { try { parsedBody = JSON.parse(raw); } catch { return json({ error: "invalid JSON" }, 400); } }
  const p = Body.safeParse(parsedBody);
  if (!p.success) return json({ error: p.error.flatten().fieldErrors }, 400);
  const mode = p.data.mode;

  const key = Deno.env.get("MYLI_API_KEY");
  if (!key) return json({ error: "MYLI_API_KEY missing" }, 500);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const started = Date.now();
  const left = () => BUDGET_MS - (Date.now() - started);

  async function myli(url: string): Promise<{ status: number; body: Any }> {
    for (let attempt = 0; attempt < 4; attempt++) {
      const r = await fetch(url, { headers: { Authorization: `Bearer ${key}`, Accept: "application/json" } });
      if (r.status === 429) {
        const wait = Math.min(Number(r.headers.get("retry-after") ?? 0) * 1000 || 15_000 * (attempt + 1), 60_000);
        await r.body?.cancel();
        if (left() < wait + 15_000) return { status: 429, body: null };
        await new Promise((res) => setTimeout(res, wait));
        continue;
      }
      const t = await r.text();
      let b: Any = null; try { b = JSON.parse(t); } catch { b = { detail: t.slice(0, 300) }; }
      return { status: r.status, body: b };
    }
    return { status: 429, body: null };
  }

  async function syncLocations(group: number) {
    const r = await myli(`${BASE}/locations?groups=${group}&limit=500`);
    if (r.status !== 200) throw new Error(`locations ${group}: HTTP ${r.status} ${r.body?.detail ?? ""}`);
    const rows = (r.body.data as Any[]).map((l) => {
      const pub = (n: string) => (l.publishers ?? []).find((x: Any) => x.name === n);
      return {
        myli_location_id: l.id, myli_group_id: group, chain_id: GROUPS[group],
        name: l.name, status: l.status, city: l.address?.city ?? null, postal_code: l.address?.postalCode || null,
        country_code: l.address?.countryCode || null,
        latitude: l.coordinates?.latitude ?? null, longitude: l.coordinates?.longitude ?? null,
        google_url: pub("Google")?.url ?? null,
        google_review_count: pub("Google")?.publisherNumReviews ?? null,
        uber_review_count: pub("Uber Eats")?.publisherNumReviews ?? null,
        deliveroo_review_count: pub("Deliveroo")?.publisherNumReviews ?? null,
        updated_at: new Date().toISOString(),
      };
    });
    // restaurant_id / match_method intentionally omitted: never overwritten here
    const { error } = await db.from("myli_locations").upsert(rows, { onConflict: "myli_location_id" });
    if (error) throw new Error(`locations upsert: ${error.message}`);
    return rows.length;
  }

  async function ensureLocations(group: number, ids: number[]) {
    const { data } = await db.from("myli_locations").select("myli_location_id").in("myli_location_id", ids);
    const known = new Set((data ?? []).map((x: Any) => Number(x.myli_location_id)));
    return ids.some((i) => !known.has(i));
  }

  async function upsertReviews(group: number, list: Any[]) {
    if (!list.length) return 0;
    const locIds = [...new Set(list.map((r) => Number(r.locationId)))];
    if (await ensureLocations(group, locIds)) await syncLocations(group);
    const rows = list.map((r) => ({
      myli_review_id: r.id, myli_location_id: r.locationId, chain_id: GROUPS[group],
      platform: r.publisher?.name ?? null, score: r.score ?? null,
      content: r.content || null, has_text: !!(r.content && String(r.content).trim()),
      published_at: r.publishedAt ?? null, responded: !!r.hasResponseContent,
      response_type: r.responseType || null, is_deleted: !!r.isDeleted,
      order_total: r.orderTotalPrice ?? null, order_external_id: r.orderExternalId || null,
      uber_store_uuid: (String(r.externalUrl ?? "").match(UBER_RE)?.[1] ?? null)?.toLowerCase() ?? null,
      last_changed_at: r.lastChangedAt ?? null,
    }));
    for (let i = 0; i < rows.length; i += 500) {
      const { error } = await db.from("myli_reviews").upsert(rows.slice(i, i + 500), { onConflict: "myli_review_id" });
      if (error) throw new Error(`reviews upsert: ${error.message}`);
    }
    return rows.length;
  }

  // Reads every page of a query; returns cursor when interrupted by the time budget.
  async function drain(group: number, firstUrl: string, onCursor?: (c: string | null) => Promise<void>) {
    let url: string | null = firstUrl, n = 0;
    while (url) {
      if (left() < 20_000) return { n, interrupted: true };
      const r = await myli(url);
      if (r.status === 429) return { n, interrupted: true };
      if (r.status !== 200) throw new Error(`reviews ${group}: HTTP ${r.status} ${r.body?.detail ?? ""}`);
      n += await upsertReviews(group, r.body.data ?? []);
      const next: string | null = r.body.metadata?.pagination?.nextCursor ?? null;
      if (onCursor) await onCursor(next);
      url = next ? `${BASE}/reviews?cursor=${encodeURIComponent(next)}&limit=${PAGE}` : null;
    }
    return { n, interrupted: false };
  }

  const report: Any = { mode, groups: {} };
  for (const group of Object.keys(GROUPS).map(Number)) {
    const g: Any = (report.groups[group] = { reviews: 0 });
    const { data: st } = await db.from("myli_sync_state").select("*").eq("myli_group_id", group).single();
    try {
      if (mode === "locations" || mode === "daily" || (mode === "backfill" && !st.backfill_cursor && st.backfill_next_month === st.backfill_from)) {
        g.locations = await syncLocations(group);
      }
      if (mode === "daily") {
        const end = new Date(), start = new Date(Date.now() - 10 * 86400_000);
        const a = await drain(group, `${BASE}/reviews?groups=${group}&startDate=${iso(start)}&endDate=${iso(end)}&limit=${PAGE}`);
        const b = await drain(group, `${BASE}/reviews?groups=${group}&changedStartDate=${iso(start)}&limit=${PAGE}`);
        g.reviews = a.n + b.n; g.interrupted = a.interrupted || b.interrupted;
        await db.from("myli_sync_state").update({ last_daily_at: new Date().toISOString(), last_run_at: new Date().toISOString(),
          reviews_upserted: st.reviews_upserted + g.reviews, last_error: null, updated_at: new Date().toISOString() }).eq("myli_group_id", group);
      } else if (mode === "backfill" && !st.backfill_done) {
        let month = new Date(`${st.backfill_next_month}T00:00:00Z`);
        let cursor: string | null = st.backfill_cursor;
        let total = 0;
        while (left() > 20_000 && month.getTime() <= Date.now()) {
          const nextMonth = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 1));
          const first = cursor
            ? `${BASE}/reviews?cursor=${encodeURIComponent(cursor)}&limit=${PAGE}`
            : `${BASE}/reviews?groups=${group}&startDate=${iso(month)}&endDate=${iso(nextMonth)}&limit=${PAGE}`;
          const m = month.toISOString().slice(0, 10);
          const res = await drain(group, first, async (c) => {
            await db.from("myli_sync_state").update({ backfill_cursor: c, backfill_next_month: m, updated_at: new Date().toISOString() }).eq("myli_group_id", group);
          });
          total += res.n;
          if (res.interrupted) { g.interrupted = true; break; }
          month = nextMonth; cursor = null;
          await db.from("myli_sync_state").update({ backfill_cursor: null, backfill_next_month: month.toISOString().slice(0, 10),
            backfill_done: month.getTime() > Date.now(), updated_at: new Date().toISOString() }).eq("myli_group_id", group);
        }
        g.reviews = total; g.next_month = month.toISOString().slice(0, 10); g.done = month.getTime() > Date.now();
        await db.from("myli_sync_state").update({ last_run_at: new Date().toISOString(), reviews_upserted: st.reviews_upserted + total,
          last_error: null }).eq("myli_group_id", group);
      }
    } catch (e) {
      g.error = (e as Error).message;
      await db.from("myli_sync_state").update({ last_error: g.error, error_count: (st?.error_count ?? 0) + 1, last_run_at: new Date().toISOString() }).eq("myli_group_id", group);
    }
    if (left() < 20_000) break;
  }
  const { data: m, error: me } = await db.rpc("myli_match_locations");
  report.matching = me ? { error: me.message } : m;
  const { data: states } = await db.from("myli_sync_state").select("backfill_done");
  report.backfill_done = (states ?? []).every((s: Any) => s.backfill_done);
  return json(report);
});
