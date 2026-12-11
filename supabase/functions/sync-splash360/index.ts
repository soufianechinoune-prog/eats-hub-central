import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { splashHealthUpdate } from "./connectionHealth.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SPLASH_BASE_URL = "https://api2.splash360.fr";
const SPLASH_TOKEN_URL = `${SPLASH_BASE_URL}/oauth/v2/token`;
const SPLASH_CLIENT_ID = Deno.env.get("SPLASH_CLIENT_ID") ?? "4194_4aq9h0ehmhc0w4gkggsg0kk80wg4gg0s8wkoc8k0goksgsgc0o";
const SPLASH_CLIENT_SECRET = Deno.env.get("SPLASH_CLIENT_SECRET") ?? "5tjsus6ioj8ccow0o4ww4sggkss4k8sgckksg4o0kcsco0w0kc";

// ─── OAuth2 ─────────────────────────────────────────────────────────────────
async function getAccessToken(email: string, password: string): Promise<string> {
  const body = new URLSearchParams({
    grant_type: "password",
    client_id: SPLASH_CLIENT_ID,
    client_secret: SPLASH_CLIENT_SECRET,
    username: email,
    password,
  });
  const res = await fetch(SPLASH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`Auth Splash360 échouée (${res.status}): ${await res.text()}`);
  const data = await res.json();
  if (!data.access_token) throw new Error("Pas d'access_token");
  return data.access_token;
}

async function getUserProfile(token: string) {
  const res = await fetch(`${SPLASH_BASE_URL}/api/statistics/user`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`User profile error: ${res.status}`);
  return res.json();
}

async function fetchTurnover(
  token: string,
  endpoint: "salesturnover" | "ubersalesturnover" | "deliveroosalesturnover",
  year: number,
  month: number,
  granularity: "day" | "week" | "month" | "year",
  restaurantId: number,
  day: number = 1,
) {
  const url = `${SPLASH_BASE_URL}/api/v2/statistics/${endpoint}?year=${year}&month=${month}&day=${day}&granularity=${granularity}&restaurant=${restaurantId}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`${endpoint} error (${res.status}): ${await res.text()}`);
  return res.json();
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

const PLATFORM_MAP = {
  salesturnover: "global",
  ubersalesturnover: "uber_eats",
  deliveroosalesturnover: "deliveroo",
} as const;

function buildRow(
  splashId: number,
  date: string,
  granularity: string,
  platform: string,
  data: any
) {
  const d = data?.data ?? {};
  return {
    restaurant_splash_id: splashId,
    date,
    granularity,
    platform,
    revenue_ttc: Number(d?.ttc?.current ?? 0),
    revenue_ht: Number(d?.ht?.current ?? 0),
    vat_amount: Number(d?.tva?.current ?? 0),
    order_count: Math.round(Number(d?.count?.current ?? 0)),
    average_basket: Number(d?.averageBasket?.current ?? 0),
    n1_revenue_ttc: d?.ttc?.previous != null ? Number(d.ttc.previous) : null,
    n1_order_count: d?.count?.previous != null ? Math.round(Number(d.count.previous)) : null,
  };
}

// Helper extrait pour réutilisation par sync_all_active
async function runSync(opts: {
  supabase: any;
  token: string;
  year: number;
  month: number;
  granularity: "day" | "week" | "month" | "year";
  splashIds: number[];
  networkOnly: boolean;
  chainId: string;
  onError?: (error: unknown) => void;
  dayList?: number[]; // override pour scope=today
}): Promise<number> {
  const { supabase, token, year, month, granularity, splashIds, networkOnly, chainId } = opts;
  const allTargets = networkOnly ? [0] : [0, ...splashIds];

  const { data: mappingRows } = await supabase
    .from("splash360_restaurant_mapping")
    .select("restaurant_splash_id, restaurant_id")
    .eq("chain_id", chainId);
  const splashToRestaurantId = new Map<number, string>();
  for (const m of mappingRows ?? []) {
    if (m.restaurant_id) splashToRestaurantId.set(m.restaurant_splash_id, m.restaurant_id);
  }

  const dateRef = `${year}-${String(month).padStart(2, "0")}-01`;
  const rowsToUpsert: any[] = [];
  const CONCURRENCY = 5;
  const dayList: number[] = opts.dayList ?? (
    granularity === "day"
      ? Array.from({ length: daysInMonth(year, month) }, (_, i) => i + 1)
      : [1]
  );

  for (let i = 0; i < allTargets.length; i += CONCURRENCY) {
    const batch = allTargets.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(async (splashId) => {
      for (const day of dayList) {
        const dayDateRef = granularity === "day"
          ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
          : dateRef;
        for (const endpoint of ["salesturnover", "ubersalesturnover", "deliveroosalesturnover"] as const) {
          try {
            const data = await fetchTurnover(token, endpoint, year, month, granularity, splashId, day);
            const row: any = buildRow(splashId, dayDateRef, granularity, PLATFORM_MAP[endpoint], data);
            row.chain_id = chainId;
            const restoUuid = splashToRestaurantId.get(splashId);
            if (restoUuid) row.restaurant_id = restoUuid;
            rowsToUpsert.push(row);
          } catch (_e) {
            opts.onError?.(_e);
            // skip
          }
        }
      }
    }));
  }

  let inserted = 0;
  for (let i = 0; i < rowsToUpsert.length; i += 500) {
    const chunk = rowsToUpsert.slice(i, i + 500);
    const { error } = await supabase
      .from("splash360_daily_sales")
      .upsert(chunk, { onConflict: "chain_id,restaurant_splash_id,date,granularity,platform" });
    if (!error) inserted += chunk.length;
    else opts.onError?.(new Error(error.message));
  }
  return inserted;
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  let recordConnectionFailure: ((error: unknown) => Promise<void>) | undefined;
  try {
    const body = await req.json().catch(() => ({}));
    let {
      email,
      password,
      year,
      month,
      mode = "test",
      granularity = "month",
      restaurant_splash_ids,
      network_only = false,
      skip_network = false,
      chain_connection_id,
      days, // mode=sync, granularity=day : liste de jours du mois à relire (par défaut tout le mois)
      sync_all_active = false,
      scope = "today", // 'today' | 'month' — utilisé seulement avec sync_all_active
      only_chain_id, // si fourni, ne sync que cette chain (fan-out)
    } = body;

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const saveHealth = async (connectionId: string, error: unknown | null) => {
      const { error: writeError } = await supabaseAdmin
        .from("chain_pos_connections")
        .update(splashHealthUpdate(error))
        .eq("id", connectionId);
      if (writeError) console.error("[Splash360] État de connexion non enregistré:", writeError.message);
    };
    if (mode === "sync" && chain_connection_id) {
      recordConnectionFailure = (error) => saveHealth(chain_connection_id, error);
    }

    // ─── MODE: sync_all_active (cron) ─────────────────────────────────────
    // scope=today : J et J-1 uniquement (rapide, peu d'appels API)
    // scope=month : mois en cours complet — fan-out 1 invocation/chain pour éviter le CPU timeout
    if (sync_all_active) {
      let connQuery = supabaseAdmin
        .from("chain_pos_connections")
        .select("id, chain_id, credentials, account_label")
        .eq("connector_id", "splash360")
        .eq("is_active", true);
      if (only_chain_id) connQuery = connQuery.eq("chain_id", only_chain_id);
      const { data: connections, error: connErr } = await connQuery;
      if (connErr) throw new Error(`Failed to list active connections: ${connErr.message}`);

      const now = new Date();
      const targetYearC = now.getFullYear();
      const targetMonthC = now.getMonth() + 1;
      const today = now.getDate();
      const yesterday = today - 1;
      const todayDayList = yesterday >= 1 ? [yesterday, today] : [today];
      // Le 1er du mois, « la veille » est le dernier jour du mois précédent : il faut le relire aussi.
      // Constat du 28/11/2026 : sans cela, le dernier jour de chaque mois n'était lu que le soir même
      // (00 h 50 heure de Paris), avant la fermeture des restaurants. Octobre 2026 : 357 tickets et 16 272 €
      // manquants sur le réseau Chicken Street (Reims : 32 tickets, 379,56 €).
      const prevMonthLastDay = yesterday >= 1 ? null : (() => {
        const d = new Date(Date.UTC(targetYearC, targetMonthC - 1, 0));
        return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
      })();

      // En scope=month sans only_chain_id : fan-out 1 invocation par chain
      if (scope === "month" && !only_chain_id && (connections?.length ?? 0) > 1) {
        const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
        const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
        const dispatched: any[] = [];
        for (const conn of connections ?? []) {
          // fire-and-forget
          fetch(`${supabaseUrl}/functions/v1/sync-splash360`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${serviceKey}`,
              apikey: serviceKey,
            },
            body: JSON.stringify({
              sync_all_active: true,
              scope: "month",
              only_chain_id: conn.chain_id,
              trigger_source: "fan-out",
            }),
          }).catch(() => {});
          dispatched.push({ chain_id: conn.chain_id });
        }
        return new Response(
          JSON.stringify({ success: true, fan_out: true, dispatched }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const results: any[] = [];
      for (const conn of connections ?? []) {
        const creds = (conn.credentials ?? {}) as Record<string, string>;
        if (!creds.email || !creds.password) {
          await saveHealth(conn.id, new Error("Identifiants Splash manquants"));
          results.push({ chain_id: conn.chain_id, skipped: true, reason: "missing creds" });
          continue;
        }
        try {
          const token = await getAccessToken(creds.email, creds.password);
          const profile = await getUserProfile(token);
          const restosMeta = profile?.restos ?? [];
          const splashIds = restosMeta.map((r: any) => r.id);

          // Auto-populate mapping
          if (restosMeta.length > 0) {
            await supabaseAdmin
              .from("splash360_restaurant_mapping")
              .upsert(
                restosMeta.map((r: any) => ({
                  restaurant_splash_id: r.id,
                  splash_name: r.nom,
                  chain_id: conn.chain_id,
                })),
                { onConflict: "restaurant_splash_id", ignoreDuplicates: true }
              );
          }

          let syncError: unknown | null = null;
          const onError = (error: unknown) => { syncError ??= error; };
          let inserted = await runSync({
            supabase: supabaseAdmin,
            token,
            year: targetYearC,
            month: targetMonthC,
            granularity: "day",
            splashIds,
            networkOnly: false,
            chainId: conn.chain_id,
            onError,
            dayList: scope === "today" ? todayDayList : undefined,
          });
          if (scope === "today" && prevMonthLastDay) {
            inserted += await runSync({
              supabase: supabaseAdmin,
              token,
              year: prevMonthLastDay.year,
              month: prevMonthLastDay.month,
              granularity: "day",
              splashIds,
              networkOnly: false,
              chainId: conn.chain_id,
              onError,
              dayList: [prevMonthLastDay.day],
            });
          }

          // Fenêtre glissante 15 jours : Splash peut remonter des ventes en retard
          // (coupure de connexion). On repasse aussi la fin du mois précédent.
          if (scope === "month" && today <= 15) {
            const prev = new Date(targetYearC, targetMonthC - 2, 1);
            const prevYear = prev.getFullYear();
            const prevMonth = prev.getMonth() + 1;
            const lastDay = daysInMonth(prevYear, prevMonth);
            const firstDay = Math.max(1, lastDay - (15 - today));
            const prevDays = Array.from({ length: lastDay - firstDay + 1 }, (_, i) => firstDay + i);
            inserted += await runSync({
              supabase: supabaseAdmin,
              token,
              year: prevYear,
              month: prevMonth,
              granularity: "day",
              splashIds,
              networkOnly: false,
              chainId: conn.chain_id,
              onError,
              dayList: prevDays,
            });
          }

          // Preserve the existing partial-sync timestamp without claiming a full success.
          if (syncError !== null) {
            await supabaseAdmin.from("chain_pos_connections")
              .update({ last_sync_at: new Date().toISOString() }).eq("id", conn.id);
          }
          await saveHealth(conn.id, syncError);

          results.push({ chain_id: conn.chain_id, scope, inserted });
        } catch (e: any) {
          await saveHealth(conn.id, e);
          results.push({ chain_id: conn.chain_id, error: e.message });
        }
      }
      return new Response(
        JSON.stringify({ success: true, scope, processed: results.length, results }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }



    // ─── Si chain_connection_id fourni, charger les credentials ─────────
    let resolvedChainId: string | null = null;
    if (chain_connection_id) {
      const { data: conn, error: cErr } = await supabaseAdmin
        .from("chain_pos_connections")
        .select("credentials, chain_id")
        .eq("id", chain_connection_id)
        .eq("is_active", true)
        .maybeSingle();
      if (cErr) throw new Error(`Connection lookup failed: ${cErr.message}`);
      if (!conn) throw new Error("Connection introuvable ou inactive");
      const creds = (conn.credentials ?? {}) as Record<string, string>;
      if (!email) email = creds.email;
      if (!password) password = creds.password;
      resolvedChainId = conn.chain_id;
    }

    // Fallback sur les secrets globaux
    email = email || Deno.env.get("SPLASH_EMAIL");
    password = password || Deno.env.get("SPLASH_PASSWORD");

    if (!email || !password) {
      await recordConnectionFailure?.(new Error("Identifiants Splash manquants"));
      return new Response(
        JSON.stringify({ error: "email/password manquants (body, chain_connection_id ou secrets SPLASH_EMAIL/SPLASH_PASSWORD)" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const targetYear = year || new Date().getFullYear();
    const targetMonth = month || new Date().getMonth() + 1;

    console.log(`[Splash360] Auth ${email}...`);
    const token = await getAccessToken(email, password);
    console.log(`[Splash360] Token OK ✅`);

    // ─── MODE TEST ────────────────────────────────────────────────────────
    if (mode === "test") {
      const [profile, sales, uberSales, deliverooSales] = await Promise.all([
        getUserProfile(token).catch(e => ({ error: e.message })),
        fetchTurnover(token, "salesturnover", targetYear, targetMonth, granularity, 0).catch(e => ({ error: e.message })),
        fetchTurnover(token, "ubersalesturnover", targetYear, targetMonth, granularity, 0).catch(e => ({ error: e.message })),
        fetchTurnover(token, "deliveroosalesturnover", targetYear, targetMonth, granularity, 0).catch(e => ({ error: e.message })),
      ]);
      return new Response(
        JSON.stringify({
          success: true,
          period: `${targetYear}-${String(targetMonth).padStart(2, "0")}`,
          profile, sales, uber_sales: uberSales, deliveroo_sales: deliverooSales,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // ─── MODE BACKFILL (déprécié) ─────────────────────────────────────────
    // Le backfill est désormais orchestré côté client via plusieurs appels
    // mode=sync ciblés (year/month). Cela évite le timeout CPU edge function.
    if (mode === "backfill") {
      return new Response(
        JSON.stringify({
          error: "Mode backfill déprécié. Utilisez plusieurs appels mode=sync avec year/month côté client.",
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // ─── MODE SYNC ────────────────────────────────────────────────────────
    if (mode === "sync") {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
      );

      if (!resolvedChainId) {
        return new Response(
          JSON.stringify({ error: "chain_connection_id requis (chain_id introuvable)" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const chainId = resolvedChainId;

      // 1. Liste des restos cibles
      let splashIds: number[];
      let restosMeta: { id: number; nom: string }[] = [];
      if (network_only) {
        splashIds = [];
      } else if (Array.isArray(restaurant_splash_ids) && restaurant_splash_ids.length > 0) {
        splashIds = restaurant_splash_ids.map(Number);
      } else {
        const profile = await getUserProfile(token);
        restosMeta = profile?.restos ?? [];
        splashIds = restosMeta.map((r: any) => r.id);
      }
      const allTargets = network_only
        ? [0]
        : (skip_network ? splashIds : [0, ...splashIds]);

      const dateRef = `${targetYear}-${String(targetMonth).padStart(2, "0")}-01`;
      console.log(`[Splash360] Sync ${allTargets.length} restos pour ${dateRef} (${granularity}) chain=${chainId}`);

      // 2. Charger le mapping splash_id → restaurant_id (scopé à la chain)
      const { data: mappingRows } = await supabase
        .from("splash360_restaurant_mapping")
        .select("restaurant_splash_id, restaurant_id")
        .eq("chain_id", chainId);
      const splashToRestaurantId = new Map<number, string>();
      for (const m of mappingRows ?? []) {
        if (m.restaurant_id) splashToRestaurantId.set(m.restaurant_splash_id, m.restaurant_id);
      }

      // 3. Auto-populer la table de mapping avec les restos vus (sans matching, juste les noms)
      if (restosMeta.length > 0) {
        const mappingUpsert = restosMeta.map((r) => ({
          restaurant_splash_id: r.id,
          splash_name: r.nom,
          chain_id: chainId,
        }));
        await supabase
          .from("splash360_restaurant_mapping")
          .upsert(mappingUpsert, { onConflict: "restaurant_splash_id", ignoreDuplicates: true });
      }

      const rowsToUpsert: any[] = [];
      const errors: any[] = [];
      const CONCURRENCY = 5;

      // Pour granularity=day, on doit boucler sur chaque jour du mois (l'API renvoie 1 point par appel)
      const monthDays = Array.from({ length: daysInMonth(targetYear, targetMonth) }, (_, i) => i + 1);
      const wantedDays = Array.isArray(days) ? days.map(Number).filter((d) => monthDays.includes(d)) : [];
      const dayList: number[] =
        granularity === "day"
          ? (wantedDays.length > 0 ? wantedDays : monthDays)
          : [1];

      for (let i = 0; i < allTargets.length; i += CONCURRENCY) {
        const batch = allTargets.slice(i, i + CONCURRENCY);
        await Promise.all(batch.map(async (splashId) => {
          for (const day of dayList) {
            const dayDateRef = granularity === "day"
              ? `${targetYear}-${String(targetMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`
              : dateRef;
            for (const endpoint of ["salesturnover", "ubersalesturnover", "deliveroosalesturnover"] as const) {
              try {
                const data = await fetchTurnover(token, endpoint, targetYear, targetMonth, granularity, splashId, day);
                const row: any = buildRow(splashId, dayDateRef, granularity, PLATFORM_MAP[endpoint], data);
                row.chain_id = chainId;
                const restoUuid = splashToRestaurantId.get(splashId);
                if (restoUuid) row.restaurant_id = restoUuid;
                rowsToUpsert.push(row);
              } catch (e: any) {
                errors.push({ splashId, day, endpoint, error: e.message });
              }
            }
          }
        }));
      }

      let inserted = 0;
      for (let i = 0; i < rowsToUpsert.length; i += 500) {
        const chunk = rowsToUpsert.slice(i, i + 500);
        const { error } = await supabase
          .from("splash360_daily_sales")
          .upsert(chunk, { onConflict: "chain_id,restaurant_splash_id,date,granularity,platform" });
        if (error) {
          errors.push({ batch_start: i, error: error.message });
        } else {
          inserted += chunk.length;
        }
      }

      // Mettre à jour last_sync_at si on a un chain_connection_id
      if (chain_connection_id) {
        await supabaseAdmin
          .from("chain_pos_connections")
          .update({ last_sync_at: new Date().toISOString() })
          .eq("id", chain_connection_id);
        await saveHealth(chain_connection_id, errors.length > 0 ? new Error(errors[0].error) : null);
      }

      return new Response(
        JSON.stringify({
          success: true,
          mode: "sync",
          period: dateRef,
          granularity,
          targets_count: allTargets.length,
          mapping_loaded: splashToRestaurantId.size,
          rows_upserted: inserted,
          errors_count: errors.length,
          errors: errors.slice(0, 20),
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: `mode inconnu : ${mode}` }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: any) {
    await recordConnectionFailure?.(error);
    console.error("[Splash360] Erreur:", error.message);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
