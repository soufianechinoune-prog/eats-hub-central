import { describe, expect, it } from "vitest";
import { splashHealthUpdate, splashSyncError } from "../../supabase/functions/sync-splash360/connectionHealth";
import { isPOSSyncStale } from "../lib/posConnectionHealth";

describe("Splash connection health", () => {
  const now = "2026-12-11T10:22:00Z";
  it("translates invalid_grant", () => {
    expect(splashSyncError(new Error('Auth Splash360 échouée (400): {"error":"invalid_grant"}'))).toBe("Mot de passe Splash refusé");
  });
  it("records failures without changing previous success, credentials or active status", () => {
    expect(splashHealthUpdate(new Error("Service indisponible"), now)).toEqual({
      last_sync_error: "Service indisponible", last_sync_error_at: now,
    });
  });
  it("clears errors and timestamps successful syncs without erasing the error history date", () => {
    expect(splashHealthUpdate(null, now)).toEqual({ last_sync_error: null, last_sync_ok_at: now, last_sync_at: now });
  });
  it("flags only syncs older than two hours", () => {
    expect(isPOSSyncStale("2026-12-11T08:21:59Z", Date.parse(now))).toBe(true);
    expect(isPOSSyncStale("2026-12-11T08:22:00Z", Date.parse(now))).toBe(false);
    expect(isPOSSyncStale("2026-12-11T08:22:01Z", Date.parse(now))).toBe(false);
    expect(isPOSSyncStale(null, Date.parse(now))).toBe(false);
  });
});