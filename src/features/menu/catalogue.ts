import { demoCategories } from "./demo-data";
import type { Dish } from "./types";

export type MenuSort = "selection" | "prix-croissant" | "prix-decroissant";
export interface MenuFilters { query: string; category: string; available: boolean; sort: MenuSort }

export function readMenuFilters(params: Pick<URLSearchParams, "get">): MenuFilters {
  const category = params.get("categorie") ?? "";
  const sort = params.get("tri");
  return {
    query: (params.get("q") ?? "").slice(0, 100),
    category: demoCategories.some(item => item.id === category) ? category : "",
    available: params.get("disponibles") === "1",
    sort: sort === "prix-croissant" || sort === "prix-decroissant" ? sort : "selection",
  };
}

export function menuQuery(filters: MenuFilters): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.category) params.set("categorie", filters.category);
  if (filters.available) params.set("disponibles", "1");
  if (filters.sort !== "selection") params.set("tri", filters.sort);
  return params.toString();
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr");
}

export function filterDishes(dishes: readonly Dish[], filters: MenuFilters): Dish[] {
  const terms = normalize(filters.query).trim().split(/\s+/).filter(Boolean);
  const result = dishes.filter(dish => {
    if (filters.category && dish.categoryId !== filters.category) return false;
    if (filters.available && dish.availability === "sold-out") return false;
    const category = demoCategories.find(item => item.id === dish.categoryId)?.name ?? "";
    const text = normalize([dish.name, dish.description, category, ...dish.composition].join(" "));
    return terms.every(term => text.includes(term));
  });
  if (filters.sort !== "selection") result.sort((a, b) => filters.sort === "prix-croissant" ? a.price - b.price : b.price - a.price);
  return result;
}
