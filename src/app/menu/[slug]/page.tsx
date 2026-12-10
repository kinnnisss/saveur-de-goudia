import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ChevronRight, Info, Utensils } from "lucide-react";
import { availabilityLabels, demoCategories, demoDishes, getDemoDish } from "@/features/menu/demo-data";
import { DishCard } from "@/features/menu/dish-card";
import { DishPurchase } from "@/features/menu/dish-purchase";
import { ReturnToMenu } from "@/features/menu/return-to-menu";
import { formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return demoDishes.map(dish => ({ slug: dish.id })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dish = getDemoDish((await params).slug);
  return { title: dish ? `${dish.name} — Les Saveurs de Goudia` : "Plat introuvable — Les Saveurs de Goudia", description: dish ? `${dish.description} Fiche de démonstration, prix et recette fictifs.` : undefined };
}

export default async function DishPage({ params }: Props) {
  const dish = getDemoDish((await params).slug);
  if (!dish) notFound();
  const category = demoCategories.find(item => item.id === dish.categoryId);
  const related = demoDishes.filter(item => item.id !== dish.id && item.availability !== "sold-out").slice(0, 3);
  return <main id="contenu" className="dish-page" tabIndex={-1}>
    <div className="container">
      <nav className="breadcrumbs" aria-label="Fil d’Ariane"><ol><li><Link href="/">Accueil</Link></li><li><ChevronRight size={14} aria-hidden="true" /><Suspense fallback={<Link href="/menu">Le menu</Link>}><ReturnToMenu /></Suspense></li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{dish.name}</span></li></ol></nav>
      <div className="dish-detail-grid">
        <figure className="dish-detail-figure"><div className="dish-detail-photo"><Image src={dish.image} alt={dish.imageAlt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1440px) 620px, (min-width: 1024px) 46vw, (min-width: 768px) 640px, 90vw" /></div><figcaption>Visuel illustratif généré · Présentation non contractuelle</figcaption></figure>
        <section className="dish-detail-copy" aria-labelledby="dish-title">
          <div className="dish-detail-meta"><Link href={`/menu?categorie=${dish.categoryId}`}>{category?.name}</Link><span className={`availability availability--${dish.availability}`}>{availabilityLabels[dish.availability]}</span></div>
          <h1 id="dish-title">{dish.name}</h1>
          <p className="dish-detail-description">{dish.details}</p>
          <p className="dish-portion"><Utensils size={18} aria-hidden="true" />{dish.portion}</p>
          <div className="dish-detail-price"><strong>{formatPrice(dish.price)}</strong><span>Prix indicatif · portion démo</span></div>
          <DishPurchase key={dish.id} dish={dish} />
          <p className="dish-demo-note"><Info size={18} aria-hidden="true" /><span>Recette, portion, prix et disponibilité fictifs. Cette fiche présente le futur parcours de découverte.</span></p>
        </section>
      </div>
      <section className="dish-composition" aria-labelledby="composition-title">
        <div><h2 id="composition-title">{dish.categoryId === "boissons" ? "Dans ce verre" : "Dans cette assiette"}</h2><p>Une composition illustrative, à confirmer avec la carte définitive.</p></div>
        <div><ul>{dish.composition.map(ingredient => <li key={ingredient}>{ingredient}</li>)}</ul><p className="allergen-note"><strong>Ingrédients et allergènes à confirmer.</strong> Cette liste de démonstration n’est pas exhaustive et ne permet pas de vérifier la présence ou l’absence d’un allergène.</p></div>
      </section>
      <section className="related-dishes" aria-labelledby="related-title"><div className="related-heading"><h2 id="related-title">D’autres saveurs à découvrir.</h2><Link className="button button--text" href="/menu"><ArrowLeft size={18} aria-hidden="true" /> Tout le menu</Link></div><div className="dish-grid">{related.map(item => <DishCard dish={item} key={item.id} />)}</div></section>
    </div>
  </main>;
}
