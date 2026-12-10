CREATE TABLE public.myli_locations (
  myli_location_id bigint PRIMARY KEY,
  myli_group_id bigint NOT NULL,
  chain_id uuid NOT NULL REFERENCES public.chains(id),
  restaurant_id uuid REFERENCES public.restaurants(id),
  match_method text CHECK (match_method IN ('uber_uuid','name_city','manual')),
  name text, status text, city text, postal_code text, country_code text,
  latitude numeric, longitude numeric, google_url text,
  google_review_count int, uber_review_count int, deliveroo_review_count int,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX myli_locations_chain_idx ON public.myli_locations(chain_id);
CREATE INDEX myli_locations_restaurant_idx ON public.myli_locations(restaurant_id);

CREATE TABLE public.myli_reviews (
  myli_review_id bigint PRIMARY KEY,
  myli_location_id bigint NOT NULL,
  restaurant_id uuid REFERENCES public.restaurants(id),
  chain_id uuid NOT NULL REFERENCES public.chains(id),
  platform text, score numeric, content text, has_text boolean,
  published_at timestamptz, responded boolean, response_type text,
  is_deleted boolean NOT NULL DEFAULT false,
  order_total numeric, order_external_id text, uber_store_uuid text,
  themes text[], last_changed_at timestamptz,
  imported_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX myli_reviews_restaurant_pub_idx ON public.myli_reviews(restaurant_id, published_at);
CREATE INDEX myli_reviews_chain_pub_idx ON public.myli_reviews(chain_id, published_at);
CREATE INDEX myli_reviews_location_idx ON public.myli_reviews(myli_location_id);

CREATE TABLE public.myli_sync_state (
  myli_group_id bigint PRIMARY KEY,
  chain_id uuid NOT NULL REFERENCES public.chains(id),
  backfill_from date NOT NULL DEFAULT '2025-01-01',
  backfill_next_month date,
  backfill_cursor text,
  backfill_done boolean NOT NULL DEFAULT false,
  last_daily_at timestamptz,
  last_run_at timestamptz,
  last_error text,
  error_count int NOT NULL DEFAULT 0,
  reviews_upserted bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO public.myli_sync_state(myli_group_id, chain_id, backfill_next_month) VALUES
 (2611,'110e05b8-5136-45cc-a385-265360104844','2025-01-01'),
 (7451,'ce67f809-d017-41c5-8bd0-a98086cd3881','2025-01-01');

ALTER TABLE public.myli_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.myli_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.myli_sync_state ENABLE ROW LEVEL SECURITY;
CREATE POLICY "chain members read myli locations" ON public.myli_locations FOR SELECT TO authenticated USING (public.user_has_chain_access(chain_id));
CREATE POLICY "chain members read myli reviews" ON public.myli_reviews FOR SELECT TO authenticated USING (public.user_has_chain_access(chain_id));

CREATE OR REPLACE FUNCTION public.myli_review_set_restaurant() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
  SELECT restaurant_id INTO NEW.restaurant_id FROM public.myli_locations WHERE myli_location_id = NEW.myli_location_id;
  RETURN NEW;
END $$;
CREATE TRIGGER myli_review_set_restaurant BEFORE INSERT OR UPDATE OF myli_location_id ON public.myli_reviews
FOR EACH ROW EXECUTE FUNCTION public.myli_review_set_restaurant();

CREATE OR REPLACE FUNCTION public.myli_location_propagate() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
  UPDATE public.myli_reviews SET restaurant_id = NEW.restaurant_id
   WHERE myli_location_id = NEW.myli_location_id AND restaurant_id IS DISTINCT FROM NEW.restaurant_id;
  RETURN NEW;
END $$;
CREATE TRIGGER myli_location_propagate AFTER UPDATE OF restaurant_id ON public.myli_locations
FOR EACH ROW WHEN (OLD.restaurant_id IS DISTINCT FROM NEW.restaurant_id) EXECUTE FUNCTION public.myli_location_propagate();

CREATE OR REPLACE FUNCTION public.myli_norm(t text) RETURNS text LANGUAGE sql IMMUTABLE SET search_path=public AS $$
  SELECT btrim(regexp_replace(regexp_replace(
    translate(lower(coalesce(t,'')),'àâäáãéèêëíìîïóòôöõúùûüçñ''’-','aaaaaeeeeiiiiooooouuuucn   '),
    '(chicken street|tasty crousty|tasty|crousty|\mcs\M|\mtc\M)','','g'),'[^a-z0-9]+',' ','g'))
$$;

CREATE OR REPLACE FUNCTION public.myli_match_locations() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE l record; cand uuid[]; meth text;
BEGIN
  FOR l IN SELECT * FROM public.myli_locations WHERE match_method IS DISTINCT FROM 'manual' LOOP
    meth := NULL;
    SELECT array_agg(DISTINCT r.id) INTO cand
      FROM (SELECT DISTINCT uber_store_uuid u FROM public.myli_reviews
             WHERE myli_location_id = l.myli_location_id AND uber_store_uuid IS NOT NULL) x
      JOIN public.restaurants r ON r.chain_id = l.chain_id
       AND (lower(r.uber_store_id) = lower(x.u)
            OR r.id IN (SELECT restaurant_id FROM public.restaurant_uber_ids ru WHERE lower(ru.uber_store_id) = lower(x.u)));
    IF cardinality(cand) = 1 THEN meth := 'uber_uuid'; END IF;
    IF meth IS NULL THEN
      SELECT array_agg(r.id) INTO cand FROM public.restaurants r
       WHERE r.chain_id = l.chain_id AND public.myli_norm(r.name) <> '' AND public.myli_norm(l.name) <> ''
         AND (' '||public.myli_norm(l.name)||' ' LIKE '% '||public.myli_norm(r.name)||' %'
              OR ' '||public.myli_norm(r.name)||' ' LIKE '% '||public.myli_norm(l.name)||' %');
      IF cardinality(cand) = 1 THEN meth := 'name_city'; END IF;
    END IF;
    IF meth IS NULL THEN
      SELECT array_agg(r.id) INTO cand FROM public.restaurants r
       WHERE r.chain_id = l.chain_id AND public.myli_norm(r.city) <> '' AND public.myli_norm(r.city) = public.myli_norm(l.city);
      IF cardinality(cand) = 1 THEN meth := 'name_city'; END IF;
    END IF;
    IF meth IS NULL THEN cand := ARRAY[NULL::uuid]; END IF;
    UPDATE public.myli_locations SET restaurant_id = cand[1], match_method = meth
     WHERE myli_location_id = l.myli_location_id
       AND (restaurant_id IS DISTINCT FROM cand[1] OR match_method IS DISTINCT FROM meth);
  END LOOP;
  RETURN (SELECT jsonb_object_agg(coalesce(match_method,'none'), n) FROM (SELECT match_method, count(*) n FROM public.myli_locations GROUP BY 1) s);
END $$;

REVOKE ALL ON FUNCTION public.myli_match_locations() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.myli_match_locations() TO service_role;