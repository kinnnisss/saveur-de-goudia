import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BasketView } from "@/features/cart/basket-view";
import { DishCard } from "@/features/menu/dish-card";
import { demoDishes } from "@/features/menu/demo-data";

export const metadata: Metadata = {
  title: "Votre panier — Les Saveurs de Goudia",
  description: "Retrouvez votre sélection, ajustez les quantités et consultez le récapitulatif du panier de démonstration des Saveurs de Goudia.",
};

export default function BasketPage() {
  const suggestions = demoDishes.filter(dish => ["pastels", "bissap"].includes(dish.id));
  return (
    <main id="contenu" className="basket-page" tabIndex={-1}>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Fil d’Ariane"><ol><li><Link href="/">Accueil</Link></li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Panier</span></li></ol></nav>
        <div className="basket-intro"><h1>Votre panier.</h1><p>Retrouvez vos articles et ajustez les quantités à votre envie.</p></div>
        <p className="catalogue-demo basket-demo"><strong>Panier de démonstration.</strong> Prix et disponibilités fictifs. Votre sélection est réinitialisée au rechargement.</p>
        <BasketView />
        <section className="basket-suggestions" aria-labelledby="basket-suggestions-title">
          <div className="basket-suggestions-heading"><h2 id="basket-suggestions-title">Une envie pour accompagner ?</h2><p>Une entrée, une boisson : deux idées pour votre sélection.</p></div>
          <div className="dish-grid">{suggestions.map(dish => <DishCard key={dish.id} dish={dish} />)}</div>
          <p className="basket-suggestions-note">Recettes et portions fictives · Visuels illustratifs générés</p>
        </section>
      </div>
    </main>
  );
}
