-- Gain livraison WhatsApp : prix emporté de chaque article d'une commande livrée.
--
-- Pourquoi : dans le panneau d'une commande, on veut voir sur la même ligne le prix payé en livraison et le
-- prix du même article à emporter, pour vérifier le markup ligne par ligne.
--
-- Le prix emporté est trouvé EXACTEMENT comme dans chataigne_delivery_gain_core (mêmes sources, même ordre) :
--   1. le prix payé sur les commandes à emporter du même restaurant ('resto') ;
--   2. à défaut, celui des restaurants qui ont la même grille de prix ('version') ;
--   3. à défaut, la grille de prix en restaurant ('grid', articles principaux seulement).
-- La période (p_start, p_end) doit être celle de la page : elle sert à choisir le prix le plus fréquent.
-- Si la logique change dans chataigne_delivery_gain_core, elle doit changer ici aussi.
--
-- Montants TTC, comme le ticket du client. Une ligne par article payant ; les choix gratuits n'y figurent pas.
-- takeaway_service_fee : frais de service d'une commande à emporter (même valeur sur toutes les lignes).

CREATE OR REPLACE FUNCTION public.get_chataigne_delivery_gain_order_items(p_order_id uuid, p_start date, p_end date)
 RETURNS TABLE(item_row_id uuid, takeaway_unit_price numeric, price_source text, takeaway_service_fee numeric)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET statement_timeout TO '30s'
AS $function$
  WITH o AS (
    SELECT co.id, co.chataigne_order_id, co.restaurant_id AS rid, co.chain_id,
      (co.order_datetime AT TIME ZONE 'Europe/Paris')::date AS d
    FROM public.chataigne_orders co
    WHERE co.id = p_order_id AND (public.is_super_admin() OR public.user_has_chain_access(co.chain_id))
  ),
  bounds AS (
    SELECT (p_start::timestamp AT TIME ZONE 'Europe/Paris') s, ((p_end + 1)::timestamp AT TIME ZONE 'Europe/Paris') e
  ),
  k AS MATERIALIZED (
    SELECT i.id AS item_row_id, o.rid, o.chain_id, i.depth, lower(btrim(i.item_name)) AS raw_nm,
      CASE WHEN i.depth > 0 THEN COALESCE(lower(btrim(par.item_name)), '') || ' > ' ELSE '' END || lower(btrim(i.item_name)) AS nm
    FROM o
    JOIN public.chataigne_order_items i ON i.chataigne_order_id = o.chataigne_order_id
    LEFT JOIN LATERAL (SELECT x.item_name FROM public.chataigne_order_items x
                       WHERE i.depth > 0 AND x.chataigne_order_id = i.chataigne_order_id AND x.item_id = i.parent_item_id LIMIT 1) par ON true
    WHERE i.unit_price_amount > 0
  ),
  names AS MATERIALIZED (SELECT COALESCE(array_agg(DISTINCT k.raw_nm), ARRAY[]::text[]) AS a FROM k),
  tksvc AS MATERIALIZED (
    SELECT (c.order_datetime AT TIME ZONE 'Europe/Paris')::date AS d, mode() WITHIN GROUP (ORDER BY c.service_charge_amount) AS s
    FROM public.chataigne_orders c, bounds b
    WHERE c.chain_id = (SELECT o.chain_id FROM o)
      AND c.service_type = 'collection' AND c.status = 'completed' AND c.service_charge_amount IS NOT NULL
      AND c.order_datetime >= b.s - interval '45 days' AND c.order_datetime < b.e + interval '45 days'
    GROUP BY 1
  ),
  tk AS (
    SELECT c.restaurant_id AS rid,
      CASE WHEN i.depth > 0 THEN COALESCE(lower(btrim(par.item_name)), '') || ' > ' ELSE '' END || lower(btrim(i.item_name)) AS nm,
      i.unit_price_amount AS p,
      COUNT(*) FILTER (WHERE c.order_datetime >= b.s AND c.order_datetime < b.e) AS n_in, COUNT(*) AS n
    FROM public.chataigne_orders c
    JOIN public.chataigne_order_items i ON i.chataigne_order_id = c.chataigne_order_id
    LEFT JOIN LATERAL (SELECT x.item_name FROM public.chataigne_order_items x
                       WHERE i.depth > 0 AND x.chataigne_order_id = i.chataigne_order_id AND x.item_id = i.parent_item_id LIMIT 1) par ON true,
      bounds b
    WHERE c.chain_id = (SELECT o.chain_id FROM o)
      AND c.service_type = 'collection' AND c.status = 'completed'
      AND c.order_datetime >= b.s - interval '45 days' AND c.order_datetime < b.e + interval '45 days'
      AND i.unit_price_amount > 0
      -- seuls les articles présents dans la commande nous intéressent
      AND lower(btrim(i.item_name)) = ANY((SELECT a FROM names)::text[])
    GROUP BY 1, 2, 3
  ),
  tk_resto AS (
    SELECT DISTINCT ON (rid, nm) rid, nm, p FROM tk ORDER BY rid, nm, n_in DESC, n DESC, p
  ),
  tk_version AS (
    SELECT DISTINCT ON (version, nm) version, nm, p
    FROM (SELECT r.chain_id::text || ':' || COALESCE(v.version, '*') AS version, t.nm, t.p, SUM(t.n_in) n_in, SUM(t.n) n
          FROM tk t JOIN public.restaurants r ON r.id = t.rid
          LEFT JOIN public.restaurant_price_version v ON v.restaurant_id = t.rid GROUP BY 1, 2, 3) x
    ORDER BY version, nm, n_in DESC, n DESC, p
  ),
  grid AS (
    SELECT f.restaurant_id AS rid, lower(btrim(f.item_name)) AS nm, MAX(f.instore_price) AS p
    FROM public.chataigne_item_instore_ref f
    WHERE f.restaurant_id = (SELECT o.rid FROM o) GROUP BY 1, 2
  )
  SELECT k.item_row_id,
    COALESCE(tr.p, tv.p, CASE WHEN k.depth = 0 THEN g.p END),
    CASE WHEN tr.p IS NOT NULL THEN 'resto' WHEN tv.p IS NOT NULL THEN 'version' WHEN k.depth = 0 AND g.p IS NOT NULL THEN 'grid' END,
    (SELECT t.s FROM tksvc t ORDER BY abs(t.d - (SELECT o.d FROM o)), t.d LIMIT 1)
  FROM k
  LEFT JOIN public.restaurant_price_version v ON v.restaurant_id = k.rid
  LEFT JOIN tk_resto tr ON tr.rid = k.rid AND tr.nm = k.nm
  LEFT JOIN tk_version tv ON tv.version = k.chain_id::text || ':' || COALESCE(v.version, '*') AND tv.nm = k.nm
  LEFT JOIN grid g ON g.rid = k.rid AND g.nm = k.nm;
$function$;
REVOKE ALL ON FUNCTION public.get_chataigne_delivery_gain_order_items(uuid, date, date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_chataigne_delivery_gain_order_items(uuid, date, date) TO authenticated, service_role;
