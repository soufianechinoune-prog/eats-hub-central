-- Gain livraison WhatsApp : évolution semaine par semaine.
--
-- Pourquoi : voir dans le temps si une commande livrée laisse autant au restaurant que la même commande à emporter
-- (gain livraison et écart vs emporté, par commande). Sert au graphique de la page « Ce que la livraison rapporte ».
--
-- Même calcul que la page (chataigne_delivery_gain_base, même périmètre p_scope, même vue p_tax), simplement
-- regroupé par semaine (lundi, heure de Paris). Les montants sont des sommes sur les commandes dont la course
-- Uber Direct est connue (priced_orders) : la page divise par ce nombre pour obtenir la moyenne par commande.
-- La page appelle cette fonction mois par mois : chaque mois est ainsi calculé avec ses propres prix à emporter.

CREATE OR REPLACE FUNCTION public.get_chataigne_delivery_gain_timeline(p_start date, p_end date, p_restaurant_ids uuid[], p_scope text DEFAULT 'all', p_tax text DEFAULT 'ht')
 RETURNS TABLE(week_start date, orders bigint, priced_orders bigint, markup numeric, delivery_fees numeric, uber_cost numeric,
   gain numeric, service_extra numeric, stripe_extra numeric, takeaway_gap numeric)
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
    ROUND(SUM(c.takeaway_gap) FILTER (WHERE c.priced), 2)
  FROM c GROUP BY c.wk ORDER BY c.wk;
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_timeline(date, date, uuid[], text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_timeline(date, date, uuid[], text, text) TO authenticated, service_role;
