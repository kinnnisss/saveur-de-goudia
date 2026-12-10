import { describe, expect, it } from "vitest";
import { cartReducer, getCartSummary, type CartState } from "./cart";

describe("panier de démonstration", () => {
  it("restaure une suppression sans écraser les articles ajoutés entre-temps", () => {
    const current = Object.freeze({ thieboudienne: 2, bissap: 1 });
    const restored = cartReducer(current, { type: "restore", items: { yassa: 2, bissap: 2 } });
    expect(restored).toEqual({ thieboudienne: 2, bissap: 3, yassa: 2 });
    expect(getCartSummary(restored)).toMatchObject({ count: 7, total: 14000 });
    expect(current).toEqual({ thieboudienne: 2, bissap: 1 });
  });

  it("revalide quantités, disponibilité et limites lors d’une restauration", () => {
    expect(cartReducer({ yassa: 2 }, { type: "restore", items: { yassa: 3, mafe: 1, inconnu: 8, bissap: -1, pastels: 1.5 } })).toEqual({ yassa: 3 });
    expect(cartReducer({}, { type: "restore", items: { bissap: Number.NaN, pastels: Infinity } })).toEqual({});
  });

  it("permet de vider et restaurer toute la sélection avec son total", () => {
    const previous = { thieboudienne: 2, yassa: 1, bissap: 2 };
    const cleared = cartReducer(previous, { type: "clear" });
    expect(cleared).toEqual({});
    expect(getCartSummary(cartReducer(cleared, { type: "restore", items: previous }))).toMatchObject({ count: 5, total: 10000 });
  });

  it("ajoute une quantité en une action sans dépasser la limite", () => {
    expect(cartReducer({}, { type: "add", id: "yassa", quantity: 2 })).toEqual({ yassa: 2 });
    expect(cartReducer({ yassa: 2 }, { type: "add", id: "yassa", quantity: 5 })).toEqual({ yassa: 3 });
    for (const quantity of [0, -1, 1.5, Number.NaN, Infinity]) {
      expect(cartReducer({}, { type: "add", id: "yassa", quantity })).toEqual({});
    }
  });

  it("calcule les quantités et le total XOF de plusieurs plats", () => {
    let cart = cartReducer({}, { type: "add", id: "thieboudienne" });
    cart = cartReducer(cart, { type: "add", id: "thieboudienne" });
    cart = cartReducer(cart, { type: "add", id: "yassa" });
    expect(getCartSummary(cart)).toMatchObject({ count: 3, total: 8000 });
  });

  it("refuse les plats inconnus et épuisés", () => {
    const cart = {};
    expect(cartReducer(cart, { type: "add", id: "mafe" })).toBe(cart);
    expect(cartReducer(cart, { type: "add", id: "inconnu" })).toBe(cart);
  });

  it("respecte la limite de quantité de démonstration", () => {
    let cart: CartState = {};
    for (let i = 0; i < 10; i++)
      cart = cartReducer(cart, { type: "add", id: "yassa" });
    expect(getCartSummary(cart)).toMatchObject({ count: 3, total: 9000 });
  });

  it("réduit puis supprime une ligne sans quantité négative", () => {
    const cart = cartReducer({ yassa: 2 }, { type: "remove", id: "yassa" });
    expect(cart).toEqual({ yassa: 1 });
    const empty = cartReducer(cart, { type: "remove", id: "yassa" });
    expect(cartReducer(empty, { type: "remove", id: "yassa" })).toEqual({});
  });

  it("supprime une ligne en conservant les autres sans muter l'état", () => {
    const cart = Object.freeze({ yassa: 2, thieboudienne: 1 });
    expect(cartReducer(cart, { type: "delete", id: "yassa" })).toEqual({
      thieboudienne: 1,
    });
    expect(cart.yassa).toBe(2);
  });

  it("vide entièrement le panier", () => {
    expect(
      getCartSummary(cartReducer({ yassa: 3 }, { type: "clear" })),
    ).toMatchObject({ items: [], count: 0, total: 0 });
  });

  it("exclut les lignes invalides du récapitulatif", () => {
    expect(
      getCartSummary({ inconnu: 50, mafe: 2, yassa: -2, thieboudienne: 1.5 }),
    ).toMatchObject({ items: [], total: 0 });
    expect(getCartSummary({ yassa: Number.NaN }).count).toBe(0);
    expect(getCartSummary({ yassa: 50 }).count).toBe(3);
  });
});
