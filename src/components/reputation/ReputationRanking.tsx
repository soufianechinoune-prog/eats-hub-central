import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { numberFR, type ReputationRow } from "@/lib/myliReputation";
import { Delta, Rating } from "./ReputationMetrics";

type SortKey = "rank" | "name" | "score" | "score_delta" | "score_n1_delta" | "review_count" | "five_pct" | "negative_pct" | "worst_theme" | "ca_growth";
const columns: { key: SortKey; label: string }[] = [{ key: "rank", label: "Rang" }, { key: "name", label: "Restaurant" }, { key: "score", label: "Note" }, { key: "score_delta", label: "Écart précédent" }, { key: "score_n1_delta", label: "Écart N-1" }, { key: "review_count", label: "Avis / évolution" }, { key: "five_pct", label: "5 étoiles" }, { key: "negative_pct", label: "Négatifs" }, { key: "worst_theme", label: "Thème le plus reproché" }, { key: "ca_growth", label: "CA vs N-1" }];
export function ReputationRanking({ rows, onOpen }: { rows: ReputationRow[]; onOpen: (id: string) => void }) {
  const [sort, setSort] = useState<SortKey>("rank"), [ascending, setAscending] = useState(true), [search, setSearch] = useState("");
  const sorted = useMemo(() => rows.filter((r) => r.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr"))).sort((a, b) => {
    const av = a[sort], bv = b[sort];
    if (av == null) return bv == null ? a.name.localeCompare(b.name) : 1;
    if (bv == null) return -1;
    return (typeof av === "string" && typeof bv === "string" ? av.localeCompare(bv) : Number(av) - Number(bv)) * (ascending ? 1 : -1);
  }), [rows, sort, ascending, search]);
  return <section className="space-y-3" aria-label="Classement des restaurants">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">Classement du périmètre <span className="text-sm font-normal text-muted-foreground">· {rows.length} restaurants</span></h2><div className="relative w-64 max-w-full"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Rechercher dans le classement" placeholder="Rechercher un restaurant" className="pl-9" /></div></div>
    <Table><TableHeader><TableRow>{columns.map((c) => <TableHead key={c.key} aria-sort={sort === c.key ? ascending ? "ascending" : "descending" : "none"}><Button variant="ghost" size="sm" className="h-auto justify-start gap-1 px-0 text-xs" onClick={() => { setAscending(sort === c.key ? !ascending : c.key === "rank" || c.key === "name"); setSort(c.key); }}>{c.label}{sort === c.key ? ascending ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" /> : <ArrowUpDown className="h-3 w-3 opacity-40" />}</Button></TableHead>)}</TableRow></TableHeader>
    <TableBody>{sorted.map((r) => <TableRow key={r.restaurant_id} className="cursor-pointer" onClick={() => onOpen(r.restaurant_id)}>
      <TableCell className="tabular-nums text-muted-foreground">{r.rank == null ? "NC" : r.rank}</TableCell><TableCell className="min-w-56"><Button variant="link" className="h-auto whitespace-normal p-0 text-left font-medium text-foreground" onClick={(e) => { e.stopPropagation(); onOpen(r.restaurant_id); }}>{r.name}</Button></TableCell>
      <TableCell className="min-w-36"><Rating score={r.score} count={r.review_count} /></TableCell><TableCell><Delta value={r.score_delta} muted={r.review_count < 10 || r.previous_count < 10} /></TableCell><TableCell><Delta value={r.score_n1_delta} muted={r.review_count < 10 || r.n1_count < 10} /></TableCell>
      <TableCell><div className="tabular-nums">{numberFR(r.review_count)}</div><div className="text-xs"><Delta value={r.count_growth} suffix=" %" /></div></TableCell><TableCell className="tabular-nums">{numberFR(r.five_pct, 1)} %</TableCell><TableCell className="tabular-nums">{numberFR(r.negative_pct, 1)} %</TableCell><TableCell className="min-w-40 text-xs">{r.worst_theme ?? "—"}</TableCell><TableCell title={`CA ${numberFR(r.ca)} € · N-1 ${numberFR(r.ca_n1)} €`}><Delta value={r.ca_growth} suffix=" %" /></TableCell>
    </TableRow>)}{!sorted.length && <TableRow><TableCell colSpan={10} className="h-24 text-center text-muted-foreground">Aucun restaurant dans ce périmètre.</TableCell></TableRow>}</TableBody></Table>
    <p className="text-xs text-muted-foreground">NC : moins de 10 avis, non classé. Écarts en points de note ; précédent = même durée. Corrélation n’est pas causalité.</p>
  </section>;
}