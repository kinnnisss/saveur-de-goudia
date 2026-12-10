import { InfoButton } from "@/components/ui/info-button";
import Image from "next/image";
import Link from "next/link";
import { featuredDishes } from "@/features/menu/demo-data";
import { navigation } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-invitation">
          <div><p>De notre famille à votre table</p><h2>Une place pour vous, chez Goudia.</h2></div>
          <Link className="button button--cream" href="/menu">Découvrir nos saveurs</Link>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-name">
              Les Saveurs de <span>Goudia</span>
            </p>
            <p>Un héritage, une passion, des saveurs.</p>
          </div>
          <nav aria-label="Navigation de pied de page">
            <p className="footer-heading">À découvrir</p>
            {navigation.slice(1).map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div>
            <p className="footer-heading">Nous retrouver</p>
            <p>Dakar, Sénégal</p>
            <Link href="/#contact">Informations & contact</Link>
            <span className="footer-note">Coordonnées à venir</span>
          </div>
          <div className="footer-gallery">
            <p className="footer-heading">Un avant-goût de Goudia</p>
            <div>{featuredDishes.map((dish) => <Link key={dish.id} href={`/menu/${dish.id}`} aria-label={`Découvrir ${dish.name}`}><Image src={dish.image} alt="" width={96} height={96} sizes="96px" /></Link>)}</div>
            <span className="footer-note">Visuels illustratifs générés</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Les Saveurs de Goudia · Prototype de démonstration</span>
          <InfoButton
            title="Informations légales à compléter"
            description="Ce prototype de présentation ne prend aucune commande et ne collecte aucune donnée client. Les mentions légales, les conditions de vente et les informations de confidentialité devront être complétées avec les informations réelles avant la mise en ligne."
          >
            Mentions légales — à compléter
          </InfoButton>
        </div>
      </div>
    </footer>
  );
}
