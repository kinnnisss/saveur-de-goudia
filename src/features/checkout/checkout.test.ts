import { describe, expect, it } from "vitest";
import { emptyCheckoutDraft, simulateCheckout, validateCheckout } from "./checkout";
import { completeWithExample } from "./demo-data";

const valid = { ...emptyCheckoutDraft, name: " Client   Démo ", phone: "00 000 00 00", district: "Quartier fictif", address: "Adresse fictive\nRepère démo", guests: "2", note: " Essai local " };

describe("finalisation locale de démonstration", () => {
  it("demande l’adresse uniquement en livraison et les personnes uniquement sur place", () => {
    const draft = { ...valid, district: "", address: "", guests: "" };
    expect(Object.keys(validateCheckout(draft, "delivery"))).toEqual(["district", "address"]);
    expect(validateCheckout(draft, "pickup")).toEqual({});
    expect(Object.keys(validateCheckout(draft, "dine-in"))).toEqual(["guests"]);
  });
  it.each(["", "123", "0000000000000000", "00abc0000000", "00+0000000", "000000000;alert(1)"])("refuse un téléphone mal formé : %s", phone => {
    expect(validateCheckout({ ...valid, phone }, "pickup").phone).toBeTruthy();
  });
  it("accepte les séparateurs et noms Unicode sans limiter à une identité occidentale", () => {
    expect(validateCheckout({ ...valid, name: "Démo d’essai – اختبار", phone: "+000 (00) 000-00-00" }, "pickup")).toEqual({});
  });
  it.each(["0", "-1", "1.5", "1e2", "100", "NaN"])("refuse un nombre de personnes invalide : %s", guests => {
    expect(validateCheckout({ ...valid, guests }, "dine-in").guests).toBeTruthy();
  });
  it("vérifie aussi les longueurs même si les attributs HTML sont contournés", () => {
    expect(Object.keys(validateCheckout({ ...valid, name: "A".repeat(81), phone: "0".repeat(31), district: "Q".repeat(101), address: "A".repeat(241), note: "N".repeat(501) }, "delivery"))).toEqual(["name", "phone", "district", "address", "note"]);
    expect(validateCheckout({ ...valid, note: "N".repeat(500), guests: "99" }, "dine-in")).toEqual({});
  });
  it("bloque un panier vide ou invalide et un service absent", () => {
    expect(simulateCheckout({}, "pickup", valid)).toMatchObject({ ok: false, reason: "cart" });
    expect(simulateCheckout({ inconnu: 1, mafe: 1, yassa: -2 }, "pickup", valid)).toMatchObject({ ok: false, reason: "cart" });
    expect(simulateCheckout({ yassa: 1 }, null, valid)).toMatchObject({ ok: false, reason: "service" });
  });
  it("ne produit aucun résultat si les coordonnées sont invalides", () => {
    expect(simulateCheckout({ yassa: 1 }, "delivery", emptyCheckoutDraft)).toMatchObject({ ok: false, reason: "fields" });
  });
  it("normalise les informations et calcule le montant avec les limites du panier", () => {
    const result = simulateCheckout({ yassa: 99, bissap: 2 }, "delivery", valid);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.simulation).toMatchObject({ name: "Client Démo", phone: "00 000 00 00", district: "Quartier fictif", address: "Adresse fictive\nRepère démo", note: "Essai local", summary: { count: 5, total: 11000 } });
    expect(result.simulation).not.toHaveProperty("guests");
  });
  it("exclut du résultat les informations conservées d’un autre service", () => {
    for (const mode of ["pickup", "dine-in"] as const) {
      const result = simulateCheckout({ yassa: 1 }, mode, valid);
      expect(result.ok).toBe(true);
      if (!result.ok) continue;
      expect(result.simulation).not.toHaveProperty("address");
      expect(result.simulation).not.toHaveProperty("district");
      if (mode === "pickup") expect(result.simulation).not.toHaveProperty("guests");
      else expect(result.simulation.guests).toBe(2);
    }
  });
  it("l’exemple complète uniquement les champs vides utiles au service choisi", () => {
    const draft = Object.freeze({ ...emptyCheckoutDraft, name: "Nom déjà saisi", note: "À conserver" });
    const filled = completeWithExample(draft, "pickup");
    expect(filled).toMatchObject({ name: draft.name, note: draft.note, district: "", address: "" });
    expect(validateCheckout(filled, "pickup")).toEqual({});
    expect(draft.phone).toBe("");
    expect(validateCheckout(completeWithExample(emptyCheckoutDraft, "delivery"), "delivery")).toEqual({});
  });
});
