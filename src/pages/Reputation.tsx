import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, Star, TrendingUp, Trophy } from "lucide-react";
import { useAnalyticsContext } from "@/contexts/AnalyticsContext";
import { useActiveRestaurants } from "@/hooks/useChainRestaurants";
import { useMyliReputation } from "@/hooks/useMyliReputation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ReputationFilters } from "@/components/reputation/ReputationFilters";
import { ReputationRanking } from "@/components/reputation/ReputationRanking";
import { AbsaCoverage, Delta, Rating } from "@/components/reputation/ReputationMetrics";
import { numberFR, parisToday, reputationLeaders, reputationPeriod, type ReviewPlatform } from "@/lib/myliReputation";

export default function Reputation() {
  const ctx = useAnalyticsContext(), navigate = useNavigate();
  const [platform, setPlatform] = useState<ReviewPlatform>("Toutes");
  const period = reputationPeriod(ctx, parisToday());
  const restaurants = useActiveRestaurants();
  const ids = useMemo(() => {
    const active = (restaurants.data ?? []).map((r) => r.id);
    return ctx.selectedRestaurants.length ? active.filter((id) => ctx.selectedRestaurants.includes(id)) : active;
  }, [restaurants.data, ctx.selectedRestaurants]);
  const query = useMyliReputation(ctx.selectedChainId, ids, period.start, period.end, platform, restaurants.isSuccess);
  const data = query.data, leaders = reputationLeaders(data?.rows ?? []);
  const open = (id: string) => navigate(`/restaurants/${id}/performance?tab=reviews&platform=${encodeURIComponent(platform)}&return=${encodeURIComponent("/analytics/reputation")}`);
  const lists = [{ title: "Top 10 bons élèves", icon: Trophy, rows: leaders.best, accent: "text-success" }, { title: "10 à surveiller", icon: AlertTriangle, rows: leaders.watch, accent: "text-destructive" }, { title: "10 plus fortes progressions", icon: TrendingUp, rows: leaders.growth, accent: "text-primary" }];
  return <main className="mx-auto max-w-[1600px] space-y-6 p-4 md:p-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="flex items-center gap-2 text-2xl font-semibold"><Star className="h-6 w-6 text-warning" />Avis & réputation</h1>{data && <span className="text-sm text-muted-foreground">Médiane {numberFR(data.median, 2)} /5 · {data.eligible_count} restaurants classés</span>}</div>
    <ReputationFilters start={period.start} end={period.end} platform={platform} onPlatform={setPlatform} />
    {(query.isLoading || restaurants.isLoading) && <div className="grid gap-4 md:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-72" />)}</div>}
    {(query.error || restaurants.error) && <div role="alert" className="flex items-center justify-between gap-3 border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">Impossible de charger la réputation.<Button variant="outline" size="sm" onClick={() => { void query.refetch(); void restaurants.refetch(); }}>Réessayer</Button></div>}
    {data && <>
      <AbsaCoverage text={data.text_count} fetched={data.fetched_count} />
      <div className="grid gap-6 border-b border-border pb-6 xl:grid-cols-3">{lists.map((list, i) => <section key={list.title} className={i ? "xl:border-l xl:border-border xl:pl-6" : ""}><h2 className="mb-3 flex items-center gap-2 text-base font-semibold"><list.icon className={`h-4 w-4 ${list.accent}`} />{list.title}</h2><ol className="space-y-1">{list.rows.map((r, index) => <li key={r.restaurant_id}><Button variant="ghost" className="h-auto w-full justify-start gap-2 px-1 py-2 text-left" onClick={() => open(r.restaurant_id)}><span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">{index + 1}</span><div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{r.name}</div><Rating score={r.score} count={r.review_count} /></div>{i === 2 && <Delta value={r.score_delta} />}</Button></li>)}</ol>{!list.rows.length && <p className="py-8 text-sm text-muted-foreground">{i === 2 ? "Aucune progression comparable sur cette période." : "Aucun restaurant avec au moins 10 avis."}</p>}</section>)}</div>
      <ReputationRanking rows={data.rows} onOpen={open} />
      {query.revenueLoading && <p className="text-xs text-muted-foreground">Actualisation du CA Mijo…</p>}
      {query.revenueError && <p className="text-xs text-destructive">CA temporairement indisponible ; le classement des avis reste consultable.</p>}
      <section className="space-y-3 border-t border-border pt-5"><div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="flex items-center gap-2 text-lg font-semibold"><AlertTriangle className="h-5 w-5 text-warning" />Alertes réputation</h2><span className="text-xs text-muted-foreground">4 dernières semaines closes · jusqu’au {new Date(`${data.alert_end}T12:00:00`).toLocaleDateString("fr-FR")}</span></div>
        {data.alerts.length ? <div className="divide-y divide-border">{data.alerts.map((a) => <div key={`${a.restaurant_id}-${a.kind}-${a.family}`} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><Button variant="link" className="h-auto p-0 font-medium text-foreground" onClick={() => open(a.restaurant_id)}>{a.name}</Button><p className="mt-1 text-sm">{a.kind === "rating" ? `Note en baisse : ${numberFR(a.recent, 2)} /5 (${a.recent_count} avis) contre ${numberFR(a.baseline, 2)} /5 (${a.baseline_count} avis sur les 8 semaines précédentes).` : `${a.family} : ${a.recent_count} mentions négatives contre ${numberFR(a.baseline, 1)} en moyenne sur 4 semaines (${a.baseline_count} sur les 12 semaines précédentes).`}</p></div><AlertTriangle className="h-4 w-4 shrink-0 text-warning" /></div>)}</div> : <p className="py-5 text-sm text-muted-foreground">Aucune alerte répondant aux seuils sur ce périmètre.</p>}
        <p className="text-xs text-muted-foreground">Note : baisse ≥ 0,2 point, au moins 15 avis dans chaque période. Thème : au moins 5 mentions négatives et doublement par rapport à la moyenne sur 4 semaines des 12 précédentes.</p>
      </section>
    </>}
    {restaurants.isSuccess && !ids.length && <p className="py-12 text-center text-muted-foreground">Aucun restaurant actif sélectionné.</p>}
  </main>;
}