CREATE OR REPLACE FUNCTION public.get_myli_reputation_revenue(p_chain_id uuid,p_restaurant_ids uuid[],p_start date,p_end date) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public SET statement_timeout='60s' AS $$
DECLARE ids uuid[]; result jsonb;
BEGIN
 ids:=public.myli_reputation_scope(p_chain_id,p_restaurant_ids);
 IF cardinality(ids)>12 THEN RAISE EXCEPTION '12 restaurants maximum par lot'; END IF;
 WITH current_sales AS (SELECT b.restaurant_id,round(sum(b.ca)) ca,sum(b.commandes) orders FROM public.mijo_daily_base(p_chain_id,p_start,p_end,'tous',ids) b GROUP BY 1), previous_sales AS (SELECT b.restaurant_id,round(sum(b.ca)) ca FROM public.mijo_daily_base(p_chain_id,(p_start-interval '1 year')::date,(p_end-interval '1 year')::date,'tous',ids) b GROUP BY 1)
 SELECT COALESCE(jsonb_agg(jsonb_build_object('restaurant_id',r.id,'ca',c.ca,'orders',c.orders,'basket',c.ca/NULLIF(c.orders,0),'ca_n1',p.ca,'ca_growth',100.0*(c.ca-p.ca)/NULLIF(p.ca,0))),'[]'::jsonb) INTO result FROM public.restaurants r LEFT JOIN current_sales c ON c.restaurant_id=r.id LEFT JOIN previous_sales p ON p.restaurant_id=r.id WHERE r.id=ANY(ids);
 RETURN result;
END $$;
REVOKE ALL ON FUNCTION public.get_myli_reputation_revenue(uuid,uuid[],date,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.get_myli_reputation_revenue(uuid,uuid[],date,date) TO authenticated,service_role;