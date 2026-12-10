ALTER TABLE public.myli_reviews ADD COLUMN absa jsonb, ADD COLUMN absa_fetched boolean DEFAULT false;
ALTER TABLE public.myli_sync_state ADD COLUMN absa_next_month date DEFAULT '2025-01-01', ADD COLUMN absa_cursor text, ADD COLUMN absa_done boolean DEFAULT false, ADD COLUMN absa_last_run_at timestamptz, ADD COLUMN absa_last_error text, ADD COLUMN absa_updated_count bigint DEFAULT 0;
CREATE OR REPLACE FUNCTION public.myli_update_absa(p_group bigint, p_rows jsonb) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
 UPDATE public.myli_reviews r SET absa = x.absa, themes = x.themes, absa_fetched = true
 FROM jsonb_to_recordset(p_rows) AS x(myli_review_id bigint, absa jsonb, themes text[])
 WHERE r.myli_review_id = x.myli_review_id AND r.chain_id = (SELECT chain_id FROM public.myli_sync_state WHERE myli_group_id = p_group);
 GET DIAGNOSTICS n = ROW_COUNT;
 RETURN n;
END $$;
REVOKE ALL ON FUNCTION public.myli_update_absa(bigint,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.myli_update_absa(bigint,jsonb) TO service_role;
CREATE OR REPLACE FUNCTION public.myli_finish_backfill() RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF (SELECT count(*) = 2 AND bool_and(backfill_done AND absa_done) FROM public.myli_sync_state WHERE myli_group_id IN (2611,7451)) THEN
  BEGIN
   PERFORM cron.unschedule('myli-backfill');
  EXCEPTION WHEN OTHERS THEN
   IF SQLERRM NOT LIKE '%could not find valid entry%' THEN RAISE; END IF;
  END;
  RETURN true;
 END IF;
 RETURN false;
END $$;
REVOKE ALL ON FUNCTION public.myli_finish_backfill() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.myli_finish_backfill() TO service_role;