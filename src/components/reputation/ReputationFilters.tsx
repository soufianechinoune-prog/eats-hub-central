import { endOfMonth, format, startOfMonth, startOfQuarter, subDays, subMonths } from "date-fns";
import { useAnalyticsContext } from "@/contexts/AnalyticsContext";
import { AnalyticsHeader } from "@/components/analytics/AnalyticsHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MYLI_PLATFORMS, parisToday, type ReviewPlatform } from "@/lib/myliReputation";

export function ReputationFilters({ start, end, platform, onPlatform, restaurantScope = true }: { start: string; end: string; platform: ReviewPlatform; onPlatform: (p: ReviewPlatform) => void; restaurantScope?: boolean }) {
  const ctx = useAnalyticsContext();
  const today = parisToday();
  const iso = (date: Date) => format(date, "yyyy-MM-dd");
  const setRange = (s: string, e: string) => {
    ctx.setPeriodMode("range");
    ctx.setDateRange({ from: new Date(`${s}T12:00:00`), to: new Date(`${e}T12:00:00`) });
  };
  const presets = [
    { label: "Mois en cours", s: iso(startOfMonth(today)), e: iso(today) },
    { label: "Mois précédent", s: iso(startOfMonth(subMonths(today, 1))), e: iso(endOfMonth(subMonths(today, 1))) },
    { label: "Trimestre", s: iso(startOfQuarter(today)), e: iso(today) },
    { label: "12 derniers mois", s: iso(subDays(subMonths(today, 12), -1)), e: iso(today) },
  ];
  return <div className="space-y-3">
    {restaurantScope && <AnalyticsHeader hideFilters />}
    <div className="flex flex-wrap items-end gap-3 border-b border-border pb-4">
      <div className="flex flex-wrap gap-1.5">
        {presets.map((p) => <Button key={p.label} size="sm" variant={p.s === start && p.e === end ? "secondary" : "outline"} onClick={() => setRange(p.s, p.e)}>{p.label}</Button>)}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <div className="space-y-1"><Label className="text-xs" htmlFor="reputation-from">Du</Label><Input id="reputation-from" type="date" min="2025-01-01" max={end} value={start} className="h-9 w-36" onChange={(e) => e.target.value && setRange(e.target.value, end)} /></div>
        <div className="space-y-1"><Label className="text-xs" htmlFor="reputation-to">Au</Label><Input id="reputation-to" type="date" min={start} max={iso(today)} value={end} className="h-9 w-36" onChange={(e) => e.target.value && setRange(start, e.target.value)} /></div>
      </div>
      <div className="ml-auto min-w-40 space-y-1"><Label className="text-xs">Plateforme</Label><Select value={platform} onValueChange={(v) => onPlatform(v as ReviewPlatform)}><SelectTrigger aria-label="Plateforme des avis" className="h-9"><SelectValue /></SelectTrigger><SelectContent>{["Toutes", ...MYLI_PLATFORMS].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select></div>
    </div>
  </div>;
}