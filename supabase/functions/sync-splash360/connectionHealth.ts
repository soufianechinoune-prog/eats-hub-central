/** Only health metadata: never change credentials, active state or sales. */
export function splashSyncError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return /invalid_grant/i.test(message)
    ? "Mot de passe Splash refusé"
    : message.slice(0, 500);
}

export function splashHealthUpdate(error: unknown | null, now = new Date().toISOString()) {
  return error === null
    ? { last_sync_error: null, last_sync_ok_at: now, last_sync_at: now }
    : { last_sync_error: splashSyncError(error), last_sync_error_at: now };
}