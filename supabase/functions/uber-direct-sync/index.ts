// Uber Direct — ingestion LECTURE SEULE des courses (GET /deliveries uniquement).
// Interdit : create/update/cancel delivery, webhooks. Aucune donnée client/coursier stockée.
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient, type SupabaseClient } from 'npm:@supabase/supabase-js@2'
import { z } from 'npm:zod@3'

const CS_CHAIN_ID = '110e05b8-5136-45cc-a385-265360104844'
const TC_CHAIN_ID = 'ce67f809-d017-41c5-8bd0-a98086cd3881'

// Un compte Uber Direct par enseigne. Un compte n'est lu que si son secret est configuré.
// Les identifiants client et compte ne sont pas secrets (ils figurent dans les URL d'API) ; seul le secret client l'est.
type Account = { key: 'cs' | 'tc'; chainId: string; customer: string | undefined; clientId: string | undefined; secret: string | undefined; cacheId: number }
const ACCOUNTS: Account[] = [
  { key: 'cs', chainId: CS_CHAIN_ID, customer: Deno.env.get('UBER_DIRECT_CUSTOMER_ID'), clientId: Deno.env.get('UBER_DIRECT_CLIENT_ID'), secret: Deno.env.get('UBER_DIRECT_CLIENT_SECRET'), cacheId: 1 },
  // Tasty Crousty : application « TASTY CROUSTY's App » (tableau de bord Uber Direct, rubrique Développeur), ajoutée le 10/12/2026.
  { key: 'tc', chainId: TC_CHAIN_ID, customer: 'daff6852-23fb-49dd-8453-b7e261639740', clientId: 'uiCA8Y15G0LMeHVMNzQ3Hp9kW76pPcLf', secret: Deno.env.get('UBER_DIRECT_TASTY_CLIENT_SECRET'), cacheId: 2 },
]
const API = 'https://api.uber.com/v1/customers'
const TOKEN_URL = 'https://auth.uber.com/oauth/v2/token'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

const Body = z.object({
  mode: z.enum(['probe', 'sync']).default('sync'),
  start_dt: z.string().datetime({ offset: true }).optional(),
  end_dt: z.string().datetime({ offset: true }).optional(),
  days_back: z.number().int().min(0).max(40).optional(),
  max_pages: z.number().int().min(1).max(500).default(200),
  account: z.enum(['cs', 'tc']).optional(),
})

type Rec = Record<string, unknown>
const obj = (v: unknown): Rec => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Rec) : {})
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null)
const str = (v: unknown): string | null => (typeof v === 'string' && v.length ? v : null)

// Lignes de frais présentes dans le manifeste (pas des produits)
const isDeliveryFee = (n: string) => /frais\s+de\s+livraison|delivery\s+fee/i.test(n)
const isServiceFee = (n: string) => /frais\s+de\s+service|service\s+fee/i.test(n)

function haversineKm(a: Rec, b: Rec): number | null {
  const la1 = num(a.lat), lo1 = num(a.lng), la2 = num(b.lat), lo2 = num(b.lng)
  if (la1 == null || lo1 == null || la2 == null || lo2 == null) return null
  const R = 6371, r = Math.PI / 180
  const dLa = (la2 - la1) * r, dLo = (lo2 - lo1) * r
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dLo / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 1000) / 1000
}

function parseAddress(raw: unknown): Rec {
  if (typeof raw === 'string') { try { return obj(JSON.parse(raw)) } catch { return {} } }
  return obj(raw)
}

// Copie expurgée conservée pour l'audit (montants, statuts, horodatages, manifeste).
function sanitized(d: Rec) {
  const pick = (w: Rec) => ({ status: w.status ?? null, status_timestamp: w.status_timestamp ?? null })
  const dropAddr = obj(obj(d.dropoff).detailed_address)
  return {
    id: d.id, external_id: d.external_id ?? null, status: d.status, complete: d.complete ?? null,
    fee: d.fee ?? null, currency: d.currency ?? null, tip: d.tip ?? null,
    created: d.created ?? null, updated: d.updated ?? null,
    pickup_eta: d.pickup_eta ?? null, dropoff_eta: d.dropoff_eta ?? null,
    batch_id: d.batch_id ?? null, dropoff_sequence_number: d.dropoff_sequence_number ?? null,
    undeliverable_reason: d.undeliverable_reason ?? null, refunds: d.refunds ?? null, manifest: d.manifest ?? null, manifest_items: d.manifest_items ?? null,
    pickup: { ...pick(obj(d.pickup)), name: obj(d.pickup).name ?? null, external_store_id: obj(d.pickup).external_store_id ?? null },
    dropoff: { ...pick(obj(d.dropoff)), city: dropAddr.city ?? null, zip_code: dropAddr.zip_code ?? dropAddr.postal_code ?? null },
  }
}

function toRow(d: Rec, mapping: Map<string, { restaurant_id: string | null; chain_id: string }>, defaultChain: string) {
  const pickup = obj(d.pickup), dropoff = obj(d.dropoff), manifest = obj(d.manifest)
  const storeId = str(pickup.external_store_id) ?? str(d.external_store_id)
  const items = Array.isArray(d.manifest_items) ? (d.manifest_items as Rec[]) : []
  let products = 0, allLines = 0, delFee: number | null = null, svcFee: number | null = null
  for (const it of items) {
    const name = String(it.name ?? '')
    const line = (num(it.price) ?? 0) * (num(it.quantity) ?? 1)
    allLines += line
    if (isDeliveryFee(name)) delFee = (delFee ?? 0) + line
    else if (isServiceFee(name)) svcFee = (svcFee ?? 0) + line
    else products += line
  }
  const totalValue = num(manifest.total_value)
  // Constat API : total_value = somme de TOUTES les lignes du manifeste (frais inclus), remises déduites.
  // Remise = somme(prix × qté, toutes lignes) − total_value, bornée à ≥ 0
  const discount = totalValue != null && items.length ? Math.max(0, Math.round(allLines - totalValue)) : null
  const created = str(d.created)
  const delivered = str(dropoff.status_timestamp)
  const deliveredMin = d.status === 'delivered' && created && delivered
    ? Math.round(((Date.parse(delivered) - Date.parse(created)) / 60000) * 10) / 10 : null
  const dropAddr = obj(dropoff.detailed_address)
  const map = storeId ? mapping.get(storeId) : undefined
  return {
    id: String(d.id),
    chain_id: map?.chain_id ?? defaultChain,
    external_id: str(d.external_id),
    external_store_id: storeId,
    pickup_name: str(pickup.name),
    restaurant_id: map?.restaurant_id ?? null,
    status: str(d.status),
    complete: typeof d.complete === 'boolean' ? d.complete : null,
    currency: str(d.currency),
    fee_cents: num(d.fee),
    tip_cents: num(d.tip),
    basket_value_cents: totalValue,
    products_gross_cents: items.length ? Math.round(products) : null,
    discount_cents: discount,
    client_delivery_fee_cents: delFee != null ? Math.round(delFee) : null,
    client_service_fee_cents: svcFee != null ? Math.round(svcFee) : null,
    distance_km: haversineKm(obj(pickup.location), obj(dropoff.location)),
    delivered_in_min: deliveredMin,
    created_at_uber: created,
    updated_at_uber: str(d.updated),
    batch_id: str(d.batch_id),
    dropoff_sequence_number: num(d.dropoff_sequence_number),
    undeliverable_reason: str(d.undeliverable_reason),
    refunds: d.refunds ?? null,
    dropoff_city: str(dropAddr.city),
    dropoff_zip: str(dropAddr.zip_code) ?? str(dropAddr.postal_code),
    raw_sanitized: sanitized(d),
    synced_at: new Date().toISOString(),
  }
}

async function getToken(admin: SupabaseClient, acc: Account): Promise<string> {
  const { data } = await admin.from('uber_direct_token_cache').select('access_token, expires_at').eq('id', acc.cacheId).maybeSingle()
  if (data && Date.parse(data.expires_at) - Date.now() > 3600_000) return data.access_token
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: acc.clientId ?? '',
      client_secret: acc.secret ?? '',
      grant_type: 'client_credentials', scope: 'eats.deliveries',
    }),
  })
  if (!res.ok) throw new Error(`token ${acc.key} ${res.status}`)
  const t = await res.json()
  // Cache 29 jours max (limite Uber : 100 demandes/heure)
  const ttl = Math.min(Number(t.expires_in ?? 2592000), 29 * 86400) * 1000
  await admin.from('uber_direct_token_cache').upsert({ id: acc.cacheId, access_token: t.access_token, expires_at: new Date(Date.now() + ttl).toISOString() })
  return t.access_token
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const url = Deno.env.get('SUPABASE_URL')!, srk = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const admin = createClient(url, srk)

  // Accès : service (cron) ou super admin uniquement
  const bearer = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  let allowed = bearer === srk
  if (!allowed && bearer) {
    const uc = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: `Bearer ${bearer}` } } })
    const { data } = await uc.rpc('is_super_admin')
    allowed = data === true
  }
  // Tâche planifiée (clé publique) : seule la fenêtre quotidienne J-3 → maintenant est permise,
  // au plus une fois toutes les 30 min, sans aucun paramètre.
  const parsed = Body.safeParse(await req.json().catch(() => ({})))
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400)
  let p = parsed.data
  let queueId: number | null = null
  if (!allowed) {
    // Relecture planifiée : une fenêtre de la file par appel, puis arrêt automatique de la tâche quand la file est vide.
    const { data: next } = await admin.from('uber_direct_resync_queue').select('id, window_start, window_end, attempts, account')
      .in('status', ['pending', 'error']).lt('attempts', 3).order('window_start').limit(1).maybeSingle()
    if (next) {
      queueId = next.id
      await admin.from('uber_direct_resync_queue').update({ status: 'running', attempts: next.attempts + 1, updated_at: new Date().toISOString() }).eq('id', next.id)
      p = { mode: 'sync', start_dt: next.window_start, end_dt: next.window_end, max_pages: 200, account: next.account ?? undefined } as typeof p
    }
  }
  if (!allowed && queueId == null) {
    const { count } = await admin.from('uber_direct_resync_queue').select('id', { count: 'exact', head: true }).in('status', ['pending', 'running'])
    if (!count) await admin.rpc('uber_direct_resync_stop')
    const { data: recent } = await admin.from('uber_direct_sync_runs').select('id')
      .gte('started_at', new Date(Date.now() - 30 * 60_000).toISOString()).limit(1)
    if (recent?.length) return json({ error: 'throttled' }, 429)
    p = { mode: 'sync', days_back: 3, max_pages: 200 }
  }
  const end = p.end_dt ? new Date(p.end_dt) : new Date()
  const start = p.start_dt ? new Date(p.start_dt) : new Date(end.getTime() - (p.days_back ?? 3) * 86400_000)
  const accounts = ACCOUNTS.filter((a) => a.customer && a.clientId && a.secret && (!p.account || a.key === p.account))
  if (!accounts.length) return json({ error: 'missing Uber Direct credentials' }, 500)

  const { data: runRow } = await admin.from('uber_direct_sync_runs')
    .insert({ window_start: start.toISOString(), window_end: end.toISOString(), mode: p.mode }).select('id').single()
  try {
    const { data: maps } = await admin.from('uber_direct_store_mapping').select('external_store_id, restaurant_id, chain_id')
    // Clé exacte : pickup.external_store_id (loc_*) = identifiant de lieu Châtaigne. Aucun rapprochement par nom.
    const { data: chMaps } = await admin.from('chataigne_location_mapping').select('chataigne_location_id, restaurant_id, chain_id')
    const chMap = new Map((chMaps ?? []).map((m) => [m.chataigne_location_id, m]))
    const mapping = new Map<string, { restaurant_id: string | null; chain_id: string }>()
    for (const m of maps ?? []) {
      const ch = chMap.get(m.external_store_id)
      mapping.set(m.external_store_id, { restaurant_id: m.restaurant_id ?? ch?.restaurant_id ?? null, chain_id: m.chain_id })
    }
    for (const [k, m] of chMap) if (!mapping.has(k) && m.restaurant_id) mapping.set(k, { restaurant_id: m.restaurant_id, chain_id: m.chain_id })
    const known = new Set((maps ?? []).map((m) => m.external_store_id))

    // Constat : l'API plafonne la pagination à 500 courses par fenêtre (offset ≥ 500 → vide).
    // On découpe donc en tranches de 6 h, redécoupées si une tranche atteint le plafond.
    let fetched = 0, upserted = 0, pages = 0
    const seenStores = new Map<string, { name: string | null; chain: string }>()
    let customer = '', token = '', acc = accounts[0]
    const CAP = 500
    const fetchWindow = async (ws: Date, we: Date): Promise<void> => {
      let offset = 0, got = 0
      const batch: Rec[] = []
      while (true) {
        const q = new URLSearchParams({ limit: '100', offset: String(offset), start_dt: ws.toISOString(), end_dt: we.toISOString() })
        const res = await fetch(`${API}/${customer}/deliveries?${q}`, { headers: { Authorization: `Bearer ${token}` } })
        if (!res.ok) throw new Error(`deliveries ${res.status}: ${(await res.text()).slice(0, 200)}`)
        const body = await res.json()
        const list = (Array.isArray(body.data) ? body.data : []) as Rec[]
        pages++
        batch.push(...list); got += list.length
        if (list.length < 100) break
        offset += 100
      }
      if (got >= CAP && we.getTime() - ws.getTime() > 15 * 60_000) {
        const mid = new Date((ws.getTime() + we.getTime()) / 2)
        await fetchWindow(ws, mid); await fetchWindow(mid, we); return
      }
      if (got >= CAP) throw new Error(`plafond atteint sur ${ws.toISOString()}`)
      // On garde TOUTES les courses renvoyées par Uber pour la tranche, sans les trier sur leur heure de création.
      // Constat du 27/11/2026 : Uber range une course selon une heure postérieure à sa création ; une course créée
      // dans les ~20 minutes avant la fin d'une tranche revenait dans la tranche suivante, où l'ancien filtre
      // (création dans la tranche) l'écartait. Résultat : aucune course créée entre 11 h 10 et 11 h 30, 17 h 10 et
      // 17 h 30, 23 h 10 et 23 h 30 (heure de Paris) depuis le 12/11. L'enregistrement par identifiant évite tout doublon.
      const rows = batch.map((d) => toRow(d, mapping, acc.chainId)).filter((r) => !!r.id)
      const uniq = [...new Map(rows.map((r) => [r.id, r])).values()]
      for (const r of uniq) if (r.external_store_id) seenStores.set(r.external_store_id, { name: r.pickup_name, chain: acc.chainId })
      fetched += got
      if (uniq.length) {
        for (const r of uniq) {
          if (r.distance_km != null && !(r.distance_km >= 0 && r.distance_km < 1000)) { console.warn('distance hors bornes', r.id, r.distance_km); r.distance_km = null }
          if (r.delivered_in_min != null && !(r.delivered_in_min >= 0 && r.delivered_in_min < 100000)) { console.warn('délai hors bornes', r.id, r.delivered_in_min); r.delivered_in_min = null }
        }
        const { error } = await admin.from('uber_direct_deliveries').upsert(uniq, { onConflict: 'id' })
        if (error) throw new Error(`upsert: ${error.message}`)
        upserted += uniq.length
      }
    }
    const byAccount: Record<string, number> = {}
    for (acc of accounts) {
      customer = acc.customer!
      token = await getToken(admin, acc)
      const before = fetched
      if (p.mode === 'probe') {
        const q = new URLSearchParams({ limit: '1', offset: '0', start_dt: start.toISOString(), end_dt: end.toISOString() })
        const res = await fetch(`${API}/${customer}/deliveries?${q}`, { headers: { Authorization: `Bearer ${token}` } })
        const body = await res.json()
        const d0 = obj((body.data ?? [])[0])
        return json({ dropoff_addr_keys: Object.keys(obj(obj(d0.dropoff).detailed_address)), sample: d0.id ? sanitized(d0) : null })
      }
      const STEP = 6 * 3600_000
      for (let t = start.getTime(); t < end.getTime(); t += STEP) {
        await fetchWindow(new Date(t), new Date(Math.min(t + STEP, end.getTime())))
      }
      byAccount[acc.key] = fetched - before
    }
    // Magasins inconnus : enregistrés non mappés (restaurant_id NULL), jamais devinés
    const unknown = [...seenStores].filter(([k]) => !known.has(k)).map(([k, v]) => {
      const ch = chMap.get(k)
      return { external_store_id: k, pickup_name: v.name, chain_id: ch?.chain_id ?? v.chain, restaurant_id: ch?.restaurant_id ?? null, match_method: ch?.restaurant_id ? 'chataigne_location_id' : null }
    })
    if (unknown.length) await admin.from('uber_direct_store_mapping').upsert(unknown, { onConflict: 'external_store_id', ignoreDuplicates: true })
    await admin.from('uber_direct_sync_runs').update({ finished_at: new Date().toISOString(), status: 'ok', fetched, upserted, pages }).eq('id', runRow?.id)
    const { error: refreshErr } = await admin.rpc('refresh_uber_direct_cost_mv')
    if (refreshErr) console.error('cost projection refresh failed', refreshErr.message)
    if (queueId != null) await admin.from('uber_direct_resync_queue').update({ status: 'done', result: { fetched, upserted, pages }, updated_at: new Date().toISOString() }).eq('id', queueId)
    return json({ ok: true, fetched, upserted, pages, by_account: byAccount, new_unmapped_stores: unknown.length })
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    await admin.from('uber_direct_sync_runs').update({ finished_at: new Date().toISOString(), status: 'error', error: msg }).eq('id', runRow?.id)
    if (queueId != null) await admin.from('uber_direct_resync_queue').update({ status: 'error', result: { error: msg }, updated_at: new Date().toISOString() }).eq('id', queueId)
    return json({ error: msg }, 502)
  }
})
