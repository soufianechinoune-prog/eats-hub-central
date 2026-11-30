-- Gain livraison WhatsApp : vue globale « ce qui reste au restaurant », en livraison et à emporter.
--
-- Pourquoi (30/11/2026) : « gain livraison » et « écart vs emporté » n'étaient pas compris. La page raisonne maintenant
-- au global, comme le réseau pilote le canal : tout ce que le client paie en plus des produits (markup, frais de
-- livraison, frais de service) moins tout ce que le restaurant paie (course Uber Direct, frais Châtaigne, frais de
-- paiement). Le même calcul est fait pour la même commande à emporter. Objectif : 0 €.
--
-- 1. Frais de paiement Chicken Street : 1,5 % + 0,25 € par commande (indiqué par le responsable le 30/11/2026 ;
--    recoupé avec les factures Châtaigne d'Argenteuil et de Belfort : 0,65 € et 0,71 € par commande livrée).
-- 2. Frais Châtaigne par paliers (négociés pour Chicken Street, par restaurant) : 1 € HT par commande jusqu'à la 129e,
--    0 € de la 130e à la 300e, 1 € au-delà. Les paliers sont un réglage (chataigne_fee_tiers), pas du code.
--    Le total du mois est réparti sur toutes les commandes terminées du restaurant ce mois-là : une commande livrée
--    et une commande à emporter portent donc le même frais moyen.
--    Approximation : le mois calendaire est utilisé, alors que Châtaigne facture de date à date (ex. du 23 au 23).
--    À confirmer avec Châtaigne : les deux factures vues comptent 125 commandes facturées, pas 129.
-- 3. Les fonctions de la page renvoient en plus les frais de service, Châtaigne et paiement (sommes), pour calculer
--    le reste en livraison et à emporter.

ALTER TABLE public.chataigne_channel_fees ADD COLUMN IF NOT EXISTS chataigne_fee_tiers jsonb;
COMMENT ON COLUMN public.chataigne_channel_fees.chataigne_fee_tiers IS
  'Paliers du frais Châtaigne par restaurant et par mois : liste de {"up_to": rang de la dernière commande du palier (null = sans limite), "fee": frais par commande}. NULL = frais unique chataigne_fee_eur.';

UPDATE public.chataigne_channel_fees SET stripe_pct = 0.015, stripe_fixed_eur = 0.25, updated_at = now(),
  chataigne_fee_tiers = '[{"up_to": 129, "fee": 1}, {"up_to": 300, "fee": 0}, {"up_to": null, "fee": 1}]'::jsonb,
  note = 'Frais de paiement : 1,5 % + 0,25 € par commande, sans TVA (indiqué le 30/11/2026, recoupé avec les factures Châtaigne d''Argenteuil et de Belfort). Frais Châtaigne : 1 € HT autoliquidé par commande jusqu''à la 129e commande du mois du restaurant, 0 € de la 130e à la 300e, 1 € au-delà ; le total du mois est réparti sur toutes les commandes du restaurant.'
WHERE chain_id = '110e05b8-5136-45cc-a385-265360104844';

CREATE OR REPLACE FUNCTION public.chataigne_fee_bill(p_orders numeric, p_tiers jsonb, p_flat numeric)
 RETURNS numeric
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  SELECT CASE
    WHEN p_orders IS NULL THEN NULL
    WHEN p_tiers IS NULL OR jsonb_typeof(p_tiers) <> 'array' THEN p_orders * p_flat
    ELSE (
      SELECT COALESCE(SUM(GREATEST(LEAST(p_orders, COALESCE(t.up_to, p_orders)) - t.prev, 0) * t.fee), 0)
      FROM (
        SELECT (e.v ->> 'up_to')::numeric AS up_to, (e.v ->> 'fee')::numeric AS fee,
          COALESCE(LAG((e.v ->> 'up_to')::numeric) OVER (ORDER BY e.ord), 0) AS prev
        FROM jsonb_array_elements(p_tiers) WITH ORDINALITY AS e(v, ord)
      ) t
    )
  END;
$function$;
REVOKE ALL ON FUNCTION public.chataigne_fee_bill(numeric, jsonb, numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chataigne_fee_bill(numeric, jsonb, numeric) TO service_role;

CREATE OR REPLACE FUNCTION public.chataigne_delivery_gain_base(p_start date, p_end date, p_restaurant_ids uuid[], p_tax text)
 RETURNS TABLE(order_id uuid, short_id text, restaurant_id uuid, chain_id uuid, order_datetime timestamptz, no_offer boolean,
   offer_kind text, offer_label text, total_amount numeric, paid_amount numeric, discount numeric,
   items_delivery numeric, items_takeaway numeric, markup numeric, delivery_fee numeric, service_fee numeric,
   real_cost numeric, distance_km numeric, gain numeric, service_extra numeric, stripe_extra numeric, takeaway_gap numeric,
   item_qty numeric, qty_ref_resto numeric, qty_ref_version numeric, qty_ref_grid numeric, qty_no_ref numeric,
   chataigne_fee numeric, stripe_fee numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET statement_timeout TO '30s'
AS $function$
  WITH c AS (
    SELECT x.*, COALESCE((
        SELECT SUM((s.value -> 'amount' ->> 'amount')::numeric)
        FROM public.chataigne_orders o,
          jsonb_array_elements(CASE WHEN jsonb_typeof(o.raw_payload -> 'charges') = 'array' THEN o.raw_payload -> 'charges' ELSE '[]'::jsonb END) s
        WHERE o.id = x.order_id AND s.value ->> 'type' = 'service'), 0) AS svc_ttc
    FROM public.chataigne_delivery_gain_core(p_start, p_end, p_restaurant_ids) x
  ),
  mo AS (
    -- Commandes terminées du mois (livraison et emporté), par restaurant : c'est sur ce nombre que portent les paliers Châtaigne.
    SELECT o.restaurant_id AS rid, date_trunc('month', o.order_datetime AT TIME ZONE 'Europe/Paris')::date AS m, COUNT(*)::numeric AS n
    FROM public.chataigne_orders o
    WHERE o.restaurant_id = ANY(p_restaurant_ids) AND o.status = 'completed'
      AND o.order_datetime >= (date_trunc('month', p_start::timestamp) AT TIME ZONE 'Europe/Paris')
      AND o.order_datetime < ((date_trunc('month', p_end::timestamp) + interval '1 month') AT TIME ZONE 'Europe/Paris')
    GROUP BY 1, 2
  ),
  k AS (
    SELECT c.*,
      -- frais Châtaigne du mois du restaurant (paliers), répartis sur toutes ses commandes du mois
      ROUND(public.chataigne_fee_bill(mo.n, f.chataigne_fee_tiers, f.chataigne_fee_eur) / NULLIF(mo.n, 0), 2) AS chat,
      f.stripe_pct, f.stripe_fixed_eur,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_items ELSE 1 END AS di,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_customer_fees ELSE 1 END AS df,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_uber_direct ELSE 1 END AS du
    FROM c
    LEFT JOIN public.chataigne_channel_fees f ON f.chain_id = c.chain_id
    LEFT JOIN public.chataigne_vat_rates v ON v.chain_id = c.chain_id
    LEFT JOIN mo ON mo.rid = c.restaurant_id AND mo.m = date_trunc('month', c.order_datetime AT TIME ZONE 'Europe/Paris')::date
  ),
  r AS (
    SELECT k.*,
      ROUND(k.markup / k.di, 2) AS mk,
      ROUND((k.total_amount - k.delivery_fee - k.svc_ttc) / k.di, 2) AS art,
      ROUND(k.delivery_fee / k.df, 2) AS liv,
      ROUND(k.svc_ttc / k.df, 2) AS svc,
      ROUND(k.real_cost / k.du, 2) AS ud,
      ROUND(k.discount / k.di, 2) AS disc,
      ROUND((k.svc_ttc - k.takeaway_service_fee) / k.df, 2) AS svcx,
      -- les frais de paiement n'ont pas de TVA et portent sur le montant TTC payé par le client
      ROUND(k.stripe_pct * (k.markup + k.delivery_fee + k.svc_ttc - k.takeaway_service_fee), 2) AS stripex,
      ROUND(k.total_amount * k.stripe_pct + k.stripe_fixed_eur, 2) AS stripe
    FROM k
  )
  SELECT r.order_id, r.short_id, r.restaurant_id, r.chain_id, r.order_datetime, r.no_offer, r.offer_kind, r.offer_label,
    r.art + r.liv + r.svc, r.art + r.liv + r.svc - r.disc, r.disc,
    r.art, r.art - r.mk, r.mk, r.liv, r.svc,
    r.ud, r.distance_km, r.mk + r.liv - r.ud, r.svcx, r.stripex, r.mk + r.liv - r.ud + r.svcx - r.stripex,
    r.item_qty, r.qty_ref_resto, r.qty_ref_version, r.qty_ref_grid, r.qty_no_ref, r.chat, r.stripe
  FROM r;
$function$;
REVOKE ALL ON FUNCTION public.chataigne_delivery_gain_base(date, date, uuid[], text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chataigne_delivery_gain_base(date, date, uuid[], text) TO service_role;

DROP FUNCTION IF EXISTS public.get_chataigne_delivery_gain_settings(uuid);
CREATE FUNCTION public.get_chataigne_delivery_gain_settings(p_chain_id uuid)
 RETURNS TABLE(vat_items numeric, vat_customer_fees numeric, vat_uber_direct numeric, vat_note text, stripe_pct numeric, stripe_fixed_eur numeric,
   chataigne_fee_eur numeric, chataigne_fee_tiers jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT v.vat_items, v.vat_customer_fees, v.vat_uber_direct, v.note, f.stripe_pct, f.stripe_fixed_eur, f.chataigne_fee_eur, f.chataigne_fee_tiers
  FROM public.chains ch
  LEFT JOIN public.chataigne_vat_rates v ON v.chain_id = ch.id
  LEFT JOIN public.chataigne_channel_fees f ON f.chain_id = ch.id
  WHERE ch.id = p_chain_id AND (public.is_super_admin() OR public.user_has_chain_access(ch.id));
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_settings(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_settings(uuid) TO authenticated, service_role;

DROP FUNCTION IF EXISTS public.get_chataigne_delivery_gain_timeline(date, date, uuid[], text, text);
CREATE FUNCTION public.get_chataigne_delivery_gain_timeline(p_start date, p_end date, p_restaurant_ids uuid[], p_scope text DEFAULT 'all', p_tax text DEFAULT 'ht')
 RETURNS TABLE(week_start date, orders bigint, priced_orders bigint, markup numeric, delivery_fees numeric, uber_cost numeric,
   gain numeric, service_extra numeric, stripe_extra numeric, takeaway_gap numeric,
   service_fees numeric, chataigne_fees numeric, stripe_fees numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET statement_timeout TO '30s'
AS $function$
  WITH ids AS (
    SELECT COALESCE(array_agg(r.id), ARRAY[]::uuid[]) AS a FROM public.restaurants r
    WHERE r.id = ANY(p_restaurant_ids) AND (public.is_super_admin() OR public.user_has_chain_access(r.chain_id))
  ),
  c AS (
    SELECT x.*, x.real_cost IS NOT NULL AS priced,
      date_trunc('week', x.order_datetime AT TIME ZONE 'Europe/Paris')::date AS wk
    FROM public.chataigne_delivery_gain_base(p_start, p_end, (SELECT a FROM ids)::uuid[], p_tax) x
    WHERE CASE WHEN p_scope = 'all' THEN x.offer_kind <> 'article_offert' ELSE x.no_offer END
  )
  SELECT c.wk, COUNT(*)::bigint, (COUNT(*) FILTER (WHERE c.priced))::bigint,
    ROUND(SUM(c.markup) FILTER (WHERE c.priced), 2), ROUND(SUM(c.delivery_fee) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.real_cost) FILTER (WHERE c.priced), 2), ROUND(SUM(c.gain) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.service_extra) FILTER (WHERE c.priced), 2), ROUND(SUM(c.stripe_extra) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.takeaway_gap) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.service_fee) FILTER (WHERE c.priced), 2), ROUND(SUM(c.chataigne_fee) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.stripe_fee) FILTER (WHERE c.priced), 2)
  FROM c GROUP BY c.wk ORDER BY c.wk;
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_timeline(date, date, uuid[], text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_timeline(date, date, uuid[], text, text) TO authenticated, service_role;

DROP FUNCTION IF EXISTS public.get_chataigne_delivery_gain_by_offer(date, date, uuid[], text);
CREATE FUNCTION public.get_chataigne_delivery_gain_by_offer(p_start date, p_end date, p_restaurant_ids uuid[], p_tax text DEFAULT 'ttc')
 RETURNS TABLE(offer_kind text, offer_labels text, orders bigint, real_orders bigint, items_delivery numeric, markup numeric, delivery_fees numeric,
   real_cost numeric, gain_real numeric, loss_orders bigint, discounts numeric, discounts_all numeric, takeaway_gap numeric,
   service_fees numeric, chataigne_fees numeric, stripe_fees numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET statement_timeout TO '30s'
AS $function$
  WITH ids AS (
    SELECT COALESCE(array_agg(r.id), ARRAY[]::uuid[]) AS a FROM public.restaurants r
    WHERE r.id = ANY(p_restaurant_ids) AND (public.is_super_admin() OR public.user_has_chain_access(r.chain_id))
  ),
  c AS (SELECT x.*, x.real_cost IS NOT NULL AS priced FROM public.chataigne_delivery_gain_base(p_start, p_end, (SELECT a FROM ids)::uuid[], p_tax) x),
  lab AS (
    SELECT t.offer_kind, string_agg(t.offer_label, ' · ' ORDER BY t.n DESC) AS labels
    FROM (SELECT c.offer_kind, c.offer_label, COUNT(*) n, ROW_NUMBER() OVER (PARTITION BY c.offer_kind ORDER BY COUNT(*) DESC) rk
          FROM c WHERE c.offer_label IS NOT NULL GROUP BY 1, 2) t
    WHERE t.rk <= 4 GROUP BY t.offer_kind
  )
  SELECT c.offer_kind, MAX(lab.labels),
    COUNT(*)::bigint, COUNT(*) FILTER (WHERE c.priced)::bigint,
    ROUND(SUM(c.items_delivery) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.markup) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.delivery_fee) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.real_cost), 2),
    ROUND(SUM(c.gain), 2),
    COUNT(*) FILTER (WHERE c.gain < 0)::bigint,
    ROUND(SUM(c.discount) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.discount), 2),
    ROUND(SUM(c.takeaway_gap), 2),
    ROUND(SUM(c.service_fee) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.chataigne_fee) FILTER (WHERE c.priced), 2),
    ROUND(SUM(c.stripe_fee) FILTER (WHERE c.priced), 2)
  FROM c LEFT JOIN lab ON lab.offer_kind = c.offer_kind
  GROUP BY c.offer_kind
  ORDER BY array_position(ARRAY['none', 'bienvenue', 'parrainage', 'promo', 'article_offert'], c.offer_kind);
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_by_offer(date, date, uuid[], text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_by_offer(date, date, uuid[], text) TO authenticated, service_role;
