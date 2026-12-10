import { differenceInCalendarDays, endOfMonth, endOfWeek, endOfYear, format, startOfMonth, startOfWeek, startOfYear, subDays } from "date-fns";
import type { PeriodMode } from "@/contexts/AnalyticsContext";

export const MYLI_PLATFORMS = ["Google", "Uber Eats", "Deliveroo"] as const;
export type ReviewPlatform = "Toutes" | typeof MYLI_PLATFORMS[number];
export interface ReputationRow {
  restaurant_id: string; name: string; score: number | null; review_count: number;
  previous_score: number | null; previous_count: number; n1_score: number | null; n1_count: number;
  rank: number | null; score_delta: number | null; score_n1_delta: number | null; count_growth: number | null;
  five_pct: number | null; negative_pct: number | null; worst_theme: string | null;
  ca: number | null; ca_n1: number | null; ca_growth: number | null; orders: number | null; basket: number | null;
}
export interface ReputationAlert {
  restaurant_id: string; name: string; kind: "rating" | "theme"; family: string | null;
  recent: number; baseline: number; recent_count: number; baseline_count: number;
}
export interface ReputationSummary {
  rows: ReputationRow[]; alerts: ReputationAlert[]; median: number | null; eligible_count: number;
  text_count: number; fetched_count: number; previous_start: string; previous_end: string; alert_end: string;
}
export interface ReputationTheme {
  family: string; positive: number; negative: number; neutral: number; negative_share: number | null;
  previous_positive: number; previous_negative: number; negative_delta: number;
}
export interface WeeklyReputation {
  week: string; ca: number; orders: number; partial: boolean;
  google_score: number | null; google_count: number;
  uber_score: number | null; uber_count: number;
  deliveroo_score: number | null; deliveroo_count: number;
}
export interface ReviewHighlight { id: number; platform: string; score: number; published_at: string; content: string; themes: string[]; kind: "positive" | "negative" }
export interface RestaurantReputation {
  summary: ReputationSummary; platforms: (ReputationRow & { platform: string; median: number | null; eligible_count: number })[];
  themes: ReputationTheme[]; weekly: WeeklyReputation[]; highlights: ReviewHighlight[];
}

export const numberFR = (value: number | null | undefined, digits = 0) => value == null ? "—" : new Intl.NumberFormat("fr-FR", { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
export const changeFR = (value: number | null | undefined, suffix = "", digits = 1) => value == null ? "—" : `${value > 0 ? "+" : ""}${numberFR(value, digits)}${suffix}`;
export const eligibleRating = (count: number, score: number | null) => count >= 10 && score !== null;
export function reputationLeaders(rows: ReputationRow[]) {
  const eligible = rows.filter((r) => eligibleRating(r.review_count, r.score));
  const sorted = [...eligible].sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || b.review_count - a.review_count || a.name.localeCompare(b.name));
  return { best: sorted.slice(0, 10), watch: [...eligible].sort((a, b) => (a.score ?? 0) - (b.score ?? 0) || b.review_count - a.review_count).slice(0, 10), growth: eligible.filter((r) => r.previous_count >= 10 && (r.score_delta ?? 0) > 0).sort((a, b) => (b.score_delta ?? 0) - (a.score_delta ?? 0)).slice(0, 10) };
}

export function reputationPeriod(ctx: { periodMode: PeriodMode; selectedYear: number; selectedMonth: number; dateRange?: { from?: Date; to?: Date } }, today: Date) {
  let start: Date, end: Date;
  const month = new Date(ctx.selectedYear, ctx.selectedMonth - 1, 1);
  switch (ctx.periodMode) {
    case "month": start = month; end = endOfMonth(month); break;
    case "year": start = startOfYear(new Date(ctx.selectedYear, 0, 1)); end = endOfYear(start); break;
    case "range": start = ctx.dateRange?.from ?? startOfMonth(today); end = ctx.dateRange?.to ?? today; break;
    case "yesterday": start = end = subDays(today, 1); break;
    case "previous_week": start = startOfWeek(subDays(today, 7), { weekStartsOn: 1 }); end = endOfWeek(start, { weekStartsOn: 1 }); break;
    case "7d": start = subDays(today, 6); end = today; break;
    case "30d": start = subDays(today, 29); end = today; break;
    default: start = startOfMonth(today); end = today;
  }
  const min = new Date(2025, 0, 1);
  start = start < min ? min : start > today ? today : start;
  end = end > today ? today : end < start ? start : end;
  return { start: format(start, "yyyy-MM-dd"), end: format(end, "yyyy-MM-dd"), days: differenceInCalendarDays(end, start) + 1 };
}

// Construct a local calendar date from Paris, even when the browser is in another timezone.
export function parisToday() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const part = (name: string) => Number(parts.find((p) => p.type === name)?.value);
  return new Date(part("year"), part("month") - 1, part("day"));
}