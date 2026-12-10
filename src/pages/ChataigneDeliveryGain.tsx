import { Fragment, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import * as XLSX from "xlsx";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, FileSpreadsheet, Search } from "lucide-react";

import { AppLayout } from "@/components/layout/AppLayout";
import { ChannelNavShell } from "@/components/overview/ChannelNavShell";
import { AnalyticsHeader } from "@/components/analytics/AnalyticsHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useChataigneOrderItems, type ChataigneOrderItemRow } from "@/hooks/useChataigne";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useAnalyticsContext } from "@/contexts/AnalyticsContext";
import { resolveBrandScopedRestaurantIds } from "@/lib/brandScope";
import { useDataGranularity } from "@/hooks/useDataGranularity";
import {
  deliveryGainTotals, netFigures, OFFER_KIND_LABEL, parseDeliveryGainRows, parseOfferGainRows, parseOfferKind, restaurantFigures,
  type DeliveryGainRow, type GainFigures, type GainScope, type OfferGainRow, type OfferKind,
} from "@/lib/deliveryGain";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeliveryGainTimeline } from "@/components/chataigne/DeliveryGainTimeline";

const eur = (v: number | null | undefined, sign = false) => {
  if (v == null || !Number.isFinite(v)) return "—";
  const s = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(Math.abs(v));
  if (v < 0) return `−${s}`;
  return sign && v > 0 ? `+${s}` : s;
};
const int = (v: number) => new Intl.NumberFormat("fr-FR").format(Math.round(v || 0));
const tone = (v: number | null | undefined) =>
  v == null ? "text-muted-foreground" : v < 0 ? "text-destructive" : "text-success";

/** Un terme du calcul, écrit en ligne : montant en gras, intitulé souligné en pointillé, explication au survol. */
function Term({ value, label, tip }: { value: string; label: string; tip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span tabIndex={0} className="cursor-help whitespace-nowrap">
          <span className="font-semibold tabular-nums text-foreground">{value}</span>{" "}
          <span className="underline decoration-dotted decoration-muted-foreground/50 underline-offset-4">{label}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs text-left text-xs font-normal">{tip}</TooltipContent>
    </Tooltip>
  );
}

/** Une ligne de calcul : intitulé, sous-total en gras, puis les termes qui le composent. */
function CalcLine({ label, total, children }: { label?: string; total?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
      {label && <span>{label}</span>}
      {total && <span className="font-semibold tabular-nums text-foreground">{total}</span>}
      {label && <span>:</span>}
      {children}
    </div>
  );
}

/** Une question, sa réponse par commande, le calcul en une ou deux lignes, puis le total de la période. */
function Question({ title, value, verdict, tip, children, period }: { title: string; value: number | null; verdict: string; tip: string; children: React.ReactNode; period: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        value == null ? "bg-card" : value >= 0 ? "border-success/30 bg-success/10" : "border-destructive/30 bg-destructive/10",
      )}
    >
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <span tabIndex={0} className={cn("cursor-help text-2xl font-bold tabular-nums", value != null && tone(value))}>{eur(value, true)}</span>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs text-left text-xs font-normal">{tip}</TooltipContent>
        </Tooltip>
        <span className="text-sm text-muted-foreground">{value == null ? verdict : <>par commande · {verdict}</>}</span>
      </div>
      <div className="mt-2 space-y-1 text-sm text-muted-foreground">{children}</div>
      <div className="mt-2 border-t border-border/60 pt-2 text-xs text-muted-foreground">{period}</div>
    </div>
  );
}

interface OrderRow {
  order_id: string;
  short_id: string | null;
  order_datetime: string;
  total_amount: number | null;
  markup: number | null;
  delivery_fee: number | null;
  real_cost: number | null;
  cap_cost: number | null;
  distance_km: number | null;
  gain_cap: number | null;
  gain_real: number | null;
  items_without_ref: number;
  service_fee: number | null;
  items_delivery: number | null;
  items_takeaway: number | null;
  /** Estimations (réglage par enseigne), absentes de la donnée. */
  chataigne_fee: number | null;
  stripe_fee: number | null;
  service_balance: number | null;
  full_result: number | null;
  /** Comparaison avec la même commande en emporté. */
  service_extra: number | null;
  stripe_extra: number | null;
  takeaway_gap: number | null;
  /** Offre client de la commande. total_amount est le total hors offre ; paid_amount ce que le client a réellement payé. */
  offer_kind: OfferKind;
  offer_label: string | null;
  discount: number;
  paid_amount: number | null;
}

/** Vue hors taxe (par défaut) ou TTC. */
type TaxMode = "ht" | "ttc";
/** Réglages de l'enseigne : taux de TVA par nature de montant et frais de paiement (lus en base, jamais en dur ici). */
interface FeeTier { upTo: number | null; fee: number }
interface GainSettings {
  vatItems: number | null; vatFees: number | null; vatUber: number | null; vatNote: string | null; stripePct: number | null; stripeFixed: number | null;
  /** Frais Châtaigne : montant unique, ou paliers selon le rang de la commande dans le mois du restaurant. */
  chataigneFee: number | null; chataigneTiers: FeeTier[] | null;
  /** restaurant_progressive : paliers par restaurant (Chicken Street). chain_volume_flat : tarif unique selon le volume du mois de l'enseigne (Tasty Crousty). */
  chataigneBasis: string | null; graceUntil: string | null; graceMaxFee: number | null;
  /** TVA facturée sur les frais Châtaigne (0 = autoliquidée). */
  vatChataigne: number | null;
}
const feeEur = (v: number) => `${v.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} €`;
const nth = (v: number) => (v === 1 ? "1re" : `${v}e`);
/** Explication des frais Châtaigne, écrite à partir du réglage de l'enseigne (jamais en dur). */
function chataigneVatTxt(st: GainSettings | undefined, tax: TaxMode): string {
  const v = st?.vatChataigne ?? 0;
  if (v <= 0) return "Hors taxe, TVA autoliquidée.";
  return tax === "ht" ? `Hors taxe : TVA de ${pct(v)} retirée (le restaurant la récupère).` : `TTC : TVA de ${pct(v)} comprise (le restaurant la récupère).`;
}
function chataigneTip(st: GainSettings | undefined, tax: TaxMode = "ht"): string {
  const tiers = st?.chataigneTiers;
  const vat = chataigneVatTxt(st, tax);
  if (st?.chataigneBasis === "chain_volume_flat" && tiers && tiers.length > 0) {
    let from = 0;
    const parts = tiers.map((t) => {
      const txt = t.upTo == null ? `au-delà de ${from.toLocaleString("fr-FR")} : ${feeEur(t.fee)}` : `${from.toLocaleString("fr-FR")} à ${t.upTo.toLocaleString("fr-FR")} : ${feeEur(t.fee)}`;
      from = (t.upTo ?? from) + 1;
      return txt;
    });
    const grace = st.graceUntil && st.graceMaxFee != null
      ? ` Période de grâce jusqu'au ${new Date(st.graceUntil).toLocaleDateString("fr-FR")} (exclu) : ${feeEur(st.graceMaxFee)} au plus.`
      : "";
    return `Frais Châtaigne : un même tarif pour chaque commande, livrée ou à emporter, selon le nombre de commandes du mois de toute l'enseigne (${parts.join(" ; ")}).${grace} ${vat}`;
  }
  if (!tiers || tiers.length === 0) {
    return st?.chataigneFee == null ? "Frais Châtaigne : non réglés pour cette enseigne." : `Frais Châtaigne : ${feeEur(st.chataigneFee)} par commande (réglage de l'enseigne). ${vat}`;
  }
  let from = 1;
  const parts = tiers.map((t) => {
    const txt = t.upTo == null ? `${feeEur(t.fee)} au-delà` : from === 1 ? `${feeEur(t.fee)} par commande jusqu'à la ${nth(t.upTo)} du mois` : `${feeEur(t.fee)} de la ${nth(from)} à la ${nth(t.upTo)}`;
    from = (t.upTo ?? from) + 1;
    return txt;
  });
  return `Frais Châtaigne, par restaurant : ${parts.join(", ")}. Le total du mois est réparti sur toutes les commandes du restaurant, livrées ou à emporter : c'est donc le même montant des deux côtés. ${vat}`;
}
const paymentTip = (st: GainSettings | undefined) =>
  st?.stripePct == null
    ? "Frais de paiement : non réglés pour cette enseigne."
    : `Frais de paiement par carte : ${(st.stripePct * 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} % du total payé par le client + ${feeEur(st.stripeFixed ?? 0)} par commande (réglage de l'enseigne, pas un montant lu sur facture). Pas de TVA.`;
type VatKind = "items" | "fees" | "uber" | "pay" | "mix" | "none";
const pct = (v: number | null | undefined) => (v == null ? "taux non réglé" : `${(v * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} %`);
/** Fin d'info-bulle : quelle TVA s'applique à ce montant, et si elle est comprise ou retirée. */
function vatSuffix(kind: VatKind, tax: TaxMode, st: GainSettings | undefined): string {
  if (kind === "none") return "";
  if (kind === "pay") return " Pas de TVA sur les frais de paiement.";
  if (kind === "mix") {
    return tax === "ht"
      ? " Calculé sur des montants hors taxe."
      : " Calculé sur des montants TTC, alors que les taux de TVA diffèrent d'une ligne à l'autre : la vue hors taxe est la plus juste.";
  }
  const rate = kind === "items" ? st?.vatItems : kind === "fees" ? st?.vatFees : st?.vatUber;
  const who = kind === "uber" ? "le restaurant la récupère" : "le restaurant la reverse à l'État";
  return tax === "ht" ? ` Hors taxe : TVA de ${pct(rate)} retirée (${who}).` : ` TTC : TVA de ${pct(rate)} comprise (${who}).`;
}

type Rpc = (fn: string, params: Record<string, unknown>) => Promise<{ data: Record<string, unknown>[] | null; error: Error | null }>;
// Appel écrit ainsi pour garder le client Supabase comme contexte de la méthode.
const rpc: Rpc = (fn, params) => (supabase.rpc as unknown as Rpc)(fn, params);

function OfferBadge({ kind, label }: { kind: OfferKind; label?: string | null }) {
  if (kind === "none") return null;
  return (
    <Badge variant="secondary" className="ml-2 font-sans text-[11px] font-medium" title={label ?? undefined}>
      {OFFER_KIND_LABEL[kind]}
    </Badge>
  );
}

const num = (v: unknown) => (v == null ? null : Number(v));

const Line = ({ label, value, strong, className }: { label: string; value: string; strong?: boolean; className?: string }) => (
  <div className={cn("flex items-baseline justify-between gap-4 py-1 text-sm", strong && "font-semibold")}>
    <span className={cn(!strong && "text-muted-foreground")}>{label}</span>
    <span className={cn("tabular-nums", className)}>{value}</span>
  </div>
);

const toOrderRow = (r: Record<string, unknown>): OrderRow => ({
  order_id: String(r.order_id),
  short_id: r.short_id == null ? null : String(r.short_id),
  order_datetime: String(r.order_datetime),
  total_amount: num(r.total_amount),
  markup: num(r.markup),
  delivery_fee: num(r.delivery_fee),
  real_cost: num(r.real_cost),
  cap_cost: num(r.cap_cost),
  distance_km: num(r.distance_km),
  gain_cap: num(r.gain_cap),
  gain_real: num(r.gain_real),
  items_without_ref: Number(r.items_without_ref) || 0,
  service_fee: num(r.service_fee),
  items_delivery: num(r.items_delivery),
  items_takeaway: num(r.items_takeaway),
  chataigne_fee: num(r.chataigne_fee),
  stripe_fee: num(r.stripe_fee),
  service_balance: num(r.service_balance),
  full_result: num(r.full_result),
  service_extra: num(r.service_extra),
  stripe_extra: num(r.stripe_extra),
  takeaway_gap: num(r.takeaway_gap),
  offer_kind: parseOfferKind(r.offer_kind ?? "none"),
  offer_label: r.offer_label == null ? null : String(r.offer_label),
  discount: Number(r.discount) || 0,
  paid_amount: num(r.paid_amount),
});

/** Commandes livrées d'un restaurant, dans le périmètre et la vue (hors taxe ou TTC) demandés. */
async function fetchOrderRows(restaurantId: string, start: string, end: string, scope: GainScope, tax: TaxMode): Promise<OrderRow[]> {
  const { data, error } = await rpc("get_chataigne_delivery_gain_orders", { p_start: start, p_end: end, p_restaurant_id: restaurantId, p_scope: scope, p_tax: tax });
  if (error) throw error;
  return (data ?? []).map(toOrderRow);
}

/** Colonnes du comparatif du panneau : article, prix livraison, prix emporté, écart (l'écart est masqué sur petit écran). */
const GRID = "grid grid-cols-[minmax(0,1fr)_4.75rem_4.75rem] items-baseline gap-x-3 sm:grid-cols-[minmax(0,1fr)_5.5rem_5.5rem_4.75rem]";

/** D'où vient le prix emporté d'un article (affiché au survol). */
const SOURCE_TIP: Record<string, string> = {
  resto: "Prix payé pour cet article sur les commandes à emporter de ce restaurant.",
  version: "Prix payé à emporter dans les restaurants qui ont la même grille de prix (cet article n'a pas été vendu à emporter ici sur la période).",
  grid: "Prix de la grille en restaurant (cet article n'a pas été vendu à emporter sur la période).",
};

/** Panneau latéral : la commande du client, article par article, en livraison et à emporter, puis le calcul du gain. */
function OrderSheet({ order: pageOrder, restaurantId, restaurantName, onClose, tax: pageTax, scope, start, end, settings }: { order: OrderRow | null; restaurantId: string; restaurantName: string; onClose: () => void; tax: TaxMode; scope: GainScope; start: string; end: string; settings: GainSettings | undefined }) {
  // Onglet propre au panneau, placé tout en haut : il règle tout le panneau (articles, frais, calcul) sans changer la vue de la page.
  const [tax, setTax] = useState<TaxMode>(pageTax);
  useEffect(() => setTax(pageTax), [pageTax, pageOrder?.order_id]);
  // Même période que la page : le prix emporté de référence dépend de la période, les deux vues doivent donc la partager.
  const { data: other, isLoading: otherLoading, error: otherError } = useQuery<OrderRow[], Error, OrderRow | null>({
    queryKey: ["chataigne-delivery-gain-orders", restaurantId, start, end, scope, tax],
    queryFn: () => fetchOrderRows(restaurantId, start, end, scope, tax),
    select: (rows) => rows.find((r) => r.order_id === pageOrder?.order_id) ?? null,
    enabled: !!pageOrder && tax !== pageTax,
  });
  const order = tax === pageTax ? pageOrder : other ?? null;
  const { data: head, isLoading: headLoading } = useQuery({
    queryKey: ["chataigne-gain-order-head", pageOrder?.order_id],
    queryFn: async () => {
      const { data, error } = await supabase.from("chataigne_orders").select("chataigne_order_id").eq("id", pageOrder!.order_id).maybeSingle();
      if (error) throw error;
      return { chataigneOrderId: data?.chataigne_order_id ?? null };
    },
    enabled: !!pageOrder,
  });
  const { data: items, isLoading: itemsLoading } = useChataigneOrderItems(head?.chataigneOrderId ?? null);
  // Prix emporté de chaque article, trouvé comme dans le calcul du markup (même période que la page). Lus en TTC, convertis à l'affichage.
  const { data: takeaway, isLoading: takeawayLoading, error: takeawayError } = useQuery<{ prices: Map<string, { price: number | null; source: string | null }> }, Error>({
    queryKey: ["chataigne-gain-order-takeaway-prices", pageOrder?.order_id, start, end],
    queryFn: async () => {
      const { data, error } = await rpc("get_chataigne_delivery_gain_order_items", { p_order_id: pageOrder!.order_id, p_start: start, p_end: end });
      if (error) throw error;
      const prices = new Map<string, { price: number | null; source: string | null }>();
      for (const r of data ?? []) {
        prices.set(String(r.item_row_id), { price: num(r.takeaway_unit_price), source: r.price_source == null ? null : String(r.price_source) });
      }
      return { prices };
    },
    enabled: !!pageOrder,
  });

  const tree = useMemo(() => {
    const list = items ?? [];
    const children = new Map<string, ChataigneOrderItemRow[]>();
    for (const it of list) {
      if (it.depth > 0 && it.parent_item_id) {
        if (!children.has(it.parent_item_id)) children.set(it.parent_item_id, []);
        children.get(it.parent_item_id)!.push(it);
      }
    }
    // Deux lignes identiques dans la même commande partagent le même identifiant : leurs choix ne sont affichés qu'une fois.
    const owner = new Map<string, string>();
    for (const it of list) if (it.item_id && !owner.has(it.item_id)) owner.set(it.item_id, it.id);
    return { roots: list.filter((it) => it.depth === 0), children, owner };
  }, [items]);
  const unknownTakeaway = takeaway ? (items ?? []).some((it) => it.unit_price_amount > 0 && takeaway.prices.get(it.id)?.price == null) : false;
  // Les articles sont lus en TTC. En vue hors taxe, on retire la TVA des articles (taux réglé pour l'enseigne, jamais en dur).
  const itemDivisor = tax === "ttc" ? 1 : settings?.vatItems == null ? null : 1 + settings.vatItems;
  const conv = (ttc: number) => (itemDivisor == null ? null : Math.round((ttc / itemDivisor) * 100) / 100);
  // Les totaux viennent du calcul lui-même (dans la vue choisie) : ils sont donc identiques au détail affiché plus bas.
  const takeawayService = order?.service_fee == null || order.service_extra == null ? null : Math.round((order.service_fee - order.service_extra) * 100) / 100;
  const takeawayTotal = order?.items_takeaway == null || takeawayService == null ? null : Math.round((order.items_takeaway + takeawayService) * 100) / 100;
  const discount = order?.discount ?? 0;
  const ht = tax === "ht";
  const vatNote = (rate: number | null | undefined) => `TVA ${pct(rate)} ${ht ? "retirée" : "comprise"}`;

  const wait = takeawayLoading ? "…" : "—";
  const waitOrder = !order && otherLoading ? "…" : "—";
  const gapCell = (delivered: number | null | undefined, away: number | null | undefined) => {
    const g = delivered == null || away == null ? null : Math.round((delivered - away) * 100) / 100;
    return <span className={cn("hidden text-right tabular-nums sm:block", g == null || g === 0 ? "text-muted-foreground" : tone(g))}>{g == null ? "" : eur(g, true)}</span>;
  };

  const renderItem = (it: ChataigneOrderItemRow, level: number): React.ReactNode => {
    const paid = it.unit_price_amount > 0;
    const ref = takeaway?.prices.get(it.id);
    const delivered = paid ? conv(it.quantity * it.unit_price_amount) : null;
    const away = paid && ref?.price != null ? conv(it.quantity * ref.price) : null;
    const known = paid && ref?.price != null;
    return (
      <Fragment key={it.id}>
        <div className={cn(GRID, "py-1", level === 0 ? "text-sm font-medium" : "text-sm text-muted-foreground")}>
          <span style={{ paddingLeft: level * 16 }}>
            {it.quantity > 1 || level === 0 ? `${it.quantity} × ` : ""}
            {it.item_name ?? "Article"}
          </span>
          <span className="whitespace-nowrap text-right tabular-nums">{paid ? eur(delivered) : ""}</span>
          <span
            className={cn("whitespace-nowrap text-right tabular-nums", paid && !known && "text-xs font-normal text-muted-foreground")}
            title={!paid ? undefined : known ? SOURCE_TIP[ref?.source ?? ""] : takeaway ? "Prix emporté inconnu pour cet article : son markup est compté pour 0 €." : undefined}
          >
            {!paid ? "" : known ? eur(away) : takeaway ? "inconnu" : wait}
          </span>
          {gapCell(delivered, away)}
        </div>
        {(it.item_id && tree.owner.get(it.item_id) === it.id ? tree.children.get(it.item_id) ?? [] : []).map((c) => renderItem(c, level + 1))}
      </Fragment>
    );
  };
  /** Ligne de total du comparatif : intitulé (et sa TVA), montant livraison, montant emporté, écart. */
  const cmpLine = (label: string, delivered: number | null | undefined, away: number | null | undefined, opts: { strong?: boolean; awayText?: string; noGap?: boolean; note?: string } = {}) => (
    <div className={cn(GRID, "py-1 text-sm", opts.strong && "font-semibold")}>
      <span className={cn(!opts.strong && "text-muted-foreground")}>
        {label}
        {opts.note && <span className="ml-2 whitespace-nowrap text-[11px] font-normal text-muted-foreground/80">{opts.note}</span>}
      </span>
      <span className="whitespace-nowrap text-right tabular-nums">{delivered == null ? waitOrder : eur(delivered)}</span>
      <span className={cn("whitespace-nowrap text-right tabular-nums", opts.awayText != null && "font-normal text-muted-foreground")}>{opts.awayText ?? (away == null ? waitOrder : eur(away))}</span>
      {opts.noGap ? <span className="hidden sm:block" /> : gapCell(delivered, opts.awayText != null ? 0 : away)}
    </div>
  );

  return (
    <Sheet open={!!pageOrder} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-2xl">
        {pageOrder && (
          <>
            <SheetHeader className="text-left">
              <SheetTitle>Commande {pageOrder.short_id ?? ""}</SheetTitle>
              <SheetDescription>
                {restaurantName} · {format(new Date(pageOrder.order_datetime), "EEEE d MMMM yyyy 'à' HH:mm", { locale: fr })} · livraison
              </SheetDescription>
            </SheetHeader>

            <div className="sticky -top-6 z-10 -mx-6 mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-b bg-background px-6 py-2">
              <Tabs value={tax} onValueChange={(v) => setTax(v as TaxMode)}>
                <TabsList className="h-8">
                  <TabsTrigger value="ht" className="px-3 py-1 text-xs" title="Ce qui reste réellement au restaurant, TVA retirée">Hors taxe</TabsTrigger>
                  <TabsTrigger value="ttc" className="px-3 py-1 text-xs" title="Montants TVA comprise, comme sur le ticket du client">TTC</TabsTrigger>
                </TabsList>
              </Tabs>
              <span className="text-xs text-muted-foreground">
                {ht ? "TVA retirée de chaque ligne" : "TVA comprise, comme sur le ticket du client"} : articles {pct(settings?.vatItems)}, frais de livraison et de service {pct(settings?.vatFees)}, course Uber Direct {pct(settings?.vatUber)}.
              </span>
            </div>

            <div className="mt-4 space-y-6">
              <section>
                <h3 className="text-sm font-semibold">La commande, en livraison et à emporter</h3>
                <p className="mb-2 text-xs text-muted-foreground">
                  La colonne « Emporté » donne le prix du même article quand le client vient le chercher. Montants {ht ? "hors taxe" : "TTC"}.
                </p>
                {headLoading || itemsLoading ? (
                  <Skeleton className="h-32 w-full" />
                ) : tree.roots.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Le détail des articles n'est pas disponible pour cette commande.</p>
                ) : (
                  <div className="rounded-md border px-3 py-1">
                    <div className={cn(GRID, "border-b py-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground")}>
                      <span>Article</span>
                      <span className="text-right">Livraison</span>
                      <span className="text-right">Emporté</span>
                      <span className="hidden text-right sm:block">Écart</span>
                    </div>
                    <div className="divide-y">
                      {tree.roots.map((it) => (
                        <div key={it.id} className="py-1.5">{renderItem(it, 0)}</div>
                      ))}
                    </div>
                  </div>
                )}
                {takeawayError && <p className="mt-2 text-xs text-destructive">Les prix à emporter n'ont pas pu être chargés : {takeawayError.message}</p>}
                {otherError && !order && <p className="mt-2 text-xs text-destructive">Les totaux de cette vue n'ont pas pu être chargés : {otherError.message}</p>}
                <div className="mt-3 px-3">
                  {cmpLine("Articles", order?.items_delivery, order?.items_takeaway, { note: vatNote(settings?.vatItems) })}
                  {cmpLine("Frais de livraison", order?.delivery_fee, 0, { awayText: "aucun", note: vatNote(settings?.vatFees) })}
                  {cmpLine("Frais de service", order?.service_fee, takeawayService, { note: vatNote(settings?.vatFees) })}
                  <div className="mt-1 border-t pt-1">
                    {cmpLine(discount > 0 ? `Total hors offre (${ht ? "hors taxe" : "TTC"})` : ht ? "Total hors taxe" : "Total payé par le client (TTC)", order?.total_amount, takeawayTotal, { strong: discount === 0 })}
                    {discount > 0 && (
                      <>
                        {cmpLine(`Offre${pageOrder.offer_label ? ` « ${pageOrder.offer_label} »` : ""}`, -discount, null, { awayText: "", noGap: true })}
                        {cmpLine(ht ? "Total après offre (hors taxe)" : "Total payé par le client (TTC)", order?.paid_amount, null, { strong: true, awayText: "", noGap: true })}
                      </>
                    )}
                  </div>
                  <p className="pt-1 text-xs text-muted-foreground">
                    L'écart sur les articles est le markup. Passez la souris sur un prix emporté pour voir d'où il vient.
                    {ht && " Hors taxe, chaque ligne est arrondie au centime : la somme des lignes peut différer d'un centime du total."}
                    {unknownTakeaway && " Un article sans prix emporté connu est compté au même prix des deux côtés (markup 0 €)."}
                    {discount > 0 && " La comparaison se fait hors offre : la remise est suivie à part."}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold">Ce qui reste au restaurant <span className="font-normal text-muted-foreground">· {ht ? "hors taxe" : "TTC"}</span></h3>
                {!order ? (
                  otherError ? (
                    <p className="text-sm text-destructive">Cette vue n'a pas pu être chargée : {otherError.message}</p>
                  ) : otherLoading ? (
                    <Skeleton className="h-40 w-full" />
                  ) : (
                    <p className="text-sm text-muted-foreground">Cette commande n'a pas été retrouvée dans cette vue.</p>
                  )
                ) : (
                <>
                {(() => {
                  const net = netFigures(order.gain_real, order.service_fee, order.chataigne_fee, order.stripe_fee, order.takeaway_gap);
                  const r2 = (v: number | null) => (v == null ? null : Math.round(v * 100) / 100);
                  const km = order.distance_km != null ? ` (${order.distance_km.toFixed(1).replace(".", ",")} km)` : "";
                  // Sans réglage de frais pour l'enseigne : on s'arrête à ce qui reste une fois la course payée.
                  if (order.chataigne_fee == null || order.stripe_fee == null) {
                    return (
                      <div className="rounded-md border px-3 py-2">
                        <Line label="Markup (prix livraison − prix emporté)" value={eur(order.markup, true)} />
                        <Line label="Frais de livraison payés par le client" value={eur(order.delivery_fee, true)} />
                        <Line label={`Course facturée par Uber Direct${km}`} value={order.real_cost == null ? "inconnue" : eur(-order.real_cost)} />
                        <div className="mt-1 border-t pt-1">
                          <Line label="Reste après la course" value={eur(order.gain_real, true)} strong className={tone(order.gain_real)} />
                        </div>
                      </div>
                    );
                  }
                  const awayPay = order.stripe_extra == null ? null : r2(order.stripe_fee - order.stripe_extra);
                  const COLS = "grid grid-cols-[minmax(0,1fr)_5.5rem_5.5rem] items-baseline gap-x-3";
                  const row = (label: string, delivered: number | null, away: number | null | "none", opts: { strong?: boolean; tip?: string } = {}) => (
                    <div className={cn(COLS, "py-1 text-sm", opts.strong && "font-semibold")} title={opts.tip}>
                      <span className={cn(!opts.strong && "text-muted-foreground")}>{label}</span>
                      <span className={cn("whitespace-nowrap text-right tabular-nums", opts.strong && tone(delivered))}>{delivered == null ? "inconnu" : eur(delivered, true)}</span>
                      <span className={cn("whitespace-nowrap text-right tabular-nums", away === "none" && "text-muted-foreground", opts.strong && away !== "none" && tone(away))}>
                        {away === "none" ? "aucun" : away == null ? "—" : eur(away, true)}
                      </span>
                    </div>
                  );
                  const neg = (v: number | null) => (v == null ? null : -v);
                  return (
                    <div className="rounded-md border px-3 py-2">
                      <div className={cn(COLS, "border-b pb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground")}>
                        <span />
                        <span className="text-right">Livraison</span>
                        <span className="text-right">Emporté</span>
                      </div>
                      <div className="pt-2 text-xs font-medium text-muted-foreground">Le client paie en plus des produits</div>
                      {row("Markup (prix livraison − prix emporté)", order.markup, "none")}
                      {row("Frais de livraison", order.delivery_fee, "none")}
                      {row("Frais de service", order.service_fee, takeawayService)}
                      <div className="mt-1 border-t pt-2 text-xs font-medium text-muted-foreground">Le restaurant paie</div>
                      {row(`Course Uber Direct${km}`, neg(order.real_cost), "none")}
                      {row("Frais Châtaigne", neg(order.chataigne_fee), neg(order.chataigne_fee), { tip: chataigneTip(settings, tax) })}
                      {row("Frais de paiement", neg(order.stripe_fee), neg(awayPay), { tip: paymentTip(settings) })}
                      <div className="mt-1 border-t pt-1">
                        {row("Reste pour le restaurant", r2(net.reste), r2(net.resteEmp), { strong: true })}
                      </div>
                      <p className="pt-1 text-xs text-muted-foreground">
                        Objectif : 0 €. Un reste négatif est payé par le restaurant.
                        {order.takeaway_gap != null && (
                          <>
                            {" "}Sur cette commande, la livraison laisse{" "}
                            <span className={cn("font-semibold tabular-nums", tone(order.takeaway_gap))}>{eur(Math.abs(order.takeaway_gap))}</span>{" "}
                            de {order.takeaway_gap >= 0 ? "plus" : "moins"} que la même commande à emporter.
                          </>
                        )}
                        {" "}Passez la souris sur les frais Châtaigne ou de paiement pour voir comment ils sont comptés.
                      </p>
                    </div>
                  );
                })()}
                {order.discount > 0 && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Calcul fait comme si l'offre n'existait pas : les articles sont pris à leur prix catalogue. La remise de {eur(order.discount)}{tax === "ht" ? " hors taxe" : ""} est un coût
                    d'acquisition, suivi à part dans la vue par offre.
                  </p>
                )}
                {order.real_cost == null && (
                  <p className="mt-2 text-xs text-muted-foreground">La course Uber Direct de cette commande n'a pas été retrouvée : le reste en livraison n'est pas calculé.</p>
                )}
                {order.items_without_ref > 0 && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Markup partiel : le prix emporté est inconnu pour {int(order.items_without_ref)} article{order.items_without_ref > 1 ? "s" : ""}, compté{order.items_without_ref > 1 ? "s" : ""} pour 0 €.
                  </p>
                )}
                </>
                )}
              </section>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ---------------- Colonnes « de bout en bout », communes aux restaurants et aux commandes ---------------- */

type FigKey = keyof GainFigures;
interface FigCol { key: FigKey; label: string; tip: string; vat: VatKind; sign?: boolean; strong?: boolean; est?: boolean; km?: boolean; neg?: boolean; show?: "fees" | "nofees" }

const FIG_COLS: FigCol[] = [
  { key: "art", vat: "items", label: "Articles livrés", tip: "Ce que le client a payé pour ses articles et suppléments, au prix de la livraison (hors frais de livraison et de service)." },
  { key: "emp", vat: "items", label: "Au prix emporté", tip: "Les mêmes articles au prix que le client aurait payé s'il était venu chercher sa commande." },
  { key: "mk", vat: "items", label: "Markup", tip: "Ce que le restaurant encaisse en plus sur les articles parce que la commande est livrée : articles livrés − mêmes articles au prix emporté.", sign: true },
  { key: "liv", vat: "fees", label: "Frais livr.", tip: "Frais de livraison payés par le client." },
  { key: "svc", vat: "fees", label: "Frais service", tip: "Frais de service payés par le client sur la commande livrée." },
  { key: "ud", vat: "uber", label: "Uber Direct", tip: "Ce qu'Uber Direct facture au restaurant pour la course. Montant lu chez Uber Direct, jamais saisi à la main.", neg: true },
  { key: "chat", vat: "none", label: "Châtaigne", tip: "", neg: true, show: "fees" },
  { key: "pay", vat: "none", label: "Paiement", tip: "", neg: true, show: "fees" },
  { key: "km", vat: "none", label: "Distance", tip: "Distance de la course (moyenne pour un restaurant).", km: true },
  { key: "gain", vat: "mix", label: "Reste après la course", tip: "Markup + frais de livraison payés par le client − course Uber Direct. Les frais Châtaigne et de paiement ne sont pas réglés pour cette enseigne : ils ne sont pas déduits.", sign: true, strong: true, show: "nofees" },
  { key: "reste", vat: "mix", label: "Reste livraison", tip: "Ce qui reste au restaurant sur la commande livrée : ce que le client paie en plus des produits (markup + frais de livraison + frais de service) − ce que le restaurant paie (Uber Direct + Châtaigne + paiement). Objectif : 0 €. Négatif : le restaurant paie la différence de sa poche.", sign: true, strong: true, show: "fees" },
  { key: "resteEmp", vat: "mix", label: "Reste emporté", tip: "Le même calcul pour la même commande à emporter : frais de service emporté − Châtaigne − paiement (il n'y a ni markup, ni frais de livraison, ni course).", sign: true, show: "fees" },
  { key: "ecart", vat: "mix", label: "Livraison − emporté", tip: "Reste livraison − reste emporté. Positif : la commande livrée laisse plus au restaurant que la même à emporter.", sign: true, show: "fees" },
];

const fmtFig = (c: FigCol, v: number | null) => (c.km ? (v == null ? "—" : `${v.toFixed(1).replace(".", ",")} km`) : eur(c.neg && v != null ? -v : v, c.sign));

function FigCell({ col, value, bold }: { col: FigCol; value: number | null; bold?: boolean }) {
  return (
    <TableCell
      className={cn(
        "whitespace-nowrap text-right tabular-nums",
        (col.strong || bold) && "font-semibold",
        col.sign && tone(value),
        (col.est || col.km) && "text-muted-foreground",
      )}
    >
      {fmtFig(col, value)}
    </TableCell>
  );
}

function HeadTip({ col, children, className }: { col: { label: string; tip: string; strong?: boolean }; children?: React.ReactNode; className?: string }) {
  return (
    <TableHead className={cn("whitespace-nowrap text-right text-xs", col.strong && "font-bold text-foreground", className)}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex cursor-help items-center gap-1 underline decoration-dotted decoration-muted-foreground/50 underline-offset-4">
            {children ?? col.label}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs text-left text-xs font-normal normal-case">{col.tip}</TooltipContent>
      </Tooltip>
    </TableHead>
  );
}

const orderFigures = (o: OrderRow): GainFigures => {
  const net = netFigures(o.gain_real, o.service_fee, o.chataigne_fee, o.stripe_fee, o.takeaway_gap);
  const r2 = (v: number | null) => (v == null ? null : Math.round(v * 100) / 100);
  return {
    art: o.items_delivery, emp: o.items_takeaway, mk: o.markup, liv: o.delivery_fee, svc: o.service_fee, tot: o.total_amount,
    ud: o.real_cost, km: o.distance_km, gain: o.gain_real, svcx: o.service_extra, stripex: o.stripe_extra, ecart: o.takeaway_gap,
    chat: o.chataigne_fee, pay: o.stripe_fee, reste: r2(net.reste), resteEmp: r2(net.resteEmp),
  };
};

/** Détail commande par commande d'un restaurant (période et périmètre sélectionnés). */
function OrdersDetail({ restaurantId, restaurantName, start, end, cols, scope, tax, settings }: { restaurantId: string; restaurantName: string; start: string; end: string; cols: FigCol[]; scope: GainScope; tax: TaxMode; settings: GainSettings | undefined }) {
  const [selected, setSelected] = useState<OrderRow | null>(null);
  const { data, isLoading, error } = useQuery<OrderRow[], Error>({
    queryKey: ["chataigne-delivery-gain-orders", restaurantId, start, end, scope, tax],
    queryFn: () => fetchOrderRows(restaurantId, start, end, scope, tax),
  });

  if (isLoading) return <Skeleton className="h-24 w-full" />;
  if (error) return <p className="text-sm text-destructive">Le détail n'a pas pu être chargé : {error.message}</p>;
  if (!data || data.length === 0) return <p className="text-sm text-muted-foreground">Aucune commande.</p>;

  const figs = data.map((o) => ({ o, f: orderFigures(o) }));
  // Comme la ligne du restaurant : total et moyenne sur les commandes dont la course Uber Direct est connue.
  const priced = figs.filter((x) => x.f.ud != null);
  const without = figs.length - priced.length;
  const total = (k: FigKey) => (priced.length > 0 && priced.every((x) => x.f[k] != null) ? priced.reduce((sum, x) => sum + (x.f[k] as number), 0) : null);

  return (
    <div className="overflow-x-auto rounded-md border bg-background">
      <OrderSheet order={selected} restaurantId={restaurantId} restaurantName={restaurantName} onClose={() => setSelected(null)} tax={tax} scope={scope} start={start} end={end} settings={settings} />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="whitespace-nowrap text-xs">Date</TableHead>
            <TableHead className="whitespace-nowrap text-xs">Commande</TableHead>
            {cols.map((c) => <HeadTip key={c.key} col={c} />)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {figs.map(({ o, f }) => (
            <TableRow
              key={o.order_id}
              className={cn("cursor-pointer", selected?.order_id === o.order_id && "bg-muted")}
              onClick={() => setSelected(o)}
              title="Voir la commande du client"
            >
              <TableCell className="whitespace-nowrap text-sm">{format(new Date(o.order_datetime), "EEE d MMM, HH:mm", { locale: fr })}</TableCell>
              <TableCell className="whitespace-nowrap font-mono text-xs">
                {o.short_id ?? "—"}
                <OfferBadge kind={o.offer_kind} label={o.offer_label} />
                {o.items_without_ref > 0 && (
                  <span className="ml-2 font-sans text-[11px] text-muted-foreground" title="Prix emporté inconnu pour une partie des articles : leur markup compte pour 0 €.">
                    markup partiel
                  </span>
                )}
              </TableCell>
              {cols.map((c) => <FigCell key={c.key} col={c} value={f[c.key]} />)}
            </TableRow>
          ))}
          {([["Total", 1], ["Moyenne par commande", Math.max(priced.length, 1)]] as const).map(([label, divisor]) => (
            <TableRow key={label} className="bg-muted/60 hover:bg-muted/60">
              <TableCell className="whitespace-nowrap text-sm font-semibold" colSpan={2}>
                {label}
                {divisor === 1 && (
                  <span className="ml-2 font-normal text-muted-foreground">
                    {int(priced.length)} commande{priced.length > 1 ? "s" : ""}
                    {without > 0 && ` (+ ${int(without)} sans course Uber, hors total)`}
                  </span>
                )}
              </TableCell>
              {cols.map((c) => {
                const t = total(c.key);
                const v = c.km ? (divisor === 1 ? null : t == null ? null : t / divisor) : t == null ? null : t / divisor;
                return c.km && divisor === 1 ? <TableCell key={c.key} /> : <FigCell key={c.key} col={c} value={v} bold />;
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** Vue par offre : une ligne par famille d'offre. Chargée seulement quand on l'ouvre. */
function OffersView({ start, end, restaurantIds, scope, tax }: { start: string; end: string; restaurantIds: string[]; scope: GainScope; tax: TaxMode }) {
  const [open, setOpen] = useState(false);
  const { data, isLoading, error } = useQuery<OfferGainRow[], Error>({
    queryKey: ["chataigne-delivery-gain-by-offer", start, end, restaurantIds, scope, tax],
    queryFn: async () => {
      const { data, error } = await rpc("get_chataigne_delivery_gain_by_offer", { p_start: start, p_end: end, p_restaurant_ids: restaurantIds, p_tax: tax });
      if (error) throw error;
      return parseOfferGainRows(data, scope);
    },
    enabled: open,
  });
  const totalDiscounts = (data ?? []).reduce((sum, r) => sum + r.discounts, 0);
  const th = "whitespace-nowrap text-right text-xs";
  const td = "whitespace-nowrap text-right tabular-nums";

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="group flex items-center gap-2 text-lg font-semibold hover:text-foreground">
        <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
        Par offre
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-3 space-y-2">
          {isLoading ? (
            <Skeleton className="h-32 w-full" />
          ) : error ? (
            <p className="text-sm text-destructive">La vue par offre n'a pas pu être chargée : {error.message}</p>
          ) : (
            <>
              <Card>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="whitespace-nowrap text-xs">Offre</TableHead>
                        <TableHead className={th}>Commandes</TableHead>
                        <TableHead className={th}>Articles / cmd</TableHead>
                        <TableHead className={th}>Markup / cmd</TableHead>
                        <TableHead className={th}>Frais livr. / cmd</TableHead>
                        <TableHead className={th}>Uber Direct / cmd</TableHead>
                        <TableHead className={cn(th, "font-bold text-foreground")}>Reste livraison / cmd</TableHead>
                        <TableHead className={th}>Livraison − emporté / cmd</TableHead>
                        <TableHead className={th}>Remise / cmd</TableHead>
                        <TableHead className={th}>Remises accordées</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(data ?? []).map((r) => (
                        <TableRow key={r.kind} className={cn(!r.inGain && "text-muted-foreground")}>
                          <TableCell className="text-sm">
                            <div className="font-medium">
                              {OFFER_KIND_LABEL[r.kind]}
                              {!r.inGain && <span className="ml-2 text-[11px] font-normal">hors du gain affiché</span>}
                            </div>
                            {r.labels && <div className="max-w-xs truncate text-[11px] text-muted-foreground" title={r.labels}>{r.labels}</div>}
                          </TableCell>
                          <TableCell className={td}>
                            {int(r.pricedOrders)}
                            {r.orders > r.pricedOrders && (
                              <span className="ml-1 text-[11px] text-muted-foreground" title={`${r.orders - r.pricedOrders} commande(s) sans course Uber Direct retrouvée, hors moyennes`}>
                                +{int(r.orders - r.pricedOrders)}
                              </span>
                            )}
                          </TableCell>
                          <TableCell className={td}>{eur(r.itemsPerOrder)}</TableCell>
                          <TableCell className={td}>{eur(r.markupPerOrder)}</TableCell>
                          <TableCell className={td}>{eur(r.feesPerOrder)}</TableCell>
                          <TableCell className={td}>{eur(r.uberPerOrder)}</TableCell>
                          <TableCell className={cn(td, "font-semibold", tone(r.netPerOrder ?? r.gainPerOrder))} title={r.netPerOrder == null ? "Frais Châtaigne et de paiement non réglés : reste après la course seulement." : undefined}>{eur(r.netPerOrder ?? r.gainPerOrder, true)}</TableCell>
                          <TableCell className={cn(td, tone(r.gapPerOrder))}>{eur(r.gapPerOrder, true)}</TableCell>
                          <TableCell className={td}>{r.discounts > 0 ? eur(r.discountPerOrder) : "—"}</TableCell>
                          <TableCell className={td}>{r.discounts > 0 ? eur(r.discounts) : "—"}</TableCell>
                        </TableRow>
                      ))}
                      {(data ?? []).length === 0 && (
                        <TableRow><TableCell colSpan={10} className="py-6 text-center text-sm text-muted-foreground">Aucune commande livrée.</TableCell></TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </Card>
              <p className="max-w-3xl text-xs text-muted-foreground">
                Montants {tax === "ht" ? "hors taxe" : "TTC"}. Le reste est calculé comme si l'offre n'existait pas (articles au prix catalogue). Les remises accordées
                {totalDiscounts > 0 && <> — <span className="font-medium text-foreground">{eur(totalDiscounts)}</span> sur la période —</>} sont le coût des offres :
                elles ne sont pas déduites du reste. « Article offert » reste hors du calcul, car l'article gratuit y serait compté comme payé.
              </p>
            </>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

type SortKey = "name" | "orders" | FigKey;

export default function ChataigneDeliveryGain() {
  const { selectedRestaurants, selectedChainId, selectedYear, selectedMonth, periodMode, dateRange } = useAnalyticsContext();
  const { startDate, endDate } = useDataGranularity({ periodMode, selectedYear, selectedMonth, dateRange });
  const start = format(startDate, "yyyy-MM-dd");
  const end = format(endDate, "yyyy-MM-dd");

  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("reste");
  const [sortAsc, setSortAsc] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mode, setMode] = useState<"total" | "order">("total");
  // Par défaut : toutes les commandes, offre neutralisée (le test du modèle sur tout le volume).
  const [scope, setScope] = useState<GainScope>("all");
  // Par défaut hors taxe : c'est ce qui reste réellement au restaurant.
  const [tax, setTax] = useState<TaxMode>("ht");

  const { data: settings } = useQuery<GainSettings>({
    queryKey: ["chataigne-delivery-gain-settings", selectedChainId],
    queryFn: async () => {
      const { data, error } = await rpc("get_chataigne_delivery_gain_settings", { p_chain_id: selectedChainId });
      if (error) throw error;
      const r = (data ?? [])[0] ?? {};
      return {
        vatItems: num(r.vat_items), vatFees: num(r.vat_customer_fees), vatUber: num(r.vat_uber_direct),
        vatNote: r.vat_note == null ? null : String(r.vat_note), stripePct: num(r.stripe_pct), stripeFixed: num(r.stripe_fixed_eur),
        chataigneFee: num(r.chataigne_fee_eur),
        chataigneTiers: Array.isArray(r.chataigne_fee_tiers)
          ? (r.chataigne_fee_tiers as { up_to?: unknown; fee?: unknown }[]).map((t) => ({ upTo: t.up_to == null ? null : Number(t.up_to), fee: Number(t.fee) || 0 }))
          : null,
        chataigneBasis: r.chataigne_fee_basis == null ? null : String(r.chataigne_fee_basis),
        graceUntil: r.grace_until == null ? null : String(r.grace_until),
        graceMaxFee: num(r.grace_max_fee),
        vatChataigne: num(r.vat_chataigne),
      };
    },
    enabled: !!selectedChainId,
  });
  const vs = (kind: VatKind) => vatSuffix(kind, tax, settings);

  const { data: restaurants } = useQuery({
    queryKey: ["chataigne-gain-restaurants", selectedChainId],
    queryFn: async () => {
      const { data, error } = await supabase.from("restaurants").select("id, name").eq("chain_id", selectedChainId as string).order("name");
      if (error) throw error;
      return data;
    },
    enabled: !!selectedChainId,
  });

  // Une enseigne à la fois : on n'additionne jamais deux réseaux.
  const restaurantIds = useMemo<string[] | undefined>(() => {
    if (!restaurants) return undefined;
    const all = restaurants.map((r) => r.id);
    return resolveBrandScopedRestaurantIds({ selectedRestaurantIds: selectedRestaurants, selectedChainId, chainRestaurantIds: all }) ?? all;
  }, [restaurants, selectedRestaurants, selectedChainId]);

  const { data, isLoading, error } = useQuery<DeliveryGainRow[], Error>({
    queryKey: ["chataigne-delivery-gain", start, end, restaurantIds, scope, tax],
    queryFn: async () => {
      const { data, error } = await rpc("get_chataigne_delivery_gain", {
        p_start: start,
        p_end: end,
        p_restaurant_ids: restaurantIds,
        p_scope: scope,
        p_tax: tax,
      });
      if (error) throw error;
      return parseDeliveryGainRows(data);
    },
    enabled: !!restaurantIds && restaurantIds.length > 0,
  });

  const totals = useMemo(() => deliveryGainTotals(data ?? []), [data]);
  const hasUber = totals.pricedOrders > 0;
  const hasFees = totals.netDelivery != null;
  // Sans réglage de frais (ou sans Uber Direct relié), les colonnes correspondantes ne sont pas affichées.
  const cols = useMemo(
    () =>
      FIG_COLS.filter((c) => (c.show == null || (c.show === "fees") === hasFees) && (hasUber || ["mk", "liv"].includes(c.key))).map((c) => ({
        ...c,
        tip: (c.key === "chat" ? chataigneTip(settings, tax) : c.key === "pay" ? paymentTip(settings) : c.tip) + vatSuffix(c.vat, tax, settings),
      })),
    [hasFees, hasUber, tax, settings],
  );
  const effectiveSort: SortKey = sortKey === "name" || sortKey === "orders" || cols.some((c) => c.key === sortKey) ? sortKey : hasFees ? "reste" : hasUber ? "gain" : "mk";

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = (data ?? [])
      .filter((r) => r.orders > 0 && (!q || r.restaurant_name.toLowerCase().includes(q)))
      .map((r) => ({ r, f: restaurantFigures(r, mode === "order") }));
    const val = (x: (typeof list)[number]): number | string | null =>
      effectiveSort === "name" ? x.r.restaurant_name.toLowerCase() : effectiveSort === "orders" ? x.r.orders : x.f[effectiveSort];
    return [...list].sort((a, b) => {
      const va = val(a);
      const vb = val(b);
      if (va == null && vb == null) return 0;
      if (va == null) return 1; // les valeurs inconnues toujours en bas
      if (vb == null) return -1;
      const c = typeof va === "string" ? va.localeCompare(String(vb), "fr") : (va as number) - (vb as number);
      return sortAsc ? c : -c;
    });
  }, [data, search, effectiveSort, sortAsc, mode]);

  const onSort = (k: SortKey) => {
    if (k === effectiveSort) setSortAsc((v) => !v);
    else {
      setSortKey(k);
      setSortAsc(k === "name");
    }
  };
  const arrow = (k: SortKey) => effectiveSort === k && (sortAsc ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />);

  const periodLabel = `du ${format(startDate, "d MMMM", { locale: fr })} au ${format(endDate, "d MMMM yyyy", { locale: fr })}`;

  const exportExcel = () => {
    const sheet = XLSX.utils.json_to_sheet(
      rows.map(({ r }) => {
        const f = restaurantFigures(r);
        return {
          Restaurant: r.restaurant_name,
          [scope === "all" ? "Commandes livrées (offre neutralisée)" : "Commandes livrées sans offre"]: r.orders,
          "dont avec course Uber Direct (base des montants)": r.real_orders,
          [scope === "all" ? "Commandes « article offert » (non comptées)" : "Commandes avec offre (non comptées)"]: r.orders_with_offer,
          [`Articles payés en livraison (€ ${tax === "ht" ? "HT" : "TTC"})`]: f.art,
          [`Mêmes articles au prix emporté (€ ${tax === "ht" ? "HT" : "TTC"})`]: f.emp,
          "Markup (€)": f.mk,
          "Frais de livraison payés par le client (€)": f.liv,
          "Frais de service payés par le client (€)": f.svc,
          "Course facturée par Uber Direct (€)": f.ud,
          "Frais Châtaigne (€)": f.chat,
          "Frais de paiement (€)": f.pay,
          "Distance moyenne (km)": f.km,
          "Reste après la course : markup + frais de livraison − Uber Direct (€)": f.gain,
          "Reste pour le restaurant en livraison (€)": f.reste,
          "Reste pour le restaurant, mêmes commandes à emporter (€)": f.resteEmp,
          "Livraison − emporté (€)": f.ecart,
          "Articles sans prix emporté connu": r.qty_no_ref,
        };
      }),
    );
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet, "Reste livraison");
    XLSX.writeFile(wb, `reste-livraison-whatsapp_${tax}_${scope === "all" ? "toutes-commandes" : "sans-offre"}_${start}_${end}.xlsx`);
  };

  const colCount = cols.length + 2;

  return (
    <AppLayout>
      <ChannelNavShell>
        <TooltipProvider delayDuration={100}>
        <div className="space-y-6 p-4 md:p-6">
          <AnalyticsHeader />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Ce que la livraison rapporte au restaurant</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Commande WhatsApp livrée par Uber Direct, {periodLabel}.{" "}
                {scope === "all"
                  ? "Toutes les commandes livrées, comptées comme si l'offre client n'existait pas (bienvenue, parrainage, promo)"
                  : "Seulement les commandes livrées sans aucune offre client (ni bienvenue, ni parrainage, ni promo)"}
                {data ? <> : <span className="font-medium text-foreground">{int(totals.orders)} commandes</span>. Montants {tax === "ht" ? "hors taxe" : "TTC"}.</> : "."}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
              <Tabs value={tax} onValueChange={(v) => setTax(v as TaxMode)}>
                <TabsList>
                  <TabsTrigger value="ht" title="Ce qui reste réellement au restaurant : la TVA encaissée sur les ventes est retirée, la TVA payée à Uber Direct aussi (le restaurant la récupère).">Hors taxe</TabsTrigger>
                  <TabsTrigger value="ttc" title="Les montants tels que le client les paie et tels qu'Uber Direct les facture, TVA comprise.">TTC</TabsTrigger>
                </TabsList>
              </Tabs>
              <Tabs value={scope} onValueChange={(v) => { setScope(v as GainScope); setOpenId(null); }}>
                <TabsList>
                  <TabsTrigger value="all" title="Toutes les commandes livrées, comptées comme si l'offre client n'existait pas. La remise est un coût d'acquisition, visible dans « Par offre ».">Toutes les commandes</TabsTrigger>
                  <TabsTrigger value="no_offer" title="Seulement les commandes livrées sans aucune offre client. Moins de commandes, et un panier plus petit.">Sans offre uniquement</TabsTrigger>
                </TabsList>
              </Tabs>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={exportExcel} disabled={rows.length === 0}>
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Excel
            </Button>
          </div>

          {!selectedChainId ? (
            <Card><CardContent className="p-6 text-sm text-muted-foreground">Choisissez une enseigne en haut à gauche : chaque réseau est analysé séparément.</CardContent></Card>
          ) : error ? (
            <Card><CardContent className="p-6 text-sm text-destructive">Le calcul n'a pas abouti : {error.message}</CardContent></Card>
          ) : isLoading || !data ? (
            <div className="space-y-4">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : totals.orders === 0 ? (
            <Card>
              <CardContent className="p-6 text-sm text-muted-foreground">
                {scope === "all" ? "Aucune commande livrée sur cette période" : "Aucune commande livrée sans offre client sur cette période"}
                {totals.ordersWithOffer > 0 && <> ({int(totals.ordersWithOffer)} commandes livrées {scope === "all" ? "avec un article offert" : "avec une offre"}, non comptées ici)</>}.
              </CardContent>
            </Card>
          ) : (
            <>
              {/* ---------------- Ce qui reste au restaurant : en livraison, puis la même commande à emporter ---------------- */}
              {hasFees ? (
                <section className="grid gap-3 lg:grid-cols-2">
                  <Question
                    title="Commande livrée : que reste-t-il au restaurant ?"
                    value={totals.netDeliveryPerOrder}
                    verdict={(totals.netDeliveryPerOrder ?? 0) >= 0 ? "tout est couvert, il reste ce montant" : "il manque ce montant, payé par le restaurant"}
                    tip={"Reste pour le restaurant = ce que le client paie en plus des produits (markup + frais de livraison + frais de service) − ce que le restaurant paie (course Uber Direct + frais Châtaigne + frais de paiement). Objectif : 0 €." + vs("mix")}
                    period={
                      <>
                        Sur la période : <span className={cn("font-semibold tabular-nums", tone(totals.netDelivery))}>{eur(totals.netDelivery, true)}</span> sur {int(totals.pricedOrders)} commandes · objectif : 0 €
                        {totals.ordersWithoutUber > 0 && <> · {int(totals.ordersWithoutUber)} sans course Uber Direct retrouvée, non comptée{totals.ordersWithoutUber > 1 ? "s" : ""}</>}
                      </>
                    }
                  >
                    <CalcLine label="Le client paie en plus des produits" total={eur(totals.clientExtraPerOrder)}>
                      <Term value={eur(totals.markupPerOrder)} label="markup" tip={"Ce que le restaurant encaisse en plus sur les articles parce que la commande est livrée : le prix livraison est plus élevé que le prix emporté." + vs("items")} />
                      <span>+</span>
                      <Term value={eur(totals.feesPerOrder)} label="frais de livraison" tip={"Frais de livraison payés par le client, en moyenne par commande." + vs("fees")} />
                      <span>+</span>
                      <Term value={eur(totals.serviceFeesPerOrder)} label="frais de service" tip={"Frais de service payés par le client sur la commande livrée, lus dans les commandes." + vs("fees")} />
                    </CalcLine>
                    <CalcLine label="Le restaurant paie" total={eur(totals.restaurantCostPerOrder)}>
                      <Term value={eur(totals.uberPerOrder)} label="course Uber Direct" tip={"Ce qu'Uber Direct facture au restaurant pour la course, en moyenne. Montant lu chez Uber Direct, jamais saisi à la main." + vs("uber")} />
                      <span>+</span>
                      <Term value={eur(totals.chataignePerOrder)} label="Châtaigne" tip={chataigneTip(settings, tax)} />
                      <span>+</span>
                      <Term value={eur(totals.paymentPerOrder)} label="paiement" tip={paymentTip(settings)} />
                    </CalcLine>
                  </Question>
                  <Question
                    title="La même commande à emporter"
                    value={totals.netTakeawayPerOrder}
                    verdict={(totals.netTakeawayPerOrder ?? 0) >= 0 ? "tout est couvert, il reste ce montant" : "il manque ce montant, payé par le restaurant"}
                    tip={"Le même calcul si le client était venu chercher sa commande : frais de service emporté − frais Châtaigne − frais de paiement. Il n'y a ni markup, ni frais de livraison, ni course." + vs("mix")}
                    period={
                      totals.takeawayGapPerOrder == null ? (
                        <>Comparaison avec la livraison non calculable.</>
                      ) : (
                        <>
                          Livraison comparée à l'emporté :{" "}
                          <span className={cn("font-semibold tabular-nums", tone(totals.takeawayGapPerOrder))}>{eur(totals.takeawayGapPerOrder, true)}</span> par commande
                          {" · "}une commande livrée laisse {totals.takeawayGapPerOrder >= 0 ? "plus" : "moins"} au restaurant que la même à emporter
                        </>
                      )
                    }
                  >
                    <CalcLine label="Le client paie en plus des produits" total={eur(totals.takeawayServicePerOrder)}>
                      <Term value={eur(totals.takeawayServicePerOrder)} label="frais de service" tip={"Frais de service d'une commande à emporter, lus dans les commandes à emporter de l'enseigne." + vs("fees")} />
                    </CalcLine>
                    <CalcLine label="Le restaurant paie" total={eur((totals.chataignePerOrder ?? 0) + (totals.takeawayPaymentPerOrder ?? 0))}>
                      <Term value={eur(totals.chataignePerOrder)} label="Châtaigne" tip={chataigneTip(settings, tax)} />
                      <span>+</span>
                      <Term value={eur(totals.takeawayPaymentPerOrder)} label="paiement" tip={paymentTip(settings) + " À emporter, le total payé est plus bas : le paiement coûte un peu moins."} />
                    </CalcLine>
                  </Question>
                </section>
              ) : (
                <section className="grid gap-3">
                  <Question
                    title="Le client paie-t-il la course ?"
                    value={hasUber ? totals.gainPerOrder : null}
                    verdict={
                      !hasUber
                        ? "non calculable : les courses Uber Direct de cette enseigne ne sont pas encore reliées à Mijotek. Aucun prix n'est supposé."
                        : (totals.gainPerOrder ?? 0) >= 0 ? "oui, la course est couverte" : "non, il manque ce montant"
                    }
                    tip={"Markup + frais de livraison payés par le client − course Uber Direct. Les frais Châtaigne et de paiement ne sont pas réglés pour cette enseigne : ils ne sont pas déduits." + vs("mix")}
                    period={
                      hasUber ? (
                        <>
                          Sur la période : <span className={cn("font-semibold tabular-nums", tone(totals.gain))}>{eur(totals.gain, true)}</span> sur {int(totals.pricedOrders)} commandes
                          {totals.ordersWithoutUber > 0 && <> · {int(totals.ordersWithoutUber)} sans course Uber Direct retrouvée, non comptée{totals.ordersWithoutUber > 1 ? "s" : ""}</>}
                        </>
                      ) : (
                        <>{int(totals.orders)} commandes livrées sur la période</>
                      )
                    }
                  >
                    <CalcLine>
                      <Term value={eur(totals.markupPerOrder)} label="markup" tip={"Ce que le restaurant encaisse en plus sur les articles parce que la commande est livrée." + vs("items")} />
                      <span>+</span>
                      <Term value={eur(totals.feesPerOrder)} label="frais de livraison client" tip={"Frais de livraison payés par le client, en moyenne par commande." + vs("fees")} />
                      <span>−</span>
                      <Term value={eur(totals.uberPerOrder)} label="course Uber Direct" tip={"Ce qu'Uber Direct facture au restaurant pour la course, en moyenne." + vs("uber")} />
                    </CalcLine>
                  </Question>
                </section>
              )}

              {/* ---------------- Dans le temps ---------------- */}
              {hasUber && restaurantIds && <DeliveryGainTimeline start={start} end={end} restaurantIds={restaurantIds} scope={scope} tax={tax} hasFees={hasFees} />}

              {/* ---------------- Par restaurant ---------------- */}
              <section className="space-y-3">
                <h2 className="text-lg font-semibold">Par restaurant</h2>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative w-full max-w-xs">
                    <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Chercher un restaurant" className="pl-8" />
                  </div>
                  <Tabs value={mode} onValueChange={(v) => setMode(v as "total" | "order")}>
                    <TabsList>
                      <TabsTrigger value="total" title="Montants additionnés sur toutes les commandes du restaurant">Total</TabsTrigger>
                      <TabsTrigger value="order" title="Moyenne par commande, pour comparer des restaurants de tailles différentes">Par commande</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <span className="text-sm text-muted-foreground">{int(rows.length)} restaurant{rows.length > 1 ? "s" : ""}</span>
                </div>
                <Card>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="whitespace-nowrap text-xs">
                            <button type="button" onClick={() => onSort("name")} className="inline-flex items-center gap-1 font-semibold hover:text-foreground">
                              Restaurant {arrow("name")}
                            </button>
                          </TableHead>
                          <HeadTip col={{ label: "Cmd", tip: scope === "all" ? "Commandes livrées dont la course Uber Direct est connue, offre neutralisée : tous les montants de la ligne portent sur ces commandes." : "Commandes livrées sans offre client dont la course Uber Direct est connue : tous les montants de la ligne portent sur ces commandes." }}>
                            <button type="button" onClick={() => onSort("orders")} className="inline-flex items-center gap-1">Cmd {arrow("orders")}</button>
                          </HeadTip>
                          {cols.map((c) => (
                            <HeadTip key={c.key} col={c}>
                              <button type="button" onClick={() => onSort(c.key)} className="inline-flex items-center gap-1">
                                {c.label} {arrow(c.key)}
                              </button>
                            </HeadTip>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rows.map(({ r, f }) => {
                          const open = openId === r.restaurant_id || rows.length === 1;
                          const without = r.orders - r.real_orders;
                          return (
                            <Fragment key={r.restaurant_id}>
                              <TableRow
                                className="cursor-pointer"
                                onClick={() => setOpenId(openId === r.restaurant_id ? null : r.restaurant_id)}
                                aria-expanded={open}
                              >
                                <TableCell className="whitespace-nowrap font-medium">
                                  <span className="inline-flex items-center gap-1.5">
                                    {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                                    {r.restaurant_name}
                                  </span>
                                </TableCell>
                                <TableCell className="whitespace-nowrap text-right tabular-nums">
                                  {int(hasUber ? r.real_orders : r.orders)}
                                  {hasUber && without > 0 && (
                                    <span className="ml-1 text-[11px] text-muted-foreground" title={`${without} commande(s) sans course Uber Direct retrouvée, non comptée(s)`}>
                                      +{int(without)}
                                    </span>
                                  )}
                                </TableCell>
                                {cols.map((c) => <FigCell key={c.key} col={c} value={f[c.key]} />)}
                              </TableRow>
                              {open && (
                                <TableRow className="hover:bg-transparent">
                                  <TableCell colSpan={colCount} className="bg-muted/40 p-3">
                                    <div className="mb-2 text-xs font-medium text-muted-foreground">
                                      Détail des {int(r.orders)} commande{r.orders > 1 ? "s" : ""} de {r.restaurant_name} — cliquez sur une commande pour voir ce que le client a commandé
                                    </div>
                                    <OrdersDetail restaurantId={r.restaurant_id} restaurantName={r.restaurant_name} start={start} end={end} cols={cols} scope={scope} tax={tax} settings={settings} />
                                  </TableCell>
                                </TableRow>
                              )}
                            </Fragment>
                          );
                        })}
                        {rows.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={colCount} className="py-6 text-center text-sm text-muted-foreground">Aucun restaurant ne correspond.</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </Card>
                <p className="text-xs text-muted-foreground">
                  Passez la souris sur un intitulé de colonne pour voir comment il est calculé. Cliquez sur un restaurant pour voir ses commandes.
                  Avec 1 à 3 commandes, un restaurant peut varier beaucoup d'une semaine à l'autre.
                </p>
              </section>

              {/* ---------------- Par offre ---------------- */}
              {restaurantIds && <OffersView start={start} end={end} restaurantIds={restaurantIds} scope={scope} tax={tax} />}

              {/* ---------------- D'où viennent les chiffres ---------------- */}
              <Collapsible>
                <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
                  <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                  D'où viennent ces chiffres
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    <li>
                      <span className="font-medium text-foreground">Markup</span> = prix de l'article en livraison − prix du même article en emporté,
                      suppléments compris. Le prix emporté est celui réellement payé sur les commandes WhatsApp à emporter du même restaurant
                      (à défaut, des restaurants qui ont la même grille de prix).{" "}
                      {totals.refCoveragePct != null && (
                        <>
                          Prix emporté trouvé pour <span className="font-medium text-foreground">{totals.refCoveragePct.toFixed(1).replace(".", ",")} % des articles</span>
                          {totals.itemsWithoutRef > 0 && <> ; les {int(totals.itemsWithoutRef)} autres comptent pour 0 € de markup</>}.
                        </>
                      )}
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Frais de livraison et de service</span> : montants payés par le client, lus dans le détail de chaque commande WhatsApp.
                    </li>
                    <li>
                      <span className="font-medium text-foreground">Uber Direct</span> : {hasUber
                        ? <>prix de chaque course, lu chez Uber Direct chaque nuit et rattaché à la commande par son numéro. Aucun prix n'est saisi à la main.</>
                        : <>non relié pour cette enseigne.</>}
                    </li>
                    {hasFees && (
                      <>
                        <li>
                          <span className="font-medium text-foreground">Reste pour le restaurant</span> = ce que le client paie en plus des produits
                          (markup + frais de livraison + frais de service) − ce que le restaurant paie (course Uber Direct + frais Châtaigne + frais de paiement).
                          Le prix des produits eux-mêmes n'entre pas dans le calcul : il est le même en livraison et à emporter. Objectif : 0 €.
                        </li>
                        <li>
                          <span className="font-medium text-foreground">La même commande à emporter</span> : frais de service emporté − frais Châtaigne − frais de paiement.
                          Les frais de service (livraison et emporté) sont lus dans les commandes.
                        </li>
                        <li>
                          <span className="font-medium text-foreground">Frais Châtaigne</span> : {chataigneTip(settings, tax).replace(/^Frais Châtaigne(, par restaurant)? : /, "")}{" "}
                          Le mois calendaire est utilisé, alors que Châtaigne facture de date à date : l'écart est de quelques centimes par commande.
                        </li>
                        <li>
                          <span className="font-medium text-foreground">Frais de paiement</span> : {paymentTip(settings).replace(/^Frais de paiement par carte : /, "")}
                        </li>
                      </>
                    )}
                    <li>
                      <span className="font-medium text-foreground">TVA</span> : en vue hors taxe, chaque montant est ramené hors TVA avec le taux réglé pour l'enseigne.
                      Articles et markup : {pct(settings?.vatItems)}. Frais de livraison et de service payés par le client : {pct(settings?.vatFees)}.
                      Course Uber Direct : {pct(settings?.vatUber)} (le montant lu chez Uber Direct est TTC). Frais de paiement et frais Châtaigne : pas de TVA.
                      {settings?.vatNote && <> {settings.vatNote}</>}
                    </li>
                    <li>
                      {scope === "all" ? (
                        <>
                          <span className="font-medium text-foreground">Offres client</span> : une commande avec offre est comptée comme si l'offre n'existait pas
                          (articles au prix catalogue, total hors remise). La remise est un coût d'acquisition, visible dans « Par offre ».
                          {totals.ordersWithOffer > 0 && <> {int(totals.ordersWithOffer)} commandes avec un article offert ne sont pas comptées : l'article gratuit y serait compté comme payé.</>}
                        </>
                      ) : (
                        <>{int(totals.ordersWithOffer)} commandes livrées avec une offre client ne sont pas comptées dans cette vue.</>
                      )}
                    </li>
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            </>
          )}
        </div>
        </TooltipProvider>
      </ChannelNavShell>
    </AppLayout>
  );
}
