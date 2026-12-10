import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { requireSuperAdmin } from "../_shared/requireCaller.ts";

const URLS = [
  "https://gateway.myli.io/v2/reviews?limit=5",
  "https://gateway.myli.io/v2/locations?limit=5",
  "https://gateway.myli.io/v2/groups",
  "https://gateway.myli.io/v2/listings?limit=5",
  "https://gateway.myli.io/v2/me",
  "https://gateway.myli.io/v2/organizations",
  "https://gateway.myli.io/v2/openapi.json",
  "https://gateway.myli.io/openapi.json",
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, s = 200) =>
    new Response(JSON.stringify(b), { status: s, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const refusal = await requireSuperAdmin(req);
  if (refusal) return refusal;

  const key = Deno.env.get("MYLI_API_KEY");
  if (!key) return json({ error: "MYLI_API_KEY missing" }, 500);
  let urls = URLS;
  if (req.method === "POST") {
    const raw = await req.text();
    if (raw.trim()) {
      let parsed: unknown;
      try { parsed = JSON.parse(raw); } catch { return json({ error: "invalid JSON body" }, 400); }
      const list = (parsed as { urls?: unknown })?.urls;
      if (list !== undefined) {
        if (!Array.isArray(list) || list.length === 0 || list.length > 50 ||
            !list.every((u) => typeof u === "string" && u.startsWith("https://gateway.myli.io/"))) {
          return json({ error: "urls must be a non-empty array (max 50) of URLs starting with https://gateway.myli.io/" }, 400);
        }
        urls = list as string[];
      }
    }
  }
  const db = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey);
  const results: { endpoint: string; http_status: number | null }[] = [];

  for (const endpoint of urls) {
    let status: number | null = null, body: unknown = null, bodyText: string | null = null;
    try {
      const r = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
        signal: AbortSignal.timeout(15000),
      });
      status = r.status;
      const text = await r.text();
      try { body = JSON.parse(text); } catch { bodyText = text.slice(0, 5000); }
    } catch (e) {
      bodyText = `fetch error: ${(e as Error).message}`.slice(0, 5000);
    }
    await db.from("myli_api_probe").insert({ endpoint, http_status: status, body, body_text: bodyText });
    results.push({ endpoint, http_status: status });
  }
  return json({ inserted: results.length, results });
});
