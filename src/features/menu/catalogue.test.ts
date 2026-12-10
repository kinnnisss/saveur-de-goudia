import { describe, expect, it } from "vitest";
import { demoDishes } from "./demo-data";
import { filterDishes, menuQuery, readMenuFilters } from "./catalogue";

describe("recherche et filtres du catalogue", () => {
  it("retrouve les accents et plusieurs mots indépendamment de leur casse", () => {
    const filters = readMenuFilters(new URLSearchParams("q=RIZ+POISSON"));
    expect(filterDishes(demoDishes, filters).map(dish => dish.id)).toEqual(["thieboudienne"]);
    expect(filterDishes(demoDishes, { ...filters, query: "thieboudienne" })[0].id).toBe("thieboudienne");
  });
  it("combine catégorie, disponibilité et recherche sans modifier les données", () => {
    const filters = readMenuFilters(new URLSearchParams("categorie=traditionnels&disponibles=1&tri=prix-decroissant"));
    expect(filterDishes(demoDishes, filters).map(dish => dish.id)).toEqual(["yassa", "thieboudienne"]);
    expect(demoDishes[0].id).toBe("thieboudienne");
    expect(filterDishes(demoDishes, { ...filters, query: "bissap" })).toEqual([]);
  });
  it("ignore les filtres inconnus et borne la longueur de recherche", () => {
    const filters = readMenuFilters(new URLSearchParams({ categorie: "inconnu", tri: "invalide", q: "a".repeat(200) }));
    expect(filters.category).toBe("");
    expect(filters.sort).toBe("selection");
    expect(filters.query).toHaveLength(100);
  });
  it("conserve les filtres dans une URL partageable sans paramètre extérieur", () => {
    const filters = readMenuFilters(new URLSearchParams("q=poulet&categorie=grillades&tri=prix-croissant&disponibles=1&retour=https://exemple.test"));
    expect(readMenuFilters(new URLSearchParams(menuQuery(filters)))).toEqual(filters);
    expect(menuQuery(filters)).not.toContain("retour");
  });
});
