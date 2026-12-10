import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ServiceChoice } from "@/features/service/service-choice";
import { OrderSteps } from "@/features/checkout/order-steps";

export const metadata: Metadata = {
  title: "Votre mode de service — Les Saveurs de Goudia",
  description: "Choisissez la livraison, le retrait ou un repas sur place dans le parcours de démonstration des Saveurs de Goudia.",
};

export default function ServicePage() {
  return (
    <main id="contenu" className="service-page" tabIndex={-1}>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Fil d’Ariane"><ol><li><Link href="/">Accueil</Link></li><li><ChevronRight size={14} aria-hidden="true" /><Link href="/panier">Panier</Link></li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Mode de service</span></li></ol></nav>
        <div className="service-intro">
          <div><h1>À votre façon.</h1><p>Livraison, retrait ou sur place : le même plaisir de savourer la cuisine de Goudia.</p></div>
          <OrderSteps current="service" />
        </div>
        <p className="catalogue-demo service-demo"><strong>Parcours de démonstration.</strong> Aucun envoi de commande ni réservation. Panier et choix effacés au rechargement.</p>
        <ServiceChoice />
      </div>
    </main>
  );
}
