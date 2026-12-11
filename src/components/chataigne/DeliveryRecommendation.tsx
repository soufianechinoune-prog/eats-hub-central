import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Lightbulb } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { parseDeliveryGainRows, type DeliveryGainRow } from "@/lib/deliveryGain";
import {
  currentMarkupRate, deliveryPrice, mainCause, recommend, recoStatus, recoWindow, simulate, NO_CHANGE,
  RECO_CAUSE_LABEL, RECO_CHAINS, RECO_FAMILY_LABEL, RECO_LOSS_THRESHOLD, RECO_MIN_ORDERS, RECO_STATUS_LABEL, RECO_TARGET_PER_ORDER, RECO_WINDOW_DAYS,
  type RecoChainConfig, type RecoOption, type RecoOrder, type RecoProfile, type RecoRates, type RecoStatus,
} from "@/lib/deliveryRecommendation";

type Rpc = (fn: string, params: Record<string, unknown>) => Promise<{ data: Record<string, unknown>[] | null; error: Error | null }>;
const rpc: Rpc = (fn, params) => (supabase.rpc as unknown as Rpc)(fn, params);

const eur = (v: number | null | undefined, sign = false) => {
  if (v == null || !Number.isFinite(v)) return "—";
  const s = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(Math.abs(v));
  if (v < 0) return `−${s}`;
  return sign && v > 0 ? `+${s}` : s;
};
const pct = (v: number) => `${(v * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} %`;
const day = (d: string) => format(parseISO(d), "d MMM", { locale: fr });

export interface RecoRestaurant {
  restaurantId: string;
  name: string;
  orders: number;
  net: number | null;
  status: RecoStatus | null;
  profile: RecoProfile;
}

export interface RecoSummary {
  cfg: RecoChainConfig;
  window: { start: string; end: string; clipped: boolean };
  byRestaurant: Map<string, RecoRestaurant>;
  network: RecoProfile;
}

const profileOf = (r: DeliveryGainRow): RecoProfile => {
  const fees = r.real_delivery_fees ?? 0;
  const svc = r.real_service_fees ?? 0;
  const markup = r.real_markup ?? 0;
  return {
    orders: r.real_orders,
    takeaway: Math.max(0, (r.real_total ?? 0) - fees - svc - markup),
    markup,
    uberMinusFee: (r.real_cost ?? 0) - fees,
  };
};

/** Statut de chaque restaurant sur la fenêtre de recommandation (hors taxe, offre neutralisée). null si l'enseigne n'a pas de recommandation. */
export function useRecoSummary(chainId: string | null | undefined, restaurantIds: string[] | undefined) {
  const cfg = chainId ? RECO_CHAINS[chainId] : undefined;
  const win = useMemo(() => (cfg ? recoWindow(new Date(), cfg) : null), [cfg]);
  return useQuery<RecoSummary | null, Error>({
    queryKey: ["chataigne-delivery-reco-summary", chainId, restaurantIds, win?.start, win?.end],
    queryFn: async () => {
      if (!cfg || !win) return null;
      const { data, error } = await rpc("get_chataigne_delivery_gain", {
        p_start: win.start, p_end: win.end, p_restaurant_ids: restaurantIds, p_scope: "all", p_tax: "ht",
      });
      if (error) throw error;
      const rows = parseDeliveryGainRows(data);
      const byRestaurant = new Map<string, RecoRestaurant>();
      const network: RecoProfile = { orders: 0, takeaway: 0, markup: 0, uberMinusFee: 0 };
      for (const r of rows) {
        const net = r.real_orders > 0 && r.gain_real != null && r.real_service_fees != null && r.chataigne_fees != null && r.stripe_fees != null
          ? r.gain_real + r.real_service_fees - r.chataigne_fees - r.stripe_fees
          : null;
        const profile = profileOf(r);
        byRestaurant.set(r.restaurant_id, { restaurantId: r.restaurant_id, name: r.restaurant_name, orders: r.real_orders, net, status: recoStatus(r.real_orders, net), profile });
        if (net != null) {
          network.orders += profile.orders;
          network.takeaway += profile.takeaway;
          network.markup += profile.markup;
          network.uberMinusFee += profile.uberMinusFee;
        }
      }
      return { cfg, window: win, byRestaurant, network };
    },
    enabled: !!cfg && !!win && !!restaurantIds && restaurantIds.length > 0,
    staleTime: 10 * 60 * 1000,
  });
}

const STATUS_CLASS: Record<RecoStatus, string> = {
  fix: "border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20",
  watch: "border-amber-500/40 bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-400",
  ok: "border-transparent bg-transparent text-muted-foreground",
  few: "border-border bg-muted text-muted-foreground hover:bg-muted/80",
};

export const RECO_STATUS_TIP: Record<RecoStatus, string> = {
  fix: `Perte de plus de ${eur(RECO_LOSS_THRESHOLD)} HT par commande livrée sur les ${RECO_WINDOW_DAYS} derniers jours. Cliquez pour voir les réglages proposés.`,
  watch: `Reste entre −${eur(RECO_LOSS_THRESHOLD)} et +${eur(RECO_LOSS_THRESHOLD)} HT par commande : le restaurant est à la limite, une partie de ses commandes est en perte. Cliquez pour le détail.`,
  ok: "Reste positif : rien à corriger.",
  few: `Moins de ${RECO_MIN_ORDERS} commandes livrées sur la période : trop peu pour juger.`,
};

/** Badge de la colonne « Recommandation ». Rien pour un restaurant sans souci. */
export function RecoBadge({ status, onOpen }: { status: RecoStatus | null | undefined; onOpen: () => void }) {
  if (!status || status === "ok") return <span className="text-xs text-muted-foreground">—</span>;
  return (
    <Badge
      variant="outline"
      role="button"
      tabIndex={0}
      title={RECO_STATUS_TIP[status]}
      onClick={(e) => { e.stopPropagation(); onOpen(); }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); onOpen(); } }}
      className={cn("cursor-pointer whitespace-nowrap text-[11px] font-medium", STATUS_CLASS[status])}
    >
      {status === "fix" && <Lightbulb className="mr-1 h-3 w-3" />}
      {RECO_STATUS_LABEL[status]}
    </Badge>
  );
}

const n = (v: unknown) => (v == null ? null : Number(v));

async function fetchRecoOrders(restaurantId: string, start: string, end: string): Promise<RecoOrder[]> {
  const { data, error } = await rpc("get_chataigne_delivery_gain_orders", { p_start: start, p_end: end, p_restaurant_id: restaurantId, p_scope: "all", p_tax: "ht" });
  if (error) throw error;
  const out: RecoOrder[] = [];
  for (const r of data ?? []) {
    const uber = n(r.real_cost), chataigne = n(r.chataigne_fee), payment = n(r.stripe_fee);
    if (uber == null || chataigne == null || payment == null) continue;
    out.push({
      takeaway: n(r.items_takeaway) ?? 0, items: n(r.items_delivery) ?? 0, markup: n(r.markup) ?? 0,
      fee: n(r.delivery_fee) ?? 0, service: n(r.service_fee) ?? 0, uber, chataigne, payment,
    });
  }
  return out;
}

/** Valeur la plus fréquente, arrondie au centime. */
const mostCommon = (values: number[]) => {
  const c = new Map<number, number>();
  for (const v of values) c.set(Math.round(v * 100) / 100, (c.get(Math.round(v * 100) / 100) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
};

function LeverRow({ label, now, next, changed, tip }: { label: string; now: string; next: string; changed: boolean; tip?: string }) {
  return (
    <div className={cn("grid grid-cols-[minmax(0,1fr)_6.5rem_6.5rem] items-baseline gap-x-3 py-1 text-sm", !changed && "text-muted-foreground")} title={tip}>
      <span>{label}</span>
      <span className="text-right tabular-nums">{now}</span>
      <span className={cn("text-right tabular-nums", changed && "font-semibold text-foreground")}>{changed ? next : "inchangé"}</span>
    </div>
  );
}

function OptionCard({ index, option, baseRate, serviceTtc, firstTierTtc, orders, baseNet }: {
  index: number; option: RecoOption; baseRate: number; serviceTtc: number | null; firstTierTtc: number; orders: number; baseNet: number;
}) {
  const { levers: l, result: r } = option;
  const mk = l.markupRate ?? baseRate;
  const title = index === 0 ? `Option 1 · la plus discrète pour le client (${RECO_FAMILY_LABEL[option.family].toLowerCase()})` : `Option ${index + 1} · ${RECO_FAMILY_LABEL[option.family].toLowerCase()}`;
  const worst = Math.min(r.net, r.netIfDropped);
  return (
    <div className={cn("rounded-lg border p-3", index === 0 && "border-primary/50 bg-primary/5")}>
      <div className="mb-2 text-sm font-semibold">{title}</div>
      {!option.reachesTarget && (
        <p className="mb-2 text-xs text-destructive">Aucune combinaison raisonnable ne suffit à ramener ce restaurant à l'équilibre : voici celle qui s'en approche le plus.</p>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)_6.5rem_6.5rem] gap-x-3 border-b pb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        <span>Réglage</span><span className="text-right">Actuel</span><span className="text-right">Proposé</span>
      </div>
      <LeverRow label="Markup moyen sur le prix emporté" now={pct(baseRate)} next={pct(mk)} changed={l.markupRate != null}
        tip="Écart moyen entre le prix livraison et le prix emporté des produits. À régler produit par produit dans Châtaigne." />
      <LeverRow label="Premier palier de livraison" now={eur(firstTierTtc)} next={eur(firstTierTtc + l.firstTierPlus)} changed={l.firstTierPlus > 0}
        tip="Le prix d'appel « livraison dès … » : c'est le plus visible pour le client." />
      <LeverRow label="Autres paliers de livraison" now="grille actuelle" next={`+${eur(l.otherTiersPlus)} chacun`} changed={l.otherTiersPlus > 0} />
      <LeverRow label="Frais de service" now={eur(serviceTtc)} next={eur((serviceTtc ?? 0) + l.servicePlus)} changed={l.servicePlus > 0} />
      <LeverRow label="Minimum de commande" now="aucun" next={l.minBasket == null ? "aucun" : eur(l.minBasket)} changed={l.minBasket != null} />
      <div className="mt-3 space-y-1 border-t pt-2 text-sm">
        <div className="flex justify-between gap-3">
          <span>Reste estimé sur la période</span>
          <span className="tabular-nums">
            <span className="text-destructive">{eur(baseNet)}</span> → <span className={cn("font-semibold", worst < 0 ? "text-destructive" : "text-success")}>{eur(r.net, true)}</span>
          </span>
        </div>
        <div className="flex justify-between gap-3 text-muted-foreground">
          <span>Commandes encore en perte</span><span className="tabular-nums">{r.lossOrders} sur {orders}</span>
        </div>
        <div className="flex justify-between gap-3 text-muted-foreground">
          <span>Ce que le client paie en plus, en moyenne</span><span className="tabular-nums">{eur(r.clientExtraTtc, true)} TTC par commande</span>
        </div>
        {l.markupRate != null && (
          <div className="flex justify-between gap-3 text-muted-foreground">
            <span>Exemple : produit à 10,00 € à emporter</span>
            <span className="tabular-nums">{eur(deliveryPrice(10, baseRate))} → {eur(deliveryPrice(10, mk))} en livraison</span>
          </div>
        )}
        {l.minBasket != null && (
          <p className="text-xs text-muted-foreground">
            {r.belowMin} commande{r.belowMin > 1 ? "s" : ""} sur {orders} ({Math.round((100 * r.belowMin) / Math.max(orders, 1))} %) étai{r.belowMin > 1 ? "ent" : "t"} sous {eur(l.minBasket)}.
            Le reste estimé suppose que ces clients complètent leur panier ; s'ils renoncent, il serait de {eur(r.netIfDropped, true)} sur les {r.ordersIfDropped} autres commandes.
          </p>
        )}
      </div>
    </div>
  );
}

/** Bandeau d'un restaurant : chiffres de la période, cause principale, réglages actuels face aux options proposées. */
export function RecoSheet({ restaurant, summary, rates, onClose }: {
  restaurant: RecoRestaurant | null; summary: RecoSummary | null | undefined; rates: RecoRates | null; onClose: () => void;
}) {
  const win = summary?.window;
  const { data: orders, isLoading, error } = useQuery<RecoOrder[], Error>({
    queryKey: ["chataigne-delivery-reco-orders", restaurant?.restaurantId, win?.start, win?.end],
    queryFn: () => fetchRecoOrders(restaurant!.restaurantId, win!.start, win!.end),
    enabled: !!restaurant && !!win,
    staleTime: 10 * 60 * 1000,
  });
  const firstTier = summary?.cfg.firstTierTtc ?? 0;
  const calc = useMemo(() => {
    if (!orders || !rates || orders.length === 0) return null;
    const baseRate = currentMarkupRate(orders);
    const now = simulate(orders, NO_CHANGE, rates, firstTier, baseRate);
    const options = now.orders >= RECO_MIN_ORDERS ? recommend(orders, rates, firstTier) : [];
    const serviceTtc = mostCommon(orders.map((o) => o.service * (1 + rates.vatFees)));
    const tiers = [...new Set(orders.map((o) => Math.round(o.fee * (1 + rates.vatFees) * 10) / 10))].sort((a, b) => a - b);
    return { baseRate, now, options, serviceTtc, tiers };
  }, [orders, rates, firstTier]);
  const cause = restaurant && summary ? mainCause(restaurant.profile, summary.network) : null;

  return (
    <Sheet open={!!restaurant} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Recommandation · {restaurant?.name}</SheetTitle>
          <SheetDescription>
            {win && <>Commandes livrées du {day(win.start)} au {day(win.end)}{win.clipped && summary ? ` (la période commence au ${day(summary.cfg.conditionsStart)} : ${summary.cfg.conditionsNote})` : ` (${RECO_WINDOW_DAYS} derniers jours)`}. </>}
            Montants hors taxe, offres neutralisées.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-4 space-y-4">
          {isLoading && <Skeleton className="h-64 w-full" />}
          {error && <p className="text-sm text-destructive">Impossible de charger les commandes : {error.message}</p>}
          {!rates && <p className="text-sm text-muted-foreground">TVA et frais de paiement non réglés pour cette enseigne : pas de simulation possible.</p>}
          {calc && restaurant && (
            <>
              <div className="rounded-lg bg-muted/50 p-3 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span><span className="font-semibold">{calc.now.orders}</span> commandes</span>
                  <span>reste <span className={cn("font-semibold", calc.now.net < 0 ? "text-destructive" : "text-success")}>{eur(calc.now.net, true)}</span> ({eur(calc.now.net / calc.now.orders, true)} par commande)</span>
                  <span><span className="font-semibold">{Math.round((100 * calc.now.lossOrders) / calc.now.orders)} %</span> des commandes en perte</span>
                </div>
                {cause && (
                  <div className="mt-1 text-muted-foreground" title="Écart avec la moyenne du réseau qui coûte le plus à ce restaurant, par commande.">
                    Cause principale : <span className="font-medium text-foreground">{RECO_CAUSE_LABEL[cause.cause]}</span>
                    {cause.cause !== "model" && <> (environ {eur(cause.perOrder)} de moins par commande que la moyenne du réseau)</>}
                  </div>
                )}
                <div className="mt-1 text-xs text-muted-foreground">
                  Réglages lus dans les commandes : markup moyen {pct(calc.baseRate)}, frais de service {eur(calc.serviceTtc)}, paliers payés {calc.tiers.map((t) => eur(t)).join(" · ")} (TTC).
                </div>
              </div>

              {calc.now.orders < RECO_MIN_ORDERS ? (
                <p className="text-sm text-muted-foreground">Moins de {RECO_MIN_ORDERS} commandes : trop peu pour recommander un changement.</p>
              ) : calc.options.length === 0 ? (
                <p className="text-sm text-muted-foreground">Le reste atteint déjà l'objectif ({eur(RECO_TARGET_PER_ORDER, true)} par commande) : aucun changement à proposer. Le restaurant reste à surveiller.</p>
              ) : (
                calc.options.map((o, i) => (
                  <OptionCard key={i} index={i} option={o} baseRate={calc.baseRate} serviceTtc={calc.serviceTtc} firstTierTtc={firstTier} orders={calc.now.orders} baseNet={calc.now.net} />
                ))
              )}

              <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                <li>Chaque option est calculée en rejouant les commandes de la période avec les nouveaux réglages. Objectif : au moins {eur(RECO_TARGET_PER_ORDER, true)} HT par commande, pour garder une petite marge.</li>
                <li>Les options sont classées de la moins à la plus gênante pour le client : une hausse répartie dans le prix des produits se remarque moins qu'une hausse des frais de service ou du premier palier « livraison dès … ». À gêne égale, la plus simple passe devant.</li>
                <li>La simulation suppose que les clients commandent autant qu'avant. Après un changement, comparez le nombre de commandes et le panier moyen avant et après.</li>
                <li>Mijotek ne modifie rien dans Châtaigne : les réglages se changent dans Châtaigne.</li>
              </ul>
            </>
          )}
          {orders && orders.length === 0 && <p className="text-sm text-muted-foreground">Aucune commande livrée avec une course Uber Direct connue sur la période.</p>}
        </div>
      </SheetContent>
    </Sheet>
  );
}
