import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  ShoppingBag,
  Truck,
  Utensils,
} from "lucide-react";
import { InfoButton } from "@/components/ui/info-button";
import { DishCard } from "@/features/menu/dish-card";
import { demoCategories, featuredDishes } from "@/features/menu/demo-data";
import { customerReviews, demoPlans } from "./demo-data";

const services = [
  {
    title: "Sur place",
    text: "Le plaisir de se retrouver",
    href: "#contact",
    icon: Utensils,
  },
  {
    title: "À emporter",
    text: "Un peu de Goudia chez vous",
    href: "/menu",
    icon: ShoppingBag,
  },
  {
    title: "Livraison",
    text: "Nos saveurs, jusqu’à vous",
    href: "/menu",
    icon: Truck,
  },
  {
    title: "Abonnements",
    text: "Le goût des bons rendez-vous",
    href: "#formules",
    icon: CalendarDays,
  },
] as const;

export function HomePage() {
  return (
    <main id="contenu" tabIndex={-1}>
      <section id="accueil" className="hero" aria-labelledby="hero-title">
        <div className="hero-image">
          <Image
            src="/images/goudia-hero.webp"
            alt="Illustration générée : un généreux plat de thiéboudienne à partager, présenté sur une table aux tons chocolat."
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
          />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">De notre famille à votre table</p>
            <h1 id="hero-title">
              <span>Des saveurs</span>
              <span>qui racontent</span>
              <em>une histoire.</em>
            </h1>
            <p className="hero-description">
              Des recettes transmises, une passion familiale et le plaisir de
              vous réunir autour d’un bon repas.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" href="/menu">
                Découvrir le menu
              </Link>
              <a className="button button--outline-light" href="#histoire">
                Entrer dans notre univers
              </a>
            </div>
            <p className="hero-demo">
              Site de démonstration · Aucune commande réelle<br />Visuels illustratifs générés
            </p>
          </div>
          <p className="hero-photo-note">La cuisine qui nous rassemble.<span>Visuel illustratif généré</span></p>
        </div>
      </section>

      <section className="services" aria-label="Nos quatre services">
        <div className="container services-grid">
          {services.map(({ title, text, href, icon: Icon }) => (
            <Link className="service" href={href} key={title}>
              <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="histoire"
        className="story-section"
        aria-labelledby="story-title"
      >
        <div className="container story-grid">
          <figure className="story-figure">
            <div className="story-collage">
              <div className="story-image image-zoom">
                <Image
                  src="/images/savoir-faire.webp"
                  alt="Illustration générée : des mains remuent une marmite, une évocation des gestes transmis en famille."
                  fill
                  sizes="(min-width: 1440px) 480px, (min-width: 1024px) 35vw, (min-width: 640px) 352px, 70vw"
                />
              </div>
              <div className="story-detail-image image-zoom">
                <Image src="/images/yassa.webp" alt="Illustration générée : une assiette de yassa poulet, des oignons confits et du riz." fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 251px, 52vw" />
              </div>
              <p className="story-photo-signature">De génération<br />en génération.</p>
            </div>
            <figcaption>
              Une évocation de la transmission · Visuel généré
            </figcaption>
          </figure>
          <div className="story-copy">
            <p className="section-kicker">Bienvenue chez Goudia</p>
            <h2 id="story-title">Tout commence par une histoire de famille.</h2>
            <p>
              Il y a des saveurs qui nous ramènent autour d’une table. Des
              gestes que l’on observe, que l’on apprend, puis que l’on transmet.
            </p>
            <p>
              Les Saveurs de Goudia est né de cette envie : faire vivre le
              savoir-faire familial et partager la richesse du patrimoine
              culinaire sénégalais, avec un regard ouvert sur le monde.
            </p>
            <details className="story-details">
              <summary>En savoir plus sur notre histoire</summary>
              <p>
                Notre mission est de valoriser cette cuisine de transmission et
                de la faire découvrir, à Dakar comme au-delà. Le récit détaillé
                de la famille sera partagé ici avec ses mots et ses
                photographies.
              </p>
            </details>
            <p className="story-signature">Le goût se partage. L’histoire continue.</p>
          </div>
        </div>
      </section>

      <section
        id="menu"
        className="section menu-section"
        aria-labelledby="menu-title"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Le menu du jour</p>
              <h2 id="menu-title">À table aujourd’hui.</h2>
            </div>
            <p>
              Des plats généreux.
              <br />
              Le plaisir de bien manger.
            </p>
          </div>
          <p className="demo-note menu-demo">
            <span className="demo-label">Menu de démonstration</span> Plats,
            prix et disponibilités fictifs. Visuels générés. Aucune commande
            réelle.
          </p>
          <div className="dish-grid">
            {featuredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
          <p className="menu-footnote">
            Un aperçu de notre futur menu. Les recettes et tarifs définitifs
            seront confirmés avant l’ouverture des commandes.
          </p>
          <div className="menu-more"><Link href="/menu" className="button button--primary">Voir tout le menu</Link></div>
        </div>
      </section>

      <section
        className="section categories-section"
        aria-labelledby="categories-title"
      >
        <div className="container categories-layout">
          <div className="categories-heading">
            <h2 id="categories-title">
              Explorez <br />
              nos saveurs.
            </h2>
            <p>
              À chaque envie, <br />
              sa découverte.
            </p>
            <span className="small muted">Catégories illustratives</span>
          </div>
          <ul className="category-list">
            {demoCategories.map((category) => (
              <li key={category.id}>
                <Link
                  className="category"
                  href={`/menu?categorie=${category.id}`}
                >
                  <span className="category-image image-zoom">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 160px, 128px"
                    />
                  </span>
                  <span>{category.name}</span>
                  <span className="category-hint">Explorer le menu</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="formules"
        className="section plans-section"
        aria-labelledby="plans-title"
      >
        <div className="container">
          <div className="plans-feature">
            <div className="plans-feature-copy">
              <p className="section-kicker">Les abonnements repas</p>
              <h2 id="plans-title">Bien manger, chaque jour.</h2>
              <p>Retrouver les saveurs de Goudia au fil de la semaine. Pour soi, pour sa famille, pour le plaisir de partager.</p>
              <p className="plans-feature-note">Un projet à construire autour de vos habitudes.</p>
            </div>
            <figure className="plans-feature-image">
              <Image src="/images/mafe.webp" alt="Illustration générée : un mafé généreux accompagné de riz." fill sizes="(min-width: 1024px) 600px, (min-width: 768px) 45vw, 90vw" />
              <figcaption>Le plaisir d’un bon repas.<span>Visuel illustratif généré</span></figcaption>
            </figure>
          </div>
          <p className="plans-intro">
            Trois pistes de formules, à construire autour de vos habitudes.
            Noms, contenus, tarifs et conditions restent à confirmer.
          </p>
          <div className="plans-grid">
            {demoPlans.map((plan) => (
              <article className="plan" key={plan.name}>
                <span className="plan-state">En préparation</span>
                <h3>{plan.name}</h3>
                <p className="plan-rhythm">{plan.rhythm}</p>
                <p>{plan.description}</p>
                <InfoButton
                  title={`${plan.name} — en préparation`}
                  description="Cette formule est une piste de présentation. Son nom commercial, son contenu, ses tarifs et ses conditions doivent encore être validés. Aucune souscription ni réservation n’est proposée à ce stade."
                >
                  Découvrir le projet de formule
                </InfoButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      {customerReviews.length > 0 && (
        <section className="section" aria-labelledby="reviews-title">
          <div className="container">
            <h2 id="reviews-title">À votre table.</h2>
            {customerReviews.map((review) => (
              <figure key={review.author}>
                <blockquote>{review.text}</blockquote>
                <figcaption>{review.author}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-title"
      >
        <div className="container contact-grid">
          <div>
            <p className="section-kicker">Retrouvons-nous</p>
            <h2 id="contact-title">On vous attend.</h2>
            <p>
              Un repas, une rencontre,
              <br />
              un moment à partager.
            </p>
          </div>
          <div className="contact-info">
            <MapPin size={28} strokeWidth={1.4} aria-hidden="true" />
            <h3>Dakar, Sénégal</h3>
            <p>
              Notre adresse exacte, nos horaires et nos coordonnées seront
              publiés ici dès leur confirmation.
            </p>
            <p className="contact-note">
              Les informations pratiques arrivent bientôt.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
