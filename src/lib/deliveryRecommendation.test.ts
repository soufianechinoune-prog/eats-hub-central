import { describe, expect, it } from "vitest";
import { currentMarkupRate, mainCause, recoStatus, recoWindow, recommend, simulate, NO_CHANGE, RECO_CHAINS, type RecoOrder } from "./deliveryRecommendation";

const rates = { vatItems: 0.1, vatFees: 0.2, paymentPct: 0.015 };
const cfg = RECO_CHAINS["110e05b8-5136-45cc-a385-265360104844"];
// [emporté, livré, markup, frais livraison, service, course, Châtaigne, paiement] HT — commandes réelles de Rouen (nov.-déc. 2026)
const rouen = ([
  [18.86, 21.86, 3, 6.58, 1.66, 9.9, 1, 0.76], [18.18, 21.45, 3.27, 7.42, 1.66, 11.1, 1, 0.77], [19.96, 20.05, 0.09, 2.42, 1.66, 5.3, 1, 0.65],
  [27.68, 32.36, 4.68, 4.92, 1.66, 8.5, 1, 0.9], [11, 11, 0, 3.25, 1.66, 5.9, 1, 0.52], [16.82, 19.23, 2.41, 6.58, 1.66, 10.3, 1, 0.72],
  [32.22, 36.95, 4.73, 4.08, 1.66, 7, 1, 0.96], [11.77, 13.91, 2.14, 5.75, 1.66, 9.5, 1, 0.61], [9.64, 9.64, 0, 3.25, 1.66, 5.9, 1, 0.5],
  [32.63, 37.45, 4.82, 4.08, 1.66, 7, 1, 0.97], [9.09, 10.73, 1.64, 3.25, 1.66, 5.9, 1, 0.52], [14.09, 14.91, 0.82, 3.25, 1.66, 5.9, 1, 0.58],
  [13.64, 16.09, 2.45, 7.42, 1.66, 11.5, 1, 0.68], [13.73, 16.09, 2.36, 3.25, 1.66, 5.9, 1, 0.6], [10.73, 10.73, 0, 3.25, 1.66, 5.9, 1, 0.52],
  [10.72, 12.36, 1.64, 4.08, 1.66, 7, 1, 0.56], [25.86, 29.77, 3.91, 6.58, 1.66, 9.5, 1, 0.89], [20, 23.27, 3.27, 3.25, 1.66, 5.9, 1, 0.72],
  [16.82, 16.82, 0, 2.42, 1.66, 5.3, 1, 0.6], [14.54, 16.18, 1.64, 3.25, 1.66, 5.9, 1, 0.61], [12.73, 14.5, 1.77, 2.42, 1.66, 5.3, 1, 0.56],
  [19, 22.41, 3.41, 6.58, 1.66, 10.3, 1, 0.77], [9.64, 9.64, 0, 3.25, 1.66, 5.9, 1, 0.5], [8.41, 9.36, 0.95, 3.25, 1.66, 5.9, 1, 0.49],
  [10.73, 10.73, 0, 4.08, 1.66, 7, 1, 0.53], [9.09, 10.73, 1.64, 6.58, 1.66, 10.3, 1, 0.58],
] as number[][]).map(([takeaway, items, markup, fee, service, uber, chataigne, payment]): RecoOrder => ({ takeaway, items, markup, fee, service, uber, chataigne, payment }));

describe("recoWindow", () => {
  it("ne remonte jamais avant le début des conditions actuelles", () => {
    expect(recoWindow(new Date("2026-11-05T12:00:00Z"), cfg)).toEqual({ start: "2026-10-24", end: "2026-11-05", clipped: true });
    expect(recoWindow(new Date("2026-12-10T12:00:00Z"), cfg)).toEqual({ start: "2026-11-11", end: "2026-12-10", clipped: false });
  });
});

describe("recoStatus", () => {
  it("classe selon la perte par commande", () => {
    expect(recoStatus(9, -50)).toBe("few");
    expect(recoStatus(20, -5)).toBe("fix");
    expect(recoStatus(20, -3)).toBe("watch");
    expect(recoStatus(20, 3)).toBe("watch");
    expect(recoStatus(20, 5)).toBe("ok");
    expect(recoStatus(20, null)).toBeNull();
  });
});

describe("simulate", () => {
  it("sans changement, redonne le reste des commandes", () => {
    const r = simulate(rouen, NO_CHANGE, rates, 2.9);
    expect(r.net).toBeCloseTo(-28.58, 2);
    expect(r.clientExtraTtc).toBe(0);
  });
  it("frais de service +0,50 € TTC : +0,4167 € HT par commande moins les frais de paiement", () => {
    const one = [rouen[0]];
    const base = simulate(one, NO_CHANGE, rates, 2.9).net;
    const r = simulate(one, { ...NO_CHANGE, servicePlus: 0.5 }, rates, 2.9);
    expect(r.net - base).toBeCloseTo(0.5 / 1.2 - 0.015 * 0.5, 2);
  });
  it("le premier palier n'est touché que pour les commandes au premier palier", () => {
    const first = rouen[2]; // 2,42 HT = 2,90 TTC
    const other = rouen[0];
    expect(simulate([first], { ...NO_CHANGE, otherTiersPlus: 1 }, rates, 2.9).clientExtraTtc).toBe(0);
    expect(simulate([other], { ...NO_CHANGE, otherTiersPlus: 1 }, rates, 2.9).clientExtraTtc).toBe(1);
    expect(simulate([first], { ...NO_CHANGE, firstTierPlus: 0.5 }, rates, 2.9).clientExtraTtc).toBe(0.5);
  });
  it("minimum de commande : le client complète ou renonce", () => {
    const r = simulate(rouen, { ...NO_CHANGE, minBasket: 15 }, rates, 2.9);
    expect(r.belowMin).toBeGreaterThan(0);
    expect(r.ordersIfDropped).toBe(rouen.length - r.belowMin);
    expect(r.net).toBeGreaterThan(-28.58);
  });
});

describe("recommend", () => {
  it("propose jusqu'à 3 options qui ramènent Rouen à l'objectif, la moins gênante d'abord", () => {
    const opts = recommend(rouen, rates, 2.9);
    expect(opts.length).toBeGreaterThan(1);
    expect(opts.length).toBeLessThanOrEqual(3);
    for (const o of opts) {
      expect(o.reachesTarget).toBe(true);
      expect(Math.min(o.result.net, o.result.netIfDropped)).toBeGreaterThanOrEqual(0.1 * o.result.ordersIfDropped - 0.01);
    }
    for (let i = 2; i < opts.length; i++) expect(opts[i].score).toBeGreaterThanOrEqual(opts[1].score - 1e-9);
    expect(opts[0].score).toBeLessThanOrEqual(Math.min(...opts.map((o) => o.score)));
    expect(new Set(opts.map((o) => o.family)).size).toBe(opts.length);
  });
  it("ne propose rien à un restaurant déjà à l'objectif", () => {
    const good = rouen.map((o) => ({ ...o, uber: o.uber - 3 }));
    expect(recommend(good, rates, 2.9)).toEqual([]);
  });
  it("ne monte jamais le premier palier plus que les autres", () => {
    for (const o of recommend(rouen, rates, 2.9)) expect(o.levers.firstTierPlus).toBeLessThanOrEqual(o.levers.otherTiersPlus);
  });
  it("taux de markup actuel", () => {
    expect(currentMarkupRate(rouen)).toBeCloseTo(0.121, 3);
  });
});

describe("mainCause", () => {
  const network = { orders: 100, takeaway: 2000, markup: 300, uberMinusFee: 300 };
  it("markup bas", () => expect(mainCause({ orders: 10, takeaway: 200, markup: 16, uberMinusFee: 30 }, network).cause).toBe("markup"));
  it("petit panier", () => expect(mainCause({ orders: 10, takeaway: 120, markup: 18, uberMinusFee: 30 }, network).cause).toBe("basket"));
  it("courses longues", () => expect(mainCause({ orders: 10, takeaway: 200, markup: 30, uberMinusFee: 40 }, network).cause).toBe("distance"));
  it("aucun écart", () => expect(mainCause({ orders: 10, takeaway: 200, markup: 30, uberMinusFee: 30 }, network).cause).toBe("model"));
});
