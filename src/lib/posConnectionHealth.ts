export function isPOSSyncStale(lastSyncAt: string | null, now = Date.now()): boolean {
  return lastSyncAt !== null && now - new Date(lastSyncAt).getTime() > 2 * 60 * 60 * 1000;
}