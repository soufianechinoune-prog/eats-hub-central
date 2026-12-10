import { describe, expect, it } from "vitest";
import { extractAbsa, reviewUrl } from "../../supabase/functions/myli-sync/absa";

describe("Myli ABSA", () => {
  it("keeps aligned categories, sentiment and topic", () => {
    expect(extractAbsa({ absaCategories: [["staff_friendliness", "staff"], ["wait_time", "order_accuracy", "service"]], absaSentiments: ["positive", "negative"], absaTopics: ["late_order", "cold_food"] }).absa).toEqual([
      { categories: ["staff_friendliness", "staff"], sentiment: "positive", topic: "late_order" },
      { categories: ["wait_time", "order_accuracy", "service"], sentiment: "negative", topic: "cold_food" },
    ]);
  });
  it("includes distinct leaf and parent categories", () => {
    expect(extractAbsa({ absaCategories: [["wait_time", "service"], ["service_speed", "service"]] }).themes).toEqual(["wait_time", "service", "service_speed"]);
  });
  it("marks fetched empty analysis without inventing themes", () => {
    expect(extractAbsa({})).toEqual({ absa: [], themes: [], absa_fetched: true });
  });
  it("requests analysis on initial pages", () => {
    expect(new URL(reviewUrl("https://gateway.myli.io/v2", { groups: "2611" })).searchParams.get("withAbsaAnalysis")).toBe("true");
  });
  it("continues cursors without repeating the filters they already carry", () => {
    expect(new URL(reviewUrl("https://gateway.myli.io/v2", { cursor: "next", limit: "200" }, true)).search).toBe("?cursor=next&limit=200");
  });
  it("restricts historical theme pages to reviews with comments", () => {
    expect(new URL(reviewUrl("https://gateway.myli.io/v2", { groups: "2611" }, true)).searchParams.get("commentType")).toBe("with_comment");
  });
});