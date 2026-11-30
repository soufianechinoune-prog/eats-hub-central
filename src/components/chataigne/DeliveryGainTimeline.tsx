import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { addDays, format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChevronDown } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { mergeGainTimeline, monthChunks, type GainScope, type GainTimelinePoint } from "@/lib/deliveryGain";

/**
 * La livraison face à l'emporté, semaine par semaine.
 * La ligne 0 € est l'emporté : au-dessus, une commande livrée laisse plus au restaurant que la même à emporter.
 * Même calcul que le reste de la page (même périmètre, même vue hors taxe / TTC), regroupé par semaine.
 */

type Rpc = (fn: string, params: Record<string, unknown>) => Promise<{ data: Record<string, unknown>[] | null; error: Error | null }>;
const rpc: Rpc = (fn, params) => (supabase.rpc as unknown as Rpc)(fn, params);

// Couleurs prises dans les jetons du thème. Les deux séries se distinguent aussi par le trait (plein / pointillé).
const GAP_COLOR = "hsl(var(--chart-1))";
const GAIN_COLOR = "hsl(var(--chart-3))";
const AXIS = "hsl(var(--muted-foreground))";
const Y_WIDTH = 56;
const MARGIN = { top: 8, right: 12, bottom: 0, left: 0 };

const eur = (v: number | null | undefined, sign = false) => {
  if (v == null || !Number.isFinite(v)) return "—";
  const s = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(Math.abs(v));
  if (v < 0) return `−${s}`;
  return sign && v > 0 ? `+${s}` : s;
};
const int = (v: number) => new Intl.NumberFormat("fr-FR").format(Math.round(v || 0));
const axisEur = (v: number) => `${v < 0 ? "−" : v > 0 ? "+" : ""}${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(Math.abs(v))} €`;
const tone = (v: number | null | undefined) => (v == null ? "text-muted-foreground" : v < 0 ? "text-destructive" : "text-success");
const weekLabel = (iso: string) => format(parseISO(iso), "d MMM", { locale: fr });
const weekRange = (iso: string) => `du ${format(parseISO(iso), "d MMM", { locale: fr })} au ${format(addDays(parseISO(iso), 6), "d MMM", { locale: fr })}`;

function Key({ color, dashed, thin }: { color: string; dashed?: boolean; thin?: boolean }) {
  return (
    <svg width="22" height="8" aria-hidden className="shrink-0">
      <line x1="1" y1="4" x2="21" y2="4" stroke={color} strokeWidth={thin ? 1 : 2.5} strokeDasharray={dashed ? "5 3" : undefined} strokeLinecap="round" />
    </svg>
  );
}

interface Props {
  start: string;
  end: string;
  restaurantIds: string[];
  scope: GainScope;
  tax: "ht" | "ttc";
  /** Faux si l'enseigne n'a pas de réglage de frais : seule la ligne « gain livraison » est alors tracée. */
  hasFees: boolean;
}

export function DeliveryGainTimeline({ start, end, restaurantIds, scope, tax, hasFees }: Props) {
  const { data, isLoading, error } = useQuery<GainTimelinePoint[], Error>({
    queryKey: ["chataigne-delivery-gain-timeline", start, end, restaurantIds, scope, tax],
    queryFn: async () => {
      // Un appel par mois, deux à la fois : chaque mois est calculé avec ses propres prix à emporter, sans requête lourde.
      const chunks = monthChunks(start, end);
      const out: (Record<string, unknown>[] | null)[] = [];
      for (let i = 0; i < chunks.length; i += 2) {
        const part = await Promise.all(
          chunks.slice(i, i + 2).map(async (c) => {
            const { data, error } = await rpc("get_chataigne_delivery_gain_timeline", { p_start: c.start, p_end: c.end, p_restaurant_ids: restaurantIds, p_scope: scope, p_tax: tax });
            if (error) throw error;
            return data;
          }),
        );
        out.push(...part);
      }
      return mergeGainTimeline(out);
    },
    enabled: restaurantIds.length > 0,
  });

  const points = useMemo(() => (data ?? []).map((p) => ({ ...p, label: weekLabel(p.weekStart) })), [data]);
  const drawn = points.filter((p) => p.gainPerOrder != null);
  const last = drawn[drawn.length - 1];
  const headline = last ? (hasFees ? last.gapPerOrder : last.gainPerOrder) : null;
  const dots = drawn.length <= 30;

  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div>
          <h2 className="text-lg font-semibold">Dans le temps : la livraison face à l'emporté</h2>
          <p className="text-sm text-muted-foreground">
            Par commande, semaine par semaine, montants {tax === "ht" ? "hors taxe" : "TTC"}.
            {hasFees && " Au-dessus de la ligne 0 €, une commande livrée laisse plus au restaurant que la même à emporter ; en dessous, elle laisse moins."}
            {last && (
              <>
                {" "}Dernière semaine ({weekRange(last.weekStart)}) :{" "}
                <span className={cn("font-semibold tabular-nums", tone(headline))}>{eur(headline, true)}</span> par commande.
              </>
            )}
          </p>
        </div>

        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : error ? (
          <p className="text-sm text-destructive">L'évolution n'a pas pu être chargée : {error.message}</p>
        ) : drawn.length < 2 ? (
          <p className="text-sm text-muted-foreground">
            Il faut au moins deux semaines pour tracer une évolution. Choisissez une période plus longue (par exemple l'année) en haut de la page.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
              {hasFees && <span className="inline-flex items-center gap-1.5"><Key color={GAP_COLOR} /> Écart vs emporté (question 2)</span>}
              <span className="inline-flex items-center gap-1.5"><Key color={GAIN_COLOR} dashed={hasFees} /> Gain livraison (question 1)</span>
              <span className="inline-flex items-center gap-1.5"><Key color="hsl(var(--foreground))" thin /> 0 € : {hasFees ? "même résultat qu'à emporter" : "la course est juste couverte"}</span>
            </div>

            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={points} margin={{ ...MARGIN, bottom: 8 }} syncId="delivery-gain-timeline">
                  <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="label" hide />
                  <YAxis
                    width={Y_WIDTH} stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => axisEur(Number(v))}
                    // L'axe contient toujours le 0 € (la référence) et s'arrête à l'euro rond au-delà des valeurs.
                    domain={[(min: number) => Math.floor(Math.min(min, 0)), (max: number) => Math.ceil(Math.max(max, 0))]} allowDecimals={false}
                  />
                  <ReferenceLine y={0} stroke="hsl(var(--foreground))" strokeWidth={1} />
                  <Tooltip
                    cursor={{ stroke: AXIS, strokeWidth: 1 }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const p = payload[0].payload as GainTimelinePoint;
                      return (
                        <div className="rounded-xl border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg">
                          <div className="font-medium">Semaine {weekRange(p.weekStart)}</div>
                          <div className="mb-1.5 text-xs text-muted-foreground">
                            {int(p.pricedOrders)} commande{p.pricedOrders > 1 ? "s" : ""}
                            {p.orders > p.pricedOrders && ` (+ ${int(p.orders - p.pricedOrders)} sans course Uber Direct, non comptées)`}
                          </div>
                          {hasFees && (
                            <div className="flex items-center justify-between gap-6">
                              <span className="inline-flex items-center gap-1.5"><Key color={GAP_COLOR} /> Écart vs emporté</span>
                              <span className="font-semibold tabular-nums">{eur(p.gapPerOrder, true)}</span>
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-6">
                            <span className="inline-flex items-center gap-1.5"><Key color={GAIN_COLOR} dashed={hasFees} /> Gain livraison</span>
                            <span className="font-semibold tabular-nums">{eur(p.gainPerOrder, true)}</span>
                          </div>
                          <div className="mt-1.5 space-y-0.5 border-t pt-1.5 text-xs text-muted-foreground">
                            <div className="flex justify-between gap-6"><span>Markup</span><span className="tabular-nums">{eur(p.markupPerOrder)}</span></div>
                            <div className="flex justify-between gap-6"><span>Frais de livraison client</span><span className="tabular-nums">{eur(p.feesPerOrder)}</span></div>
                            <div className="flex justify-between gap-6"><span>Course Uber Direct</span><span className="tabular-nums">{eur(p.uberPerOrder == null ? null : -p.uberPerOrder)}</span></div>
                            {hasFees && (
                              <>
                                <div className="flex justify-between gap-6"><span>Frais de service en plus</span><span className="tabular-nums">{eur(p.serviceExtraPerOrder, true)}</span></div>
                                <div className="flex justify-between gap-6"><span>Paiement en plus (estimé)</span><span className="tabular-nums">{eur(p.stripeExtraPerOrder == null ? null : -p.stripeExtraPerOrder)}</span></div>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Line
                    type="linear" dataKey="gainPerOrder" name="Gain livraison" stroke={GAIN_COLOR} strokeWidth={2} strokeDasharray={hasFees ? "5 3" : undefined}
                    dot={dots ? { r: 2.5, fill: GAIN_COLOR, stroke: "hsl(var(--card))", strokeWidth: 1.5, strokeDasharray: "0" } : false}
                    activeDot={{ r: 4.5, stroke: "hsl(var(--card))", strokeWidth: 2 }} isAnimationActive={false}
                  />
                  {hasFees && (
                    <Line
                      type="linear" dataKey="gapPerOrder" name="Écart vs emporté" stroke={GAP_COLOR} strokeWidth={2.5}
                      dot={dots ? { r: 3, fill: GAP_COLOR, stroke: "hsl(var(--card))", strokeWidth: 1.5 } : false}
                      activeDot={{ r: 5, stroke: "hsl(var(--card))", strokeWidth: 2 }} isAnimationActive={false}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div>
              <div className="mb-1 text-xs text-muted-foreground" style={{ paddingLeft: Y_WIDTH }}>Commandes livrées par semaine</div>
              <div className="h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={points} margin={{ ...MARGIN, top: 2 }} syncId="delivery-gain-timeline" barCategoryGap="20%">
                    <XAxis dataKey="label" stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
                    <YAxis width={Y_WIDTH} stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} tickCount={3} tickFormatter={(v) => int(Number(v))} />
                    <Tooltip cursor={{ fill: "hsl(var(--muted))" }} content={() => null} />
                    <Bar dataKey="orders" name="Commandes livrées" fill="hsl(var(--muted-foreground) / 0.45)" radius={[3, 3, 0, 0]} maxBarSize={22} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <Collapsible>
              <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                Voir les chiffres par semaine
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="mt-2 overflow-x-auto rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="whitespace-nowrap text-xs">Semaine</TableHead>
                        {["Commandes", "Markup", "Frais livr.", "Uber Direct", "Gain livraison", ...(hasFees ? ["Service en plus", "Paiement en plus", "Écart vs emporté"] : [])].map((h) => (
                          <TableHead key={h} className={cn("whitespace-nowrap text-right text-xs", (h === "Gain livraison" || h === "Écart vs emporté") && "font-bold text-foreground")}>{h}</TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[...points].reverse().map((p) => (
                        <TableRow key={p.weekStart}>
                          <TableCell className="whitespace-nowrap text-sm">{weekRange(p.weekStart)}</TableCell>
                          <TableCell className="text-right tabular-nums">{int(p.pricedOrders)}</TableCell>
                          <TableCell className="text-right tabular-nums">{eur(p.markupPerOrder)}</TableCell>
                          <TableCell className="text-right tabular-nums">{eur(p.feesPerOrder)}</TableCell>
                          <TableCell className="text-right tabular-nums">{eur(p.uberPerOrder)}</TableCell>
                          <TableCell className={cn("text-right font-semibold tabular-nums", tone(p.gainPerOrder))}>{eur(p.gainPerOrder, true)}</TableCell>
                          {hasFees && (
                            <>
                              <TableCell className="text-right tabular-nums">{eur(p.serviceExtraPerOrder, true)}</TableCell>
                              <TableCell className="text-right tabular-nums text-muted-foreground">{eur(p.stripeExtraPerOrder)}</TableCell>
                              <TableCell className={cn("text-right font-semibold tabular-nums", tone(p.gapPerOrder))}>{eur(p.gapPerOrder, true)}</TableCell>
                            </>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Moyennes par commande, sur les commandes dont la course Uber Direct est connue. Chaque mois est calculé avec ses propres prix à emporter :
                  sur plusieurs mois, le total peut différer de quelques euros de celui du haut de page.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </>
        )}
      </CardContent>
    </Card>
  );
}
