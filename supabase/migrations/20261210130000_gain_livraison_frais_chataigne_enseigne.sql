-- Gain livraison WhatsApp : frais Châtaigne selon le contrat de chaque enseigne.
--
-- Pourquoi (10/12/2026) : le contrat Châtaigne de Tasty Crousty (bon de commande du 06/08/2026, art. 3.1 à 3.4)
-- ne fonctionne pas comme celui de Chicken Street :
--   - Chicken Street : paliers par restaurant (1 € HT jusqu'à la 129e commande du mois, 0 € jusqu'à la 300e, 1 € au-delà),
--     TVA autoliquidée.
--   - Tasty Crousty : un tarif unique pour toutes les commandes du mois, choisi selon le volume du mois de TOUTE l'enseigne
--     (0 à 10 000 : 0,81 € HT ; jusqu'à 50 000 : 0,765 ; 100 000 : 0,72 ; 200 000 : 0,675 ; au-delà : 0,63),
--     plafonné à 0,72 € HT pendant les 3 premiers mois (période de grâce), TVA 20 % facturée.
-- Le mode de calcul devient un réglage de l'enseigne (chataigne_fee_basis) :
--   'restaurant_progressive' (défaut, Chicken Street) : comme avant ;
--   'chain_volume_flat' : tarif du palier atteint par l'enseigne sur le mois, appliqué à chaque commande,
--     plafonné à grace_max_fee pour les commandes passées avant grace_until.
-- La TVA des frais Châtaigne (vat_chataigne, 0 si autoliquidée) est ajoutée dans la vue TTC.

ALTER TABLE public.chataigne_channel_fees
  ADD COLUMN IF NOT EXISTS chataigne_fee_basis text NOT NULL DEFAULT 'restaurant_progressive',
  ADD COLUMN IF NOT EXISTS grace_until date,
  ADD COLUMN IF NOT EXISTS grace_max_fee numeric;
DO $$ BEGIN
  ALTER TABLE public.chataigne_channel_fees ADD CONSTRAINT chataigne_channel_fees_basis_chk
    CHECK (chataigne_fee_basis IN ('restaurant_progressive', 'chain_volume_flat'));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
COMMENT ON COLUMN public.chataigne_channel_fees.chataigne_fee_basis IS
  'restaurant_progressive : paliers progressifs par restaurant et par mois (Chicken Street). chain_volume_flat : tarif unique du palier atteint par toute l''enseigne sur le mois (Tasty Crousty).';
COMMENT ON COLUMN public.chataigne_channel_fees.grace_until IS 'chain_volume_flat : commandes passées avant cette date (exclue) plafonnées à grace_max_fee.';

ALTER TABLE public.chataigne_vat_rates ADD COLUMN IF NOT EXISTS vat_chataigne numeric NOT NULL DEFAULT 0;
COMMENT ON COLUMN public.chataigne_vat_rates.vat_chataigne IS 'TVA facturée sur les frais Châtaigne (0 si autoliquidée). Ajoutée dans la vue TTC.';
UPDATE public.chataigne_vat_rates SET vat_chataigne = 0.20, updated_at = now(),
  note = 'Articles 10 %, frais client 20 %, Uber Direct 20 % : mêmes hypothèses que Chicken Street (27/11/2026). Frais Châtaigne : TVA 20 % facturée, pas d''autoliquidation (confirmé le 10/12/2026).'
WHERE chain_id = 'ce67f809-d017-41c5-8bd0-a98086cd3881';

-- Tarif du mois selon le volume de l'enseigne (palier unique, pas de tranches)
CREATE OR REPLACE FUNCTION public.chataigne_fee_flat_rate(p_orders numeric, p_tiers jsonb, p_flat numeric)
 RETURNS numeric
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  SELECT CASE
    WHEN p_tiers IS NULL OR jsonb_typeof(p_tiers) <> 'array' THEN p_flat
    ELSE (
      SELECT (e.v ->> 'fee')::numeric
      FROM jsonb_array_elements(p_tiers) WITH ORDINALITY AS e(v, ord)
      WHERE e.v ->> 'up_to' IS NULL OR COALESCE(p_orders, 0) <= (e.v ->> 'up_to')::numeric
      ORDER BY e.ord LIMIT 1
    )
  END;
$function$;
REVOKE ALL ON FUNCTION public.chataigne_fee_flat_rate(numeric, jsonb, numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chataigne_fee_flat_rate(numeric, jsonb, numeric) TO service_role;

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
  mc AS (
    -- Commandes terminées du mois de toute l'enseigne : seulement pour les enseignes facturées au volume du réseau.
    SELECT r.chain_id AS cid, date_trunc('month', o.order_datetime AT TIME ZONE 'Europe/Paris')::date AS m, COUNT(*)::numeric AS n
    FROM public.chataigne_orders o
    JOIN public.restaurants r ON r.id = o.restaurant_id
    WHERE r.chain_id IN (SELECT DISTINCT c.chain_id FROM c JOIN public.chataigne_channel_fees f ON f.chain_id = c.chain_id
                         WHERE f.chataigne_fee_basis = 'chain_volume_flat')
      AND o.status = 'completed'
      AND o.order_datetime >= (date_trunc('month', p_start::timestamp) AT TIME ZONE 'Europe/Paris')
      AND o.order_datetime < ((date_trunc('month', p_end::timestamp) + interval '1 month') AT TIME ZONE 'Europe/Paris')
    GROUP BY 1, 2
  ),
  k AS (
    SELECT c.*,
      ROUND(CASE
        WHEN f.chataigne_fee_basis = 'chain_volume_flat' THEN
          -- tarif du palier atteint par l'enseigne ce mois-là, plafonné pendant la période de grâce
          CASE WHEN f.grace_until IS NOT NULL AND (c.order_datetime AT TIME ZONE 'Europe/Paris')::date < f.grace_until
            THEN LEAST(public.chataigne_fee_flat_rate(mc.n, f.chataigne_fee_tiers, f.chataigne_fee_eur), COALESCE(f.grace_max_fee, 'Infinity'::numeric))
            ELSE public.chataigne_fee_flat_rate(mc.n, f.chataigne_fee_tiers, f.chataigne_fee_eur) END
        -- frais Châtaigne du mois du restaurant (paliers), répartis sur toutes ses commandes du mois
        ELSE public.chataigne_fee_bill(mo.n, f.chataigne_fee_tiers, f.chataigne_fee_eur) / NULLIF(mo.n, 0)
      END * CASE WHEN p_tax = 'ht' THEN 1 ELSE 1 + COALESCE(v.vat_chataigne, 0) END, 2) AS chat,
      f.stripe_pct, f.stripe_fixed_eur,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_items ELSE 1 END AS di,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_customer_fees ELSE 1 END AS df,
      CASE WHEN p_tax = 'ht' THEN 1 + v.vat_uber_direct ELSE 1 END AS du
    FROM c
    LEFT JOIN public.chataigne_channel_fees f ON f.chain_id = c.chain_id
    LEFT JOIN public.chataigne_vat_rates v ON v.chain_id = c.chain_id
    LEFT JOIN mo ON mo.rid = c.restaurant_id AND mo.m = date_trunc('month', c.order_datetime AT TIME ZONE 'Europe/Paris')::date
    LEFT JOIN mc ON mc.cid = c.chain_id AND mc.m = date_trunc('month', c.order_datetime AT TIME ZONE 'Europe/Paris')::date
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
   chataigne_fee_eur numeric, chataigne_fee_tiers jsonb, chataigne_fee_basis text, grace_until date, grace_max_fee numeric, vat_chataigne numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT v.vat_items, v.vat_customer_fees, v.vat_uber_direct, v.note, f.stripe_pct, f.stripe_fixed_eur, f.chataigne_fee_eur, f.chataigne_fee_tiers,
    f.chataigne_fee_basis, f.grace_until, f.grace_max_fee, v.vat_chataigne
  FROM public.chains ch
  LEFT JOIN public.chataigne_vat_rates v ON v.chain_id = ch.id
  LEFT JOIN public.chataigne_channel_fees f ON f.chain_id = ch.id
  WHERE ch.id = p_chain_id AND (public.is_super_admin() OR public.user_has_chain_access(ch.id));
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_settings(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_settings(uuid) TO authenticated, service_role;
