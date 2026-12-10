"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { demoCategories, demoDishes } from "./demo-data";
import { DishCard } from "./dish-card";
import { filterDishes, menuQuery, readMenuFilters, type MenuFilters, type MenuSort } from "./catalogue";

export function MenuCatalogue() {
  const params = useSearchParams();
  const filters = readMenuFilters(params);
  const [optionsOpen, setOptionsOpen] = useState(filters.available || filters.sort !== "selection");
  const dishes = filterDishes(demoDishes, filters);
  const searchRef = useRef<HTMLInputElement>(null);
  const active = Boolean(filters.query || filters.category || filters.available || filters.sort !== "selection");

  function update(changes: Partial<MenuFilters>, replace = false) {
    const current = readMenuFilters(new URLSearchParams(window.location.search));
    const query = menuQuery({ ...current, ...changes });
    window.history[replace ? "replaceState" : "pushState"](null, "", `/menu${query ? `?${query}` : ""}`);
  }
  function reset() {
    update({ query: "", category: "", available: false, sort: "selection" });
    searchRef.current?.focus({ preventScroll: true });
  }

  return (
    <section className="catalogue-section" aria-labelledby="catalogue-title">
      <div className="catalogue-toolbar">
        <form role="search" onSubmit={event => event.preventDefault()} className="menu-search">
          <label htmlFor="menu-search">Une envie en particulier ?</label>
          <div className="search-field">
            <Search size={20} aria-hidden="true" />
            <input ref={searchRef} id="menu-search" type="search" autoComplete="off" maxLength={100} placeholder="Un plat, un ingrédient…" value={filters.query} onChange={event => update({ query: event.target.value }, true)} />
            {filters.query && <button className="icon-button" type="button" aria-label="Effacer la recherche" onClick={() => { update({ query: "" }, true); searchRef.current?.focus(); }}><X size={18} aria-hidden="true" /></button>}
          </div>
        </form>
        <button type="button" className="button button--secondary menu-options-toggle" aria-expanded={optionsOpen} aria-controls="menu-options" onClick={() => setOptionsOpen(value => !value)}><SlidersHorizontal size={18} aria-hidden="true" /> Filtrer et trier{(filters.available || filters.sort !== "selection") && <span className="sr-only">, filtres actifs</span>}</button>
        <div id="menu-options" className="menu-options" data-open={optionsOpen}>
        <label className="availability-filter">
          <input type="checkbox" checked={filters.available} onChange={event => update({ available: event.target.checked })} />
          <span>Disponibles uniquement</span>
        </label>
        <div className="menu-sort">
          <label htmlFor="menu-sort">Trier par</label>
          <select id="menu-sort" value={filters.sort} onChange={event => update({ sort: event.target.value as MenuSort })}>
            <option value="selection">Notre sélection</option>
            <option value="prix-croissant">Prix croissant</option>
            <option value="prix-decroissant">Prix décroissant</option>
          </select>
        </div>
        </div>
      </div>
      <div className="menu-categories" role="group" aria-label="Filtrer par catégorie">
        {[{ id: "", name: "Tout le menu" }, ...demoCategories].map(category => {
          const selected = filters.category === category.id;
          const count = category.id ? demoDishes.filter(dish => dish.categoryId === category.id).length : demoDishes.length;
          return <button key={category.id} className="category-filter" type="button" aria-pressed={selected} onClick={() => update({ category: category.id })}>
            {selected && <Check size={16} aria-hidden="true" />}<span>{category.name}</span><span className="category-count" aria-hidden="true">{count}</span>
          </button>;
        })}
      </div>
      <div className="catalogue-results-heading">
        <div><h2 id="catalogue-title">{demoCategories.find(category => category.id === filters.category)?.name ?? "Toutes nos saveurs"}</h2>
          <p role="status" aria-atomic="true">{dishes.length} résultat{dishes.length > 1 ? "s" : ""}{filters.query.trim() && <> pour « {filters.query.trim()} »</>}</p>
        </div>
        {active && <button className="button button--text reset-filters" type="button" onClick={reset}><X size={16} aria-hidden="true" /> Réinitialiser les filtres</button>}
      </div>
      {dishes.length ? <div className="dish-grid catalogue-grid">{dishes.map(dish => <DishCard key={dish.id} dish={dish} returnQuery={menuQuery(filters)} />)}</div> :
        <div className="catalogue-empty"><SearchX size={40} strokeWidth={1.4} aria-hidden="true" /><h3>Aucune saveur trouvée pour l’instant.</h3><p>Essayez un autre mot, comme « poulet » ou « riz », ou retirez vos filtres pour retrouver tout le menu.</p><button type="button" className="button button--primary" onClick={reset}>Afficher tout le menu</button></div>}
      <p className="catalogue-footnote">La carte définitive sera partagée avant l’ouverture des commandes.</p>
    </section>
  );
}
