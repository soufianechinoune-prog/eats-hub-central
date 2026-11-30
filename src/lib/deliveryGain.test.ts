import { describe, expect, it } from "vitest";
import { deliveryGainTotals, mergeGainTimeline, monthChunks, netFigures, offerInGain, parseDeliveryGainRows, parseOfferGainRows, parseOfferKind, perOrder, restaurantFigures } from "./deliveryGain";

const row = (o: Record<string, unknown>) => ({
  restaurant_id: "a", restaurant_name: "A", orders: 0, orders_with_offer: 0, markup: 0, delivery_fees: 0,
  cap_orders: 0, cap_cost: null, gain_cap: null, loss_orders_cap: 0,
  real_orders: 0, real_cost: null, gain_real: null, real_markup: null, real_delivery_fees: null,
  item_qty: 0, qty_ref_resto: 0, qty_ref_version: 0, qty_ref_grid: 0, qty_no_ref: 0,
  real_total: null, real_service_fees: null, chataigne_fees: null, stripe_fees: null, avg_distance_km: null,
  real_service_extra: null, real_stripe_extra: null, takeaway_gap: null, ...o,
});

describe("deliveryGainTotals", () => {
  // Chicken Street Reims, 1 → 24/11/2026 (contrôle du 25/11) : 21 commandes, toutes avec leur course Uber
  it("gain = markup + frais client − Uber Direct facturé", () => {
    const t = deliveryGainTotals(parseDeliveryGainRows([
      row({ orders: "21", markup: "75.35", delivery_fees: "103.90", real_orders: "21", real_cost: "183.36", gain_real: "-4.11",
        real_markup: "75.35", real_delivery_fees: "103.90", loss_orders_cap: "13", item_qty: "80", qty_no_ref: "4", orders_with_offer: "60" }),
    ]));
    expect(t.orders).toBe(21);
    expect(t.pricedOrders).toBe(21);
    expect(t.ordersWithoutUber).toBe(0);
    expect(t.markupPerOrder).toBeCloseTo(3.59, 2);
    expect(t.feesPerOrder).toBeCloseTo(4.95, 2);
    expect(t.uberPerOrder).toBeCloseTo(8.73, 2);
    expect(t.gain).toBeCloseTo(-4.11, 2);
    expect(t.gainPerOrder).toBeCloseTo(-0.2, 2);
    // les moyennes s'additionnent : 3,59 + 4,95 − 8,73 = −0,20 (à l'arrondi près)
    expect((t.markupPerOrder ?? 0) + (t.feesPerOrder ?? 0) - (t.uberPerOrder ?? 0)).toBeCloseTo(t.gainPerOrder ?? 99, 2);
    expect(t.lossOrders).toBe(13);
    expect(t.refCoveragePct).toBeCloseTo(95, 1);
  });

  it("commandes sans course Uber retrouvée : hors du gain, moyennes sur les seules commandes chiffrées", () => {
    const t = deliveryGainTotals(parseDeliveryGainRows([
      row({ orders: 10, markup: 30, delivery_fees: 50, real_orders: 8, real_cost: 64, gain_real: 0, real_markup: 24, real_delivery_fees: 40 }),
    ]));
    expect(t.ordersWithoutUber).toBe(2);
    expect(t.markupPerOrder).toBeCloseTo(3, 2);
    expect(t.feesPerOrder).toBeCloseTo(5, 2);
    expect(t.uberPerOrder).toBeCloseTo(8, 2);
    expect(t.gainPerOrder).toBeCloseTo(0, 2);
  });

  it("enseigne sans Uber Direct relié : markup et frais connus, gain inconnu (jamais de prix inventé)", () => {
    const t = deliveryGainTotals(parseDeliveryGainRows([row({ orders: 10, markup: 30, delivery_fees: 49 })]));
    expect(t.pricedOrders).toBe(0);
    expect(t.markupPerOrder).toBeCloseTo(3, 2);
    expect(t.feesPerOrder).toBeCloseTo(4.9, 2);
    expect(t.uberPerOrder).toBeNull();
    expect(t.gain).toBeNull();
    expect(t.gainPerOrder).toBeNull();
  });

  it("restaurant avec seulement des commandes avec offre : compté à part", () => {
    const t = deliveryGainTotals(parseDeliveryGainRows([row({ orders: 0, orders_with_offer: 12 })]));
    expect(t.restaurants).toBe(0);
    expect(t.ordersWithOffer).toBe(12);
    expect(t.markupPerOrder).toBeNull();
    expect(t.gain).toBeNull();
  });

  it("perOrder", () => {
    expect(perOrder(96.3, 21)).toBeCloseTo(4.59, 2);
    expect(perOrder(null, 21)).toBeNull();
    expect(perOrder(10, 0)).toBeNull();
  });

  // Reims, 1 → 26/11/2026, toutes commandes offre neutralisée : 58 commandes. Gain, frais de service en plus,
  // Stripe en plus et écart viennent du contrôle du 27/11 ; les autres montants sont illustratifs.
  const reims = () => parseDeliveryGainRows([
    row({ orders: 60, markup: 200, delivery_fees: 290, real_orders: 58, real_cost: 498.1, gain_real: 1.66, real_markup: 195.2,
      real_delivery_fees: 304.56, real_total: 2075.3, real_service_fees: 115.42, chataigne_fees: 58, stripe_fees: 45.63, avg_distance_km: 2,
      real_service_extra: 57.42, real_stripe_extra: 8.69, takeaway_gap: 50.39 }),
  ]);

  it("ligne restaurant : mêmes colonnes que le détail des commandes, jusqu'à l'écart vs emporté", () => {
    const f = restaurantFigures(reims()[0]);
    expect(f).toMatchObject({ mk: 195.2, liv: 304.56, svc: 115.42, tot: 2075.3, ud: 498.1, km: 2, gain: 1.66, svcx: 57.42, stripex: 8.69, ecart: 50.39 });
    // écart vs emporté = gain livraison + frais de service en plus − Stripe en plus
    expect((f.gain ?? 0) + (f.svcx ?? 0) - (f.stripex ?? 0)).toBeCloseTo(f.ecart ?? 99, 2);
    const o = restaurantFigures(reims()[0], true);
    expect(o.gain).toBeCloseTo(0.03, 2);
    expect(o.ecart).toBeCloseTo(0.87, 2);
    expect(o.km).toBe(2);
  });

  it("écart vs emporté du réseau : somme des restaurants, moyenne sur les commandes chiffrées", () => {
    const t = deliveryGainTotals(reims());
    expect(t.serviceExtra).toBeCloseTo(57.42, 2);
    expect(t.stripeExtra).toBeCloseTo(8.69, 2);
    expect(t.takeawayGap).toBeCloseTo(50.39, 2);
    expect(t.takeawayGapPerOrder).toBeCloseTo(0.87, 2);
  });

  // Nice, commande K7V2 du 08/11/2026 : livrée 21,94 € pour le restaurant, la même en emporté 23,72 €
  it("une commande : l'écart vs emporté ne dépend pas du frais Châtaigne", () => {
    const f = restaurantFigures(parseDeliveryGainRows([row({ orders: 1, real_orders: 1, markup: 2.05, delivery_fees: 4.9, real_markup: 2.05, real_delivery_fees: 4.9,
      real_cost: 9.6, gain_real: -2.65, real_total: 33.29, real_service_fees: 1.99, real_service_extra: 0.99, real_stripe_extra: 0.12, takeaway_gap: -1.78 })])[0]);
    expect(f.gain).toBeCloseTo(-2.65, 2);
    expect(f.ecart).toBeCloseTo(-1.78, 2);
    expect(f.ecart).toBeCloseTo(21.94 - 23.72, 2);
  });

  it("enseigne sans réglage Stripe ou sans Uber : pas d'écart vs emporté inventé", () => {
    expect(deliveryGainTotals(parseDeliveryGainRows([row({ orders: 5, real_orders: 5, real_cost: 40, gain_real: -3, real_markup: 12, real_delivery_fees: 25, real_total: 150, real_service_fees: 9.95 })])).takeawayGap).toBeNull();
    const f = restaurantFigures(parseDeliveryGainRows([row({ orders: 4, markup: 12, delivery_fees: 20 })])[0], true);
    expect(f).toMatchObject({ mk: 3, liv: 5, gain: null, ecart: null, ud: null });
  });

  // Chicken Street, 1 → 26/11/2026 (contrôle du 27/11) : vue par offre
  const offers = [
    { offer_kind: "none", offer_labels: null, orders: 425, real_orders: 406, items_delivery: 9059.45, markup: 1121.1, delivery_fees: 1891.4, real_cost: 3383.4, gain_real: -370.9, loss_orders: 317, discounts: 0, discounts_all: 0, takeaway_gap: -20.3 },
    { offer_kind: "bienvenue", offer_labels: "Promo de bienvenue", orders: 957, real_orders: 938, items_delivery: 24335.7, markup: 3086.62, delivery_fees: 4694.2, real_cost: 8146.92, gain_real: -366.1, loss_orders: 621, discounts: 6086.31, discounts_all: 6195.95, takeaway_gap: 431.67 },
    { offer_kind: "parrainage", offer_labels: "Code Parrainage", orders: 121, real_orders: 118, items_delivery: 3675.5, markup: 475.4, delivery_fees: 539.2, real_cost: 970.56, gain_real: 44.04, loss_orders: 58, discounts: 858.53, discounts_all: 875.07 },
    { offer_kind: "article_offert", offer_labels: "1 naan tenders acheté = 1 offert - GTA VI", orders: 136, real_orders: 128, items_delivery: 3283.85, markup: 432.15, delivery_fees: 598.2, real_cost: 1073.28, gain_real: -42.93, loss_orders: 89, discounts: 1013.2, discounts_all: 1074.9 },
  ];

  it("vue par offre : moyennes sur les commandes dont la course est connue, remises à part", () => {
    const rows = parseOfferGainRows(offers, "all");
    const by = Object.fromEntries(rows.map((r) => [r.kind, r]));
    expect(by.none.gainPerOrder).toBeCloseTo(-0.91, 2);
    expect(by.bienvenue.gainPerOrder).toBeCloseTo(-0.39, 2);
    expect(by.bienvenue.itemsPerOrder).toBeCloseTo(25.94, 2);
    expect(by.bienvenue.discounts).toBeCloseTo(6195.95, 2);
    expect(by.bienvenue.discountPerOrder).toBeCloseTo(6.47, 2);
    expect(by.parrainage.gainPerOrder).toBeCloseTo(0.37, 2);
    expect(by.none.gapPerOrder).toBeCloseTo(-0.05, 2);
    expect(by.bienvenue.gapPerOrder).toBeCloseTo(0.46, 2);
    expect(by.parrainage.gapPerOrder).toBeNull();
    // l'article offert est montré mais reste hors du gain
    expect(rows.filter((r) => r.inGain).map((r) => r.kind)).toEqual(["none", "bienvenue", "parrainage"]);
    // le gain « toutes les commandes » est la somme des familles comptées : −692,96 €
    expect(rows.filter((r) => r.inGain).reduce((s, r) => s + (r.gain ?? 0), 0)).toBeCloseTo(-692.96, 2);
  });

  it("périmètre « sans offre » : seule la famille sans offre entre dans le gain", () => {
    expect(parseOfferGainRows(offers, "no_offer").filter((r) => r.inGain).map((r) => r.kind)).toEqual(["none"]);
    expect(offerInGain("article_offert", "all")).toBe(false);
    expect(offerInGain("promo", "all")).toBe(true);
  });

  it("famille d'offre inconnue : traitée comme une promo, sans course connue pas de moyenne inventée", () => {
    expect(parseOfferKind("nouveau_type")).toBe("promo");
    const r = parseOfferGainRows([{ offer_kind: "promo", orders: 3, real_orders: 0, discounts_all: 12 }], "all")[0];
    expect(r.gain).toBeNull();
    expect(r.gainPerOrder).toBeNull();
    expect(r.discountPerOrder).toBeCloseTo(4, 2);
  });
});

describe("monthChunks", () => {
  it("découpe une période en mois calendaires, bornes comprises", () => {
    expect(monthChunks("2026-01-01", "2026-03-15")).toEqual([
      { start: "2026-01-01", end: "2026-01-31" },
      { start: "2026-02-01", end: "2026-02-28" },
      { start: "2026-03-01", end: "2026-03-15" },
    ]);
  });
  it("garde une période dans un seul mois telle quelle, et passe l'année", () => {
    expect(monthChunks("2026-11-03", "2026-11-29")).toEqual([{ start: "2026-11-03", end: "2026-11-29" }]);
    expect(monthChunks("2026-12-20", "2027-01-05")).toEqual([
      { start: "2026-12-20", end: "2026-12-31" },
      { start: "2027-01-01", end: "2027-01-05" },
    ]);
    expect(monthChunks("2026-11-30", "2026-11-01")).toEqual([]);
  });
});

describe("mergeGainTimeline", () => {
  // Chicken Street, hors taxe, toutes commandes (contrôle du 30/11/2026). La semaine du 26/10 est à cheval sur octobre et novembre.
  it("additionne une semaine à cheval sur deux mois et refait les moyennes par commande", () => {
    const points = mergeGainTimeline([
      [
        { week_start: "2026-10-19", orders: "564", priced_orders: "563", markup: "1518.32", delivery_fees: "1943.20", uber_cost: "3979.50", gain: "-517.98", service_extra: "176.79", stripe_extra: "67.53", takeaway_gap: "-408.72" },
        { week_start: "2026-10-26", orders: "300", priced_orders: "300", markup: "900.00", delivery_fees: "1200.00", uber_cost: "2100.00", gain: "0.00", service_extra: "249.00", stripe_extra: "45.00", takeaway_gap: "204.00" },
      ],
      [
        { week_start: "2026-10-26", orders: "109", priced_orders: "109", markup: "323.73", delivery_fees: "424.37", uber_cost: "786.70", gain: "-38.60", service_extra: "90.47", stripe_extra: "14.24", takeaway_gap: "37.63" },
        { week_start: "2026-11-02", orders: "478", priced_orders: "478", markup: "1407.78", delivery_fees: "1901.09", uber_cost: "3369.30", gain: "-60.43", service_extra: "396.74", stripe_extra: "68.90", takeaway_gap: "267.41" },
      ],
    ]);
    expect(points.map((p) => p.weekStart)).toEqual(["2026-10-19", "2026-10-26", "2026-11-02"]);
    expect(points[0].orders).toBe(564);
    expect(points[0].gainPerOrder).toBeCloseTo(-0.92, 2);
    expect(points[1].pricedOrders).toBe(409);
    expect(points[1].gainPerOrder).toBeCloseTo(-38.6 / 409, 6);
    expect(points[1].gapPerOrder).toBeCloseTo(241.63 / 409, 6);
    expect(points[2].gapPerOrder).toBeCloseTo(0.56, 2);
    expect(points[2].uberPerOrder).toBeCloseTo(7.05, 2);
  });
  it("laisse l'écart vide quand il n'est pas calculable, et ignore une semaine sans course connue", () => {
    const points = mergeGainTimeline([[{ week_start: "2026-06-15", orders: 3, priced_orders: 0, gain: null, takeaway_gap: null }], null]);
    expect(points).toHaveLength(1);
    expect(points[0].orders).toBe(3);
    expect(points[0].gainPerOrder).toBeNull();
    expect(points[0].gapPerOrder).toBeNull();
  });
});

describe("vue globale : ce qui reste au restaurant", () => {
  // Chicken Street, novembre 2026 (1 → 29), hors taxe, toutes commandes — contrôle en base du 30/11/2026.
  const november = () => parseDeliveryGainRows([row({
    orders: 1678, real_orders: 1678, markup: 4947.48, delivery_fees: 6800.49, real_markup: 4947.48, real_delivery_fees: 6800.49,
    real_cost: 11939.5, gain_real: -191.53, real_total: 50000, real_service_fees: 2785.48, chataigne_fees: 1616.05, stripe_fees: 1238.61,
    real_service_extra: 1392.74, real_stripe_extra: 229.37, takeaway_gap: 971.84,
  })]);
  it("reste livraison = ce que le client paie en plus − ce que le restaurant paie", () => {
    const t = deliveryGainTotals(november());
    expect(t.clientExtraPerOrder).toBeCloseTo(14533.45 / 1678, 6);
    expect(t.restaurantCostPerOrder).toBeCloseTo(14794.16 / 1678, 6);
    expect(t.netDelivery).toBeCloseTo(-260.71, 2);
    expect(t.netDeliveryPerOrder).toBeCloseTo(-0.16, 2);
    expect(t.chataignePerOrder).toBeCloseTo(0.96, 2);
  });
  it("reste emporté = frais de service emporté − Châtaigne − paiement emporté, et la différence est l'écart", () => {
    const t = deliveryGainTotals(november());
    expect(t.takeawayServicePerOrder).toBeCloseTo(0.83, 2);
    expect(t.takeawayPaymentPerOrder).toBeCloseTo(0.6, 2);
    expect(t.netTakeaway).toBeCloseTo(-1232.55, 2);
    expect((t.netDelivery ?? 0) - (t.netTakeaway ?? 0)).toBeCloseTo(t.takeawayGap ?? 99, 2);
    const f = restaurantFigures(november()[0], true);
    expect(f.reste).toBeCloseTo(-0.16, 2);
    expect(f.resteEmp).toBeCloseTo(-0.73, 2);
    expect(f.chat).toBeCloseTo(0.96, 2);
  });
  it("reste inconnu sans réglage de frais", () => {
    const t = deliveryGainTotals(parseDeliveryGainRows([row({ orders: 5, real_orders: 5, real_cost: 40, gain_real: -3, real_markup: 12, real_delivery_fees: 25, real_total: 150, real_service_fees: 9.95 })]));
    expect(t.netDelivery).toBeNull();
    expect(t.netTakeawayPerOrder).toBeNull();
    expect(netFigures(-3, 9.95, null, 0.7, null)).toEqual({ reste: null, resteEmp: null });
  });
  it("évolution : reste livraison et reste emporté par semaine", () => {
    const [p] = mergeGainTimeline([[{ week_start: "2026-11-09", orders: 404, priced_orders: 404, markup: 1196.01, delivery_fees: 1693.85, uber_cost: 2928.8,
      gain: -38.94, service_extra: 335.32, stripe_extra: 55, takeaway_gap: 241.38, service_fees: 670.64, chataigne_fees: 388, stripe_fees: 298 }]]);
    expect(p.netDeliveryPerOrder).toBeCloseTo((-38.94 + 670.64 - 388 - 298) / 404, 6);
    expect((p.netDeliveryPerOrder ?? 0) - (p.netTakeawayPerOrder ?? 0)).toBeCloseTo(241.38 / 404, 6);
    expect(p.takeawayServicePerOrder).toBeCloseTo(0.83, 2);
  });
});
