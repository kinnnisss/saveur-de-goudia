import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CheckoutView } from "@/features/checkout/checkout-view";
import { OrderSteps } from "@/features/checkout/order-steps";

export const metadata: Metadata = {
  title: "Finalisation en démo — Les Saveurs de Goudia",
  description: "Essayez la finalisation de votre sélection selon le service choisi. Une démonstration locale sans commande ni paiement réel.",
};

export default function CheckoutPage() {
  return <main id="contenu" className="service-page checkout-page" tabIndex={-1}><div className="container">
    <nav className="breadcrumbs" aria-label="Fil d’Ariane"><ol><li><Link href="/">Accueil</Link></li><li><ChevronRight size={14} aria-hidden="true" /><Link href="/panier">Panier</Link></li><li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">Finalisation</span></li></ol></nav>
    <div className="service-intro"><div><h1>Votre repas prend forme.</h1><p>Vérifiez votre sélection et essayez la dernière étape, à votre rythme.</p></div><OrderSteps current="finalisation" /></div>
    <p className="catalogue-demo service-demo"><strong>Finalisation de démonstration.</strong> Utilisez des informations fictives. Elles restent dans ce navigateur et sont effacées au rechargement. Aucun envoi ni paiement.</p>
    <CheckoutView />
  </div></main>;
}
