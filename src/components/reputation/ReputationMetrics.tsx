import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { changeFR, eligibleRating, numberFR } from "@/lib/myliReputation";

export function Rating({ score, count }: { score: number | null; count: number }) {
  const eligible = eligibleRating(count, score);
  return <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums", !eligible && "text-muted-foreground")} title={!eligible ? "Moins de 10 avis : note non classée" : `${count} avis sur la période`}>
    <span className="inline-flex items-center gap-1 font-semibold"><Star className={cn("h-3.5 w-3.5", eligible && "text-warning")} />{numberFR(score, 2)}<span className="text-xs font-normal text-muted-foreground">/5</span></span><span className="text-xs text-muted-foreground">{numberFR(count)} avis</span>
  </div>;
}
export function Delta({ value, suffix = "", muted = false }: { value: number | null; suffix?: string; muted?: boolean }) {
  return <span className={cn("whitespace-nowrap tabular-nums", muted || value == null || value === 0 ? "text-muted-foreground" : value > 0 ? "text-success" : "text-destructive")}>{changeFR(value, suffix)}</span>;
}
export function AbsaCoverage({ text, fetched }: { text: number; fetched: number }) {
  return <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><Badge variant="outline" className="font-normal">Myli</Badge><span>Thèmes analysés : {numberFR(fetched)} / {numberFR(text)} avis avec texte</span>{fetched < text && <Badge variant="secondary" className="font-normal">Rattrapage en cours</Badge>}</div>;
}