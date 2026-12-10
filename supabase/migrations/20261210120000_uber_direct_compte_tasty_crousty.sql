-- Uber Direct : second compte (Tasty Crousty), lu par la même synchronisation.
-- La file de relecture peut viser un seul compte : 'cs' (Chicken Street), 'tc' (Tasty Crousty) ou NULL (tous).
ALTER TABLE public.uber_direct_resync_queue ADD COLUMN IF NOT EXISTS account text;
COMMENT ON COLUMN public.uber_direct_resync_queue.account IS 'Compte Uber Direct à relire : cs, tc, ou NULL pour tous les comptes configurés.';
