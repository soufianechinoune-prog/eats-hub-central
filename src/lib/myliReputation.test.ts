import { describe, expect, it } from "vitest";
import { eligibleRating, reputationLeaders, reputationPeriod, type ReputationRow } from "./myliReputation";

const row = (name: string, score: number, count: number, delta = 0, previous = 10) => ({ restaurant_id: name, name, score, review_count: count, score_delta: delta, previous_count: previous }) as ReputationRow;
describe("Classement Myli", () => {
  it("ne classe pas 9 avis et classe 10 avis", () => { expect(eligibleRating(9, 5)).toBe(false); expect(eligibleRating(10, 4)).toBe(true); expect(eligibleRating(10, null)).toBe(false); });
  it("classe les meilleurs par moyenne simple et exclut les petits volumes", () => { expect(reputationLeaders([row("A", 4.2, 20), row("B", 4.8, 10), row("C", 5, 9)]).best.map((r) => r.name)).toEqual(["B", "A"]); });
  it("classe les restaurants à surveiller par note croissante", () => { expect(reputationLeaders([row("A", 4.8, 10), row("B", 2.5, 15)]).watch.map((r) => r.name)).toEqual(["B", "A"]); });
  it("retient uniquement les progressions positives comparables", () => { expect(reputationLeaders([row("A", 4, 10, 0.2), row("B", 4, 10, 0.6), row("C", 4, 10, -0.1), row("D", 5, 10, 1, 9)]).growth.map((r) => r.name)).toEqual(["B", "A"]); });
  it("limite les trois listes à 10 restaurants", () => { const leaders = reputationLeaders(Array.from({ length: 20 }, (_, i) => row(String(i), 4, 20, 0.2))); expect(leaders.best).toHaveLength(10); expect(leaders.watch).toHaveLength(10); expect(leaders.growth).toHaveLength(10); });
});
describe("Périodes Myli", () => {
  it("arrête le mois en cours au jour de Paris et garde une durée inclusive", () => { expect(reputationPeriod({ periodMode: "month", selectedYear: 2026, selectedMonth: 12 }, new Date(2026, 11, 10))).toEqual({ start: "2026-12-01", end: "2026-12-10", days: 10 }); });
  it("préserve les bornes personnalisées", () => { expect(reputationPeriod({ periodMode: "range", selectedYear: 2026, selectedMonth: 12, dateRange: { from: new Date(2026, 10, 1), to: new Date(2026, 10, 30) } }, new Date(2026, 11, 10))).toEqual({ start: "2026-11-01", end: "2026-11-30", days: 30 }); });
});