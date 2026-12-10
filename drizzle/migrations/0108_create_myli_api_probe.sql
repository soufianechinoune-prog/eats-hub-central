CREATE TABLE public.myli_api_probe (id bigserial PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(), endpoint text, http_status int, body jsonb, body_text text);
ALTER TABLE public.myli_api_probe ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.myli_api_probe FROM anon, authenticated;