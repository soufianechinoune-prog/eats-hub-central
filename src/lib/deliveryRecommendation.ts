/**
 * Recommandations par restaurant (page gains livraison Chataigne).
 *
 * But : qu'aucun restaurant ne garde un reste négatif en livraison, en touchant le moins possible
 * à ce que voit le client. On rejoue les commandes livrées récentes du restaurant avec d'autres réglages
 * (markup, paliers de frais de livraison, frais de service, minimum de commande) et on garde les
 * réglages qui ramènent le reste au-dessus de l'objectif avec la gêne client la plus faible.
 *
 * Tous les montants des commandes sont hors taxe (vue « ht » de get_chataigne_delivery_gain_orders) ;
 * les réglages proposés au client sont exprimés TTC, comme dans Châtaigne.
 * Les offres client sont neutralisées (commande comptée sans la remise) ; les commandes « article offert » sont exclues.
 */

/** Réglage de recommandation par enseigne. Une enseigne absente d'ici n'a pas de recommandation. */
export interface RecoChainConfig {
  /** Premier jour où les conditions actuelles s'appliquent (prix Uber Direct et frais client) : la fenêtre ne remonte jamais avant. */
  conditionsStart: string;
  /** Prix TTC du premier palier de frais de livraison (le plus visible pour le client). */
  firstTierTtc: number;
  /** Texte court qui explique le point de départ de la fenêtre. */
  conditionsNote: string;
}

export const RECO_CHAINS: Record<string, RecoChainConfig> = {
  // Chicken Street : course Uber Direct à la grille du contrat depuis le 01/10/2026 ; nouveaux frais client
  // (paliers dès 2,90 €, frais de service 1,99 €) en place le 24/10/2026.
  "110e05b8-5136-45cc-a385-265360104844": {
    conditionsStart: "2026-10-24",
    firstTierTtc: 2.9,
    conditionsNote: "nouveaux frais client (paliers dès 2,90 €, frais de service 1,99 €) en place depuis le 24/10/2026",
  },
};

/** Fenêtre glissante de recommandation. */
export const RECO_WINDOW_DAYS = 30;
/** En dessous, on ne juge pas le restaurant. */
export const RECO_MIN_ORDERS = 10;
/** Perte par commande à partir de laquelle le restaurant est « à corriger » (au-dessus : « à surveiller »). */
export const RECO_LOSS_THRESHOLD = 0.2;
/** Objectif des options proposées : un petit reste positif par commande, pour ne pas retomber en perte au moindre écart. */
export const RECO_TARGET_PER_ORDER = 0.1;

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Les 30 derniers jours jusqu'à aujourd'hui, sans remonter avant le début des conditions actuelles de l'enseigne. */
export function recoWindow(today: Date, cfg: RecoChainConfig): { start: string; end: string; clipped: boolean } {
  const end = isoDate(today);
  const from = new Date(today.getTime() - (RECO_WINDOW_DAYS - 1) * 86400000);
  const start = isoDate(from);
  return start < cfg.conditionsStart ? { start: cfg.conditionsStart, end, clipped: true } : { start, end, clipped: false };
}

/* ---------------- Statut d'un restaurant (badge) ---------------- */

export type RecoStatus = "fix" | "watch" | "ok" | "few";

export const RECO_STATUS_LABEL: Record<RecoStatus, string> = {
  fix: "À corriger",
  watch: "À surveiller",
  ok: "Rien à faire",
  few: "Pas assez de commandes",
};

/**
 * À corriger : perte de plus de 0,20 € par commande. À surveiller : perte plus faible, ou reste positif mais
 * à moins de 0,20 € par commande (une partie des commandes est en perte). Moins de 10 commandes : on ne juge pas.
 */
export function recoStatus(orders: number, net: number | null): RecoStatus | null {
  if (net == null) return null;
  if (orders < RECO_MIN_ORDERS) return "few";
  const per = net / orders;
  if (per < -RECO_LOSS_THRESHOLD) return "fix";
  if (per < RECO_LOSS_THRESHOLD) return "watch";
  return "ok";
}

/* ---------------- Cause principale ---------------- */

/** Chiffres d'un restaurant (ou du réseau) sur la fenêtre, hors taxe. */
export interface RecoProfile {
  orders: number;
  /** Somme des articles au prix emporté. */
  takeaway: number;
  markup: number;
  /** Somme (course Uber Direct − frais de livraison payés par le client). */
  uberMinusFee: number;
}

export type RecoCause = "markup" | "basket" | "distance" | "model";

export const RECO_CAUSE_LABEL: Record<RecoCause, string> = {
  markup: "Markup bas",
  basket: "Petit panier",
  distance: "Courses longues",
  model: "Aucun écart marqué avec le réseau : le modèle est juste à l'équilibre",
};

/**
 * On compare le restaurant à la moyenne du réseau et on retient l'écart qui lui coûte le plus par commande :
 * markup bas = (taux réseau − taux du resto) × panier ; petit panier = (panier réseau − panier du resto) × taux du resto ;
 * courses longues = écart course du resto − écart course réseau. Sous 0,15 € par commande, aucune cause ne domine.
 */
export function mainCause(resto: RecoProfile, network: RecoProfile): { cause: RecoCause; perOrder: number } {
  if (resto.orders <= 0 || network.orders <= 0 || network.takeaway <= 0) return { cause: "model", perOrder: 0 };
  const rate = resto.takeaway > 0 ? resto.markup / resto.takeaway : 0;
  const netRate = network.markup / network.takeaway;
  const basket = resto.takeaway / resto.orders;
  const netBasket = network.takeaway / network.orders;
  const gaps: [RecoCause, number][] = [
    ["markup", (netRate - rate) * basket],
    ["basket", (netBasket - basket) * rate],
    ["distance", resto.uberMinusFee / resto.orders - network.uberMinusFee / network.orders],
  ];
  gaps.sort((a, b) => b[1] - a[1]);
  return gaps[0][1] >= 0.15 ? { cause: gaps[0][0], perOrder: gaps[0][1] } : { cause: "model", perOrder: gaps[0][1] };
}

/* ---------------- Simulation ---------------- */

/** Une commande livrée, hors taxe. */
export interface RecoOrder {
  /** Articles au prix emporté. */
  takeaway: number;
  /** Articles au prix livraison (= emporté + markup). */
  items: number;
  markup: number;
  /** Frais de livraison payés par le client. */
  fee: number;
  /** Frais de service payés par le client. */
  service: number;
  uber: number;
  chataigne: number;
  payment: number;
}

export interface RecoRates {
  /** TVA des articles (0,10) et des frais payés par le client (0,20). */
  vatItems: number;
  vatFees: number;
  /** Part variable des frais de paiement (0,015). */
  paymentPct: number;
}

/** Changements proposés, tous côté client, en TTC sauf le markup. */
export interface RecoLevers {
  /** Taux de markup visé sur le prix emporté (0,15 = 15 %). null : inchangé. */
  markupRate: number | null;
  /** Euros TTC ajoutés au premier palier de livraison. */
  firstTierPlus: number;
  /** Euros TTC ajoutés à chacun des autres paliers. */
  otherTiersPlus: number;
  /** Euros TTC ajoutés aux frais de service. */
  servicePlus: number;
  /** Minimum de commande TTC (articles), null : aucun. */
  minBasket: number | null;
}

export const NO_CHANGE: RecoLevers = { markupRate: null, firstTierPlus: 0, otherTiersPlus: 0, servicePlus: 0, minBasket: null };

export interface RecoResult {
  orders: number;
  /** Reste total si les clients sous le minimum complètent leur panier. */
  net: number;
  /** Reste total si ces clients renoncent (leurs commandes disparaissent). */
  netIfDropped: number;
  ordersIfDropped: number;
  lossOrders: number;
  /** Commandes sous le minimum de commande. */
  belowMin: number;
  /** Ce que le client paie en plus, en moyenne par commande, TTC (hors articles ajoutés pour atteindre le minimum). */
  clientExtraTtc: number;
  /** Détail par levier, en euros HT gagnés par commande. */
  gainMarkup: number;
  gainFees: number;
  gainService: number;
}

const round2 = (v: number) => Math.round(v * 100) / 100;

export function currentMarkupRate(orders: RecoOrder[]): number {
  const t = orders.reduce((s, o) => s + o.takeaway, 0);
  return t > 0 ? orders.reduce((s, o) => s + o.markup, 0) / t : 0;
}

/** Rejoue les commandes avec d'autres réglages. */
export function simulate(orders: RecoOrder[], levers: RecoLevers, rates: RecoRates, firstTierTtc: number, baseRate = currentMarkupRate(orders)): RecoResult {
  const fi = 1 + rates.vatItems;
  const ff = 1 + rates.vatFees;
  let net = 0, netKept = 0, kept = 0, loss = 0, below = 0, extra = 0, gM = 0, gF = 0, gS = 0;
  for (const o of orders) {
    const base = o.markup + o.fee + o.service - o.uber - o.chataigne - o.payment;
    const dRate = levers.markupRate == null ? 0 : Math.max(0, levers.markupRate - baseRate);
    let markup = o.markup + dRate * o.takeaway;
    let items = o.items + dRate * o.takeaway;
    const isBelow = levers.minBasket != null && items * fi < levers.minBasket - 0.005;
    if (isBelow) {
      // Le client complète son panier jusqu'au minimum : les articles ajoutés portent le même markup.
      const scale = levers.minBasket! / (items * fi);
      markup *= scale;
      items *= scale;
    }
    const firstTier = o.fee * ff <= firstTierTtc + 0.01;
    const dFee = firstTier ? levers.firstTierPlus : levers.otherTiersPlus;
    const dSvc = levers.servicePlus;
    const cashTtc = (items - o.items) * fi + dFee + dSvc;
    const payment = rates.paymentPct * cashTtc;
    const v = base + (markup - o.markup) + dFee / ff + dSvc / ff - payment;
    net += v;
    if (v < 0) loss += 1;
    if (isBelow) below += 1;
    else {
      netKept += v;
      kept += 1;
    }
    extra += dRate * o.takeaway * fi + dFee + dSvc;
    gM += markup - o.markup;
    gF += dFee / ff;
    gS += dSvc / ff;
  }
  const n = orders.length || 1;
  return {
    orders: orders.length,
    net: round2(net),
    netIfDropped: round2(netKept),
    ordersIfDropped: kept,
    lossOrders: loss,
    belowMin: below,
    clientExtraTtc: round2(extra / n),
    gainMarkup: round2(gM / n),
    gainFees: round2(gF / n),
    gainService: round2(gS / n),
  };
}

/* ---------------- Recherche des options ---------------- */

export type RecoFamily = "prices" | "fees" | "minimum" | "mix";

export const RECO_FAMILY_LABEL: Record<RecoFamily, string> = {
  prices: "Seulement les prix",
  fees: "Seulement les frais",
  minimum: "Avec un minimum de commande",
  mix: "Combinaison",
};

export interface RecoOption {
  family: RecoFamily;
  levers: RecoLevers;
  result: RecoResult;
  /** Gêne client estimée (plus bas = mieux). */
  score: number;
  /** L'objectif est atteint dans les deux hypothèses (clients qui complètent ou qui renoncent). */
  reachesTarget: boolean;
}

/**
 * Gêne client : ce que le client paie en plus, pondéré par la visibilité du levier.
 * Le markup est réparti dans le prix des produits (poids 1) ; les paliers après le premier se voient au paiement (1,2) ;
 * les frais de service sont perçus comme des « frais » (1,5) ; le premier palier est le prix d'appel affiché (1,6).
 * Un minimum de commande gêne les clients qui commandent peu : 4 € de gêne par commande concernée.
 * Chaque levier en plus ajoute 0,15 € : à gêne égale, on préfère la proposition la plus simple.
 */
export function perceptionScore(levers: RecoLevers, r: RecoResult, rates: RecoRates, baseRate: number, avgTakeaway: number): number {
  const fi = 1 + rates.vatItems;
  const markupTtc = levers.markupRate == null ? 0 : Math.max(0, levers.markupRate - baseRate) * avgTakeaway * fi;
  const n = r.orders || 1;
  // part des commandes au premier palier, déduite de la gêne moyenne des frais
  const used = [levers.markupRate != null && levers.markupRate > baseRate, levers.firstTierPlus > 0, levers.otherTiersPlus > 0, levers.servicePlus > 0, levers.minBasket != null].filter(Boolean).length;
  const feesTtc = r.clientExtraTtc - markupTtc - levers.servicePlus;
  const tierWeight = levers.firstTierPlus > 0 ? 1.6 : 1.2;
  return markupTtc * 1 + Math.max(0, feesTtc) * tierWeight + levers.servicePlus * 1.5 + 4 * (r.belowMin / n) + 0.15 * used;
}

const familyOf = (l: RecoLevers, baseRate: number): RecoFamily => {
  const mk = l.markupRate != null && l.markupRate > baseRate + 1e-9;
  const fees = l.firstTierPlus > 0 || l.otherTiersPlus > 0 || l.servicePlus > 0;
  if (l.minBasket != null && !mk) return "minimum";
  if (mk && !fees && l.minBasket == null) return "prices";
  if (!mk && fees && l.minBasket == null) return "fees";
  return "mix";
};

export interface RecoSearchSpace {
  markupSteps: number[];
  firstTierPlus: number[];
  otherTiersPlus: number[];
  servicePlus: number[];
  minBasket: (number | null)[];
}

/** Ce que la recherche a le droit d'essayer : des pas simples, faciles à régler dans Châtaigne. */
export function defaultSearchSpace(baseRate: number): RecoSearchSpace {
  const start = Math.ceil(baseRate * 100 - 1e-9);
  // premier pas : le markup actuel, inchangé
  const markupSteps: number[] = [baseRate];
  for (let p = start; p <= Math.max(start, 30); p += 1) if (p / 100 > baseRate + 1e-9) markupSteps.push(p / 100);
  return {
    markupSteps,
    firstTierPlus: [0, 0.5, 1],
    otherTiersPlus: [0, 0.5, 1, 1.5, 2],
    servicePlus: [0, 0.5, 1],
    minBasket: [null, 12, 15, 18, 20],
  };
}

/**
 * Cherche, parmi toutes les combinaisons autorisées, celles qui ramènent le reste à l'objectif, et garde la moins gênante
 * de chaque famille (prix, frais, minimum, combinaison). Renvoie au plus 3 options, la moins gênante en premier.
 * Si aucune combinaison n'atteint l'objectif, renvoie la meilleure trouvée, marquée comme insuffisante.
 */
export function recommend(orders: RecoOrder[], rates: RecoRates, firstTierTtc: number, space?: RecoSearchSpace, targetPerOrder = RECO_TARGET_PER_ORDER): RecoOption[] {
  if (orders.length === 0) return [];
  const baseRate = currentMarkupRate(orders);
  const avgTakeaway = orders.reduce((s, o) => s + o.takeaway, 0) / orders.length;
  const sp = space ?? defaultSearchSpace(baseRate);
  const now = simulate(orders, NO_CHANGE, rates, firstTierTtc, baseRate);
  // déjà à l'objectif : rien à proposer
  if (now.net >= targetPerOrder * now.orders - 1e-9) return [];
  const best = new Map<RecoFamily, RecoOption>();
  let fallback: RecoOption | null = null;
  for (const m of sp.markupSteps)
    for (const f1 of sp.firstTierPlus)
      for (const fn of sp.otherTiersPlus)
        for (const s of sp.servicePlus)
          for (const mb of sp.minBasket) {
            const levers: RecoLevers = { markupRate: m > baseRate + 1e-9 ? m : null, firstTierPlus: f1, otherTiersPlus: fn, servicePlus: s, minBasket: mb };
            // on ne monte pas le premier palier plus que les autres : il reste le prix d'appel
            if (f1 > fn) continue;
            const result = simulate(orders, levers, rates, firstTierTtc, baseRate);
            const reaches = result.net >= targetPerOrder * result.orders - 1e-9
              && (result.ordersIfDropped === 0 || result.netIfDropped >= targetPerOrder * result.ordersIfDropped - 1e-9);
            const score = perceptionScore(levers, result, rates, baseRate, avgTakeaway);
            const opt: RecoOption = { family: familyOf(levers, baseRate), levers, result, score, reachesTarget: reaches };
            if (reaches && mb != null) {
              // un minimum qui ne sert à rien (l'objectif est atteint sans lui) n'est pas proposé
              const without = simulate(orders, { ...levers, minBasket: null }, rates, firstTierTtc, baseRate);
              if (without.net >= targetPerOrder * without.orders - 1e-9) continue;
            }
            if (reaches) {
              const cur = best.get(opt.family);
              if (!cur || score < cur.score - 1e-9) best.set(opt.family, opt);
            } else if (!fallback || Math.min(result.net, result.netIfDropped) > Math.min(fallback.result.net, fallback.result.netIfDropped)) {
              fallback = opt;
            }
          }
  // la moins gênante d'abord, puis une option de chaque autre famille (prix, frais, minimum avant les combinaisons)
  const ranked = [...best.values()].sort((a, b) => a.score - b.score);
  const found: RecoOption[] = ranked.slice(0, 1);
  for (const o of ranked.slice(1).sort((a, b) => Number(a.family === "mix") - Number(b.family === "mix") || a.score - b.score))
    if (found.length < 3) found.push(o);
  return found.length > 0 ? found : fallback ? [fallback] : [];
}

/** Prix livraison d'un produit à `takeawayTtc` € à emporter, avec un taux de markup donné (pour montrer au client ce qui change). */
export const deliveryPrice = (takeawayTtc: number, rate: number) => Math.round(takeawayTtc * (1 + rate) * 100) / 100;
