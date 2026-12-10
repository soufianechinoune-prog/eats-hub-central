CREATE OR REPLACE FUNCTION public.myli_theme_family(p_category text) RETURNS text LANGUAGE sql IMMUTABLE SET search_path=public AS $$
 SELECT CASE
 WHEN p_category LIKE 'staff%' OR p_category IN ('welcome','hospitality','customer_service','service_quality') THEN 'Équipe & accueil'
 WHEN p_category IN ('wait_time','service_speed','delivery_time') THEN 'Attente & rapidité'
 WHEN p_category = 'order_accuracy' THEN 'Erreurs de commande'
 WHEN p_category IN ('food_quality','taste_flavor','food_freshness','food_texture','food_preparation','chicken','fries','condiments_sauces') THEN 'Qualité & goût'
 WHEN p_category = 'food_temperature' THEN 'Température'
 WHEN p_category IN ('portion_size','value_for_money','pricing','price') THEN 'Quantité & prix'
 WHEN p_category IN ('cleanliness','food_safety') THEN 'Propreté'
 WHEN p_category IN ('delivery','delivery_service') THEN 'Livraison' END
$$;
CREATE OR REPLACE FUNCTION public.myli_theme_mentions(p_absa jsonb) RETURNS TABLE(family text,sentiment text) LANGUAGE sql IMMUTABLE SET search_path=public AS $$
 SELECT DISTINCT ON (a.ordinality,public.myli_theme_family(c.value)) public.myli_theme_family(c.value),a.value->>'sentiment'
 FROM jsonb_array_elements(CASE WHEN jsonb_typeof(p_absa)='array' THEN p_absa ELSE '[]'::jsonb END) WITH ORDINALITY a
 CROSS JOIN LATERAL jsonb_array_elements_text(COALESCE(a.value->'categories','[]'::jsonb)) c
 WHERE public.myli_theme_family(c.value) IS NOT NULL
$$;
CREATE OR REPLACE FUNCTION public.myli_rating_alert(p_recent numeric,p_count bigint,p_before numeric,p_before_count bigint) RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path=public AS $$
 SELECT COALESCE(p_count>=15 AND p_before_count>=15 AND p_before-p_recent>=0.2,false)
$$;
CREATE OR REPLACE FUNCTION public.myli_theme_alert(p_recent bigint,p_before bigint) RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path=public AS $$
 SELECT p_recent>=5 AND p_before>0 AND p_recent::numeric>=2*p_before::numeric/3
$$;
CREATE OR REPLACE FUNCTION public.myli_reputation_scope(p_chain_id uuid,p_restaurant_ids uuid[]) RETURNS uuid[] LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE ids uuid[];
BEGIN
 IF NOT public.user_has_chain_access(p_chain_id) THEN RAISE EXCEPTION 'Accès enseigne refusé' USING ERRCODE='42501'; END IF;
 IF p_restaurant_ids IS NULL THEN RAISE EXCEPTION 'Liste explicite de restaurants requise'; END IF;
 SELECT COALESCE(array_agg(id),'{}'::uuid[]) INTO ids FROM public.restaurants WHERE chain_id=p_chain_id AND id=ANY(p_restaurant_ids);
 RETURN ids;
END $$;
CREATE OR REPLACE FUNCTION public.myli_rating_snapshot(p_chain_id uuid,p_start date,p_end date,p_restaurant_ids uuid[],p_platform text DEFAULT 'Toutes')
RETURNS TABLE(restaurant_id uuid,name text,score numeric,review_count bigint,previous_score numeric,previous_count bigint,n1_score numeric,n1_count bigint,five_pct numeric,negative_pct numeric)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public SET statement_timeout='60s' AS $$
DECLARE ids uuid[]; ps date:=p_start-(p_end-p_start+1); pe date:=p_start-1; ns date:=(p_start-interval '1 year')::date; ne date:=(p_end-interval '1 year')::date;
BEGIN
 ids:=public.myli_reputation_scope(p_chain_id,p_restaurant_ids);
 IF p_platform NOT IN ('Toutes','Google','Uber Eats','Deliveroo') OR p_start>p_end OR p_end>(now() AT TIME ZONE 'Europe/Paris')::date THEN RAISE EXCEPTION 'Filtres invalides'; END IF;
 RETURN QUERY WITH stats AS (
 SELECT r.restaurant_id,
 avg(r.score) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN p_start AND p_end) s,
 count(*) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN p_start AND p_end) n,
 avg(r.score) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN ps AND pe) sp,
 count(*) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN ps AND pe) np,
 avg(r.score) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN ns AND ne) sn,
 count(*) FILTER(WHERE (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN ns AND ne) nn,
 count(*) FILTER(WHERE r.score=5 AND (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN p_start AND p_end) five,
 count(*) FILTER(WHERE r.score<=2 AND (r.published_at AT TIME ZONE 'Europe/Paris')::date BETWEEN p_start AND p_end) neg
 FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=ANY(ids) AND NOT r.is_deleted AND r.score IS NOT NULL
 AND (p_platform='Toutes' OR r.platform=p_platform)
 AND r.published_at >= (LEAST(ps,ns)::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris')
 GROUP BY r.restaurant_id)
 SELECT r.id,r.name,s.s,COALESCE(s.n,0),s.sp,COALESCE(s.np,0),s.sn,COALESCE(s.nn,0),100.0*s.five/NULLIF(s.n,0),100.0*s.neg/NULLIF(s.n,0)
 FROM public.restaurants r LEFT JOIN stats s ON s.restaurant_id=r.id WHERE r.id=ANY(ids) AND r.chain_id=p_chain_id;
END $$;
CREATE OR REPLACE FUNCTION public.get_myli_reputation(p_chain_id uuid,p_start date,p_end date,p_restaurant_ids uuid[],p_platform text DEFAULT 'Toutes',p_include_revenue boolean DEFAULT true)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public SET statement_timeout='60s' AS $$
DECLARE ids uuid[]; result jsonb; ae date:=(now() AT TIME ZONE 'Europe/Paris')::date-1;
BEGIN
 ids:=public.myli_reputation_scope(p_chain_id,p_restaurant_ids);
 WITH snapshot AS MATERIALIZED (SELECT * FROM public.myli_rating_snapshot(p_chain_id,p_start,p_end,ids,p_platform)),
 ranks AS (SELECT restaurant_id,rank() OVER(ORDER BY score DESC) ranking FROM snapshot WHERE review_count>=10),
 revenue AS (SELECT b.restaurant_id,round(sum(b.ca)) ca,sum(b.commandes) orders FROM public.mijo_daily_base(p_chain_id,p_start,p_end,'tous',ids) b WHERE p_include_revenue GROUP BY b.restaurant_id),
 revenue_n1 AS (SELECT b.restaurant_id,round(sum(b.ca)) ca FROM public.mijo_daily_base(p_chain_id,(p_start-interval '1 year')::date,(p_end-interval '1 year')::date,'tous',ids) b WHERE p_include_revenue GROUP BY b.restaurant_id),
 themes AS (SELECT r.restaurant_id,t.family,count(*) n FROM public.myli_reviews r CROSS JOIN LATERAL public.myli_theme_mentions(r.absa) t WHERE r.chain_id=p_chain_id AND r.restaurant_id=ANY(ids) AND NOT r.is_deleted AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at >= (p_start::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris') AND t.sentiment='negative' GROUP BY 1,2),
 worst AS (SELECT DISTINCT ON(restaurant_id) restaurant_id,family FROM themes ORDER BY restaurant_id,n DESC,family),
 recent AS MATERIALIZED (SELECT r.restaurant_id,r.score,r.absa,(r.published_at AT TIME ZONE 'Europe/Paris')::date d FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=ANY(ids) AND NOT r.is_deleted AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at>=((ae-111)::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at<((ae+1)::timestamp AT TIME ZONE 'Europe/Paris')),
 rating_alerts AS (SELECT restaurant_id,avg(score) FILTER(WHERE d>=ae-27) recent,count(score) FILTER(WHERE d>=ae-27) nc,avg(score) FILTER(WHERE d BETWEEN ae-83 AND ae-28) baseline,count(score) FILTER(WHERE d BETWEEN ae-83 AND ae-28) nb FROM recent GROUP BY 1),
 theme_alerts AS (SELECT r.restaurant_id,t.family,count(*) FILTER(WHERE d>=ae-27) nc,count(*) FILTER(WHERE d<ae-27) nb FROM recent r CROSS JOIN LATERAL public.myli_theme_mentions(r.absa) t WHERE t.sentiment='negative' GROUP BY 1,2),
 alerts AS (
 SELECT a.restaurant_id,s.name,'rating' kind,NULL::text family,a.recent,a.baseline,a.nc recent_count,a.nb baseline_count FROM rating_alerts a JOIN snapshot s USING(restaurant_id) WHERE public.myli_rating_alert(a.recent,a.nc,a.baseline,a.nb)
 UNION ALL SELECT a.restaurant_id,s.name,'theme',a.family,a.nc::numeric,a.nb::numeric/3,a.nc,a.nb FROM theme_alerts a JOIN snapshot s USING(restaurant_id) WHERE public.myli_theme_alert(a.nc,a.nb)),
 coverage AS (SELECT count(*) FILTER(WHERE has_text) text_count,count(*) FILTER(WHERE has_text AND absa_fetched) fetched_count FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=ANY(ids) AND NOT r.is_deleted AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at >= (p_start::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris'))
 SELECT jsonb_build_object(
 'rows',COALESCE((SELECT jsonb_agg(to_jsonb(s)||jsonb_build_object('rank',k.ranking,'score_delta',s.score-s.previous_score,'score_n1_delta',s.score-s.n1_score,'count_growth',100.0*(s.review_count-s.previous_count)/NULLIF(s.previous_count,0),'worst_theme',w.family,'ca',v.ca,'orders',v.orders,'basket',v.ca/NULLIF(v.orders,0),'ca_n1',n.ca,'ca_growth',100.0*(v.ca-n.ca)/NULLIF(n.ca,0)) ORDER BY k.ranking NULLS LAST,s.name) FROM snapshot s LEFT JOIN ranks k USING(restaurant_id) LEFT JOIN worst w USING(restaurant_id) LEFT JOIN revenue v USING(restaurant_id) LEFT JOIN revenue_n1 n USING(restaurant_id)),'[]'::jsonb),
 'alerts',COALESCE((SELECT jsonb_agg(to_jsonb(a) ORDER BY name,kind,family) FROM alerts a),'[]'::jsonb),
 'median',(SELECT percentile_cont(0.5) WITHIN GROUP(ORDER BY score) FROM snapshot WHERE review_count>=10),
 'eligible_count',(SELECT count(*) FROM snapshot WHERE review_count>=10),
 'text_count',(SELECT text_count FROM coverage),'fetched_count',(SELECT fetched_count FROM coverage),
 'previous_start',p_start-(p_end-p_start+1),'previous_end',p_start-1,'alert_end',ae) INTO result;
 RETURN result;
END $$;
CREATE OR REPLACE FUNCTION public.get_myli_restaurant_reputation(p_chain_id uuid,p_restaurant_id uuid,p_start date,p_end date,p_platform text DEFAULT 'Toutes',p_weeks integer DEFAULT 12)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public SET statement_timeout='60s' AS $$
DECLARE ids uuid[]; summary jsonb; result jsonb; ws date:=date_trunc('week',p_end::timestamp)::date-(p_weeks-1)*7; ps date:=p_start-(p_end-p_start+1);
BEGIN
 IF p_weeks NOT IN(12,52) THEN RAISE EXCEPTION 'Durée invalide'; END IF;
 ids:=public.myli_reputation_scope(p_chain_id,ARRAY[p_restaurant_id]);
 IF cardinality(ids)<>1 THEN RAISE EXCEPTION 'Restaurant hors enseigne' USING ERRCODE='42501'; END IF;
 SELECT array_agg(id) INTO ids FROM public.restaurants WHERE chain_id=p_chain_id AND (is_active OR id=p_restaurant_id);
 summary:=public.get_myli_reputation(p_chain_id,p_start,p_end,ids,p_platform,false);
 WITH platform_stats AS (SELECT p.platform,s.*,rank() OVER(PARTITION BY p.platform ORDER BY CASE WHEN s.review_count>=10 THEN s.score END DESC NULLS LAST) ranking,percentile_cont(0.5) WITHIN GROUP(ORDER BY s.score) FILTER(WHERE s.review_count>=10) OVER() unused FROM (VALUES('Google'),('Uber Eats'),('Deliveroo')) p(platform) CROSS JOIN LATERAL public.myli_rating_snapshot(p_chain_id,p_start,p_end,ids,p.platform) s)
 SELECT NULL INTO result;
 WITH platform_stats AS MATERIALIZED (SELECT p.platform,s.* FROM (VALUES('Google'),('Uber Eats'),('Deliveroo')) p(platform) CROSS JOIN LATERAL public.myli_rating_snapshot(p_chain_id,p_start,p_end,ids,p.platform) s),
 ranked AS (SELECT platform,restaurant_id,rank() OVER(PARTITION BY platform ORDER BY score DESC) ranking FROM platform_stats WHERE review_count>=10),
 medians AS (SELECT platform,percentile_cont(0.5) WITHIN GROUP(ORDER BY score) FILTER(WHERE review_count>=10) median,count(*) FILTER(WHERE review_count>=10) eligible_count FROM platform_stats GROUP BY 1),
 mentions AS (SELECT t.family,t.sentiment,(r.published_at AT TIME ZONE 'Europe/Paris')::date d FROM public.myli_reviews r CROSS JOIN LATERAL public.myli_theme_mentions(r.absa) t WHERE r.chain_id=p_chain_id AND r.restaurant_id=p_restaurant_id AND NOT r.is_deleted AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at >= (ps::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris')),
 theme_stats AS (SELECT family,count(*) FILTER(WHERE sentiment='positive' AND d>=p_start) positive,count(*) FILTER(WHERE sentiment='negative' AND d>=p_start) negative,count(*) FILTER(WHERE sentiment='neutral' AND d>=p_start) neutral,count(*) FILTER(WHERE sentiment='positive' AND d<p_start) previous_positive,count(*) FILTER(WHERE sentiment='negative' AND d<p_start) previous_negative FROM mentions GROUP BY 1),
 families AS (SELECT unnest(ARRAY['Équipe & accueil','Attente & rapidité','Erreurs de commande','Qualité & goût','Température','Quantité & prix','Propreté','Livraison']) family),
 week_reviews AS (SELECT date_trunc('week',r.published_at AT TIME ZONE 'Europe/Paris')::date week,r.platform,avg(score) score,count(score) n FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=p_restaurant_id AND NOT r.is_deleted AND r.published_at >= (ws::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris') GROUP BY 1,2),
 week_sales AS (SELECT date_trunc('week',b.day::timestamp)::date week,round(sum(b.ca)) ca,sum(b.commandes) orders FROM public.mijo_daily_base(p_chain_id,GREATEST(ws,'2024-01-01'::date),p_end,'tous',ARRAY[p_restaurant_id]) b GROUP BY 1),
 weeks AS (SELECT generate_series(ws,p_end,'7 days'::interval)::date week),
 highlighted AS (SELECT r.myli_review_id id,r.platform,r.score,r.published_at,r.content,COALESCE((SELECT array_agg(DISTINCT t.family) FROM public.myli_theme_mentions(r.absa) t),'{}'::text[]) themes,CASE WHEN r.score>=4 THEN 'positive' ELSE 'negative' END kind,row_number() OVER(PARTITION BY CASE WHEN r.score>=4 THEN 'positive' ELSE 'negative' END ORDER BY r.published_at DESC,r.myli_review_id DESC) n FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=p_restaurant_id AND NOT r.is_deleted AND r.has_text AND (r.score>=4 OR r.score<=2) AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at >= (p_start::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris'))
 SELECT jsonb_build_object('summary',summary,
 'platforms',COALESCE((SELECT jsonb_agg(to_jsonb(s)||jsonb_build_object('rank',r.ranking,'median',m.median,'eligible_count',m.eligible_count,'score_delta',s.score-s.previous_score)) FROM platform_stats s JOIN medians m USING(platform) LEFT JOIN ranked r USING(platform,restaurant_id) WHERE s.restaurant_id=p_restaurant_id),'[]'::jsonb),
 'themes',(SELECT jsonb_agg(jsonb_build_object('family',f.family,'positive',COALESCE(t.positive,0),'negative',COALESCE(t.negative,0),'neutral',COALESCE(t.neutral,0),'negative_share',100.0*t.negative/NULLIF(t.positive+t.negative+t.neutral,0),'previous_positive',COALESCE(t.previous_positive,0),'previous_negative',COALESCE(t.previous_negative,0),'negative_delta',COALESCE(t.negative,0)-COALESCE(t.previous_negative,0)) ORDER BY f.family) FROM families f LEFT JOIN theme_stats t USING(family)),
 'weekly',(SELECT jsonb_agg(jsonb_build_object('week',w.week,'ca',COALESCE(s.ca,0),'orders',COALESCE(s.orders,0),'partial',w.week+6>p_end,'google_score',g.score,'google_count',COALESCE(g.n,0),'uber_score',u.score,'uber_count',COALESCE(u.n,0),'deliveroo_score',d.score,'deliveroo_count',COALESCE(d.n,0)) ORDER BY w.week) FROM weeks w LEFT JOIN week_sales s USING(week) LEFT JOIN week_reviews g ON g.week=w.week AND g.platform='Google' LEFT JOIN week_reviews u ON u.week=w.week AND u.platform='Uber Eats' LEFT JOIN week_reviews d ON d.week=w.week AND d.platform='Deliveroo'),
 'highlights',COALESCE((SELECT jsonb_agg(to_jsonb(h)-'n' ORDER BY kind,published_at DESC) FROM highlighted h WHERE n<=3),'[]'::jsonb)) INTO result;
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.myli_reputation_scope(uuid,uuid[]),public.myli_rating_snapshot(uuid,date,date,uuid[],text),public.get_myli_reputation(uuid,date,date,uuid[],text,boolean),public.get_myli_restaurant_reputation(uuid,uuid,date,date,text,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.myli_reputation_scope(uuid,uuid[]),public.myli_rating_snapshot(uuid,date,date,uuid[],text),public.get_myli_reputation(uuid,date,date,uuid[],text,boolean),public.get_myli_restaurant_reputation(uuid,uuid,date,date,text,integer) TO authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.myli_theme_family(text),public.myli_theme_mentions(jsonb),public.myli_rating_alert(numeric,bigint,numeric,bigint),public.myli_theme_alert(bigint,bigint) TO authenticated,service_role;
CREATE INDEX IF NOT EXISTS idx_myli_reviews_reputation ON public.myli_reviews(chain_id,restaurant_id,published_at) WHERE NOT is_deleted;
DO $$ BEGIN
 IF public.myli_theme_family('staff_friendliness')<>'Équipe & accueil' OR public.myli_theme_family('food_temperature')<>'Température' OR public.myli_theme_family('order_accuracy')<>'Erreurs de commande' THEN RAISE EXCEPTION 'Mapping invalide'; END IF;
 IF (SELECT count(*) FROM public.myli_theme_mentions('[{"categories":["food_temperature","food_quality","food"],"sentiment":"negative"}]'))<>2 THEN RAISE EXCEPTION 'Double compte catégories'; END IF;
 IF NOT public.myli_rating_alert(4.0,15,4.2,15) OR public.myli_rating_alert(4.01,15,4.2,15) OR public.myli_rating_alert(4.0,14,4.2,15) THEN RAISE EXCEPTION 'Seuil alerte note'; END IF;
 IF NOT public.myli_theme_alert(5,6) OR public.myli_theme_alert(4,6) OR public.myli_theme_alert(5,8) OR public.myli_theme_alert(5,0) THEN RAISE EXCEPTION 'Seuil alerte thème'; END IF;
END $$;