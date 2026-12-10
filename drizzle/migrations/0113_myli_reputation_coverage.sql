CREATE OR REPLACE FUNCTION public.get_myli_reputation_coverage(p_chain_id uuid,p_restaurant_ids uuid[],p_start date,p_end date,p_platform text DEFAULT 'Toutes') RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE ids uuid[]; result jsonb;
BEGIN
 ids:=public.myli_reputation_scope(p_chain_id,p_restaurant_ids);
 IF p_platform NOT IN('Toutes','Google','Uber Eats','Deliveroo') OR p_start>p_end THEN RAISE EXCEPTION 'Filtres invalides'; END IF;
 SELECT jsonb_build_object('text_count',count(*) FILTER(WHERE has_text),'fetched_count',count(*) FILTER(WHERE has_text AND absa_fetched)) INTO result FROM public.myli_reviews r WHERE r.chain_id=p_chain_id AND r.restaurant_id=ANY(ids) AND NOT r.is_deleted AND (p_platform='Toutes' OR r.platform=p_platform) AND r.published_at >= (p_start::timestamp AT TIME ZONE 'Europe/Paris') AND r.published_at < ((p_end+1)::timestamp AT TIME ZONE 'Europe/Paris');
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.get_myli_reputation_coverage(uuid,uuid[],date,date,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_myli_reputation_coverage(uuid,uuid[],date,date,text) TO authenticated,service_role;