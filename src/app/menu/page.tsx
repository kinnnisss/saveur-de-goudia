import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { MenuCatalogue } from "@/features/menu/menu-catalogue";

export const metadata: Metadata = {
  title: "Le menu — Les Saveurs de Goudia",
  description: "Explorez le menu de démonstration des Saveurs de Goudia : plats, grillades, entrées et boissons. Prix et disponibilités illustratifs.",
};

export default function MenuPage() {
  return <main id="contenu" className="menu-page" tabIndex={-1}>
    <div className="container">
      <nav className="breadcrumbs" aria-label="Fil d’Ariane"><ol><li><Link href="/">Accueil</Link></li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Le menu</span></li></ol></nav>
      <section className="menu-intro" aria-labelledby="menu-page-title">
        <div><h1 id="menu-page-title">Le menu de Goudia.</h1><p>Des recettes qui rassemblent, des saveurs à découvrir. Trouvez votre envie du moment.</p></div>
        <figure className="menu-intro-photo"><Image src="/images/goudia-hero.webp" alt="Illustration générée : un plat de thiéboudienne aux légumes." fill sizes="(min-width: 1024px) 360px, 1px" /><figcaption>Le goût du partage.</figcaption></figure>
      </section>
      <p className="catalogue-demo"><strong>Menu de démonstration.</strong> Recettes, prix et disponibilités fictifs. Visuels générés. Aucune commande réelle.</p>
      <Suspense fallback={<div className="catalogue-loading" role="status">Chargement du menu…</div>}><MenuCatalogue /></Suspense>
    </div>
  </main>;
}
