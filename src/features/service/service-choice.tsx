"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Bike, Info, ShoppingBag, Store, Utensils } from "lucide-react";
import { useDemo } from "@/features/cart/demo-provider";
import { getCartSummary } from "@/features/cart/cart";
import { formatPrice } from "@/lib/format";
import { getServiceOption, serviceOptions, type ServiceMode } from "./service-options";

const serviceIcons = { delivery: Bike, pickup: Store, "dine-in": Utensils };

export function ServiceChoice() {
  const { cart, serviceMode, chooseService } = useDemo();
  const { items, count, total } = getCartSummary(cart);
  const [draft, setDraft] = useState<ServiceMode | null>(serviceMode);
  const [error, setError] = useState(false);
  const firstRadio = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const selected = getServiceOption(draft);

  function saveChoice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) return;
    if (!draft) {
      setError(true);
      firstRadio.current?.focus();
      return;
    }
    chooseService(draft);
    router.push("/commande/finalisation");
  }

  return (
    <form className="service-layout" onSubmit={saveChoice} noValidate>
      <div className="service-options-column">
        <fieldset className="service-fieldset" aria-invalid={error || undefined} aria-describedby={error ? "service-help service-error" : "service-help"}>
          <legend>Votre mode de service</legend>
          <p id="service-help" className="service-help">Un choix, modifiable à tout moment.</p>
          <p id="service-error" className="service-error" role="alert">{error && "Choisissez la livraison, le retrait ou le service sur place pour enregistrer votre préférence."}</p>
          <div className="service-options">
            {serviceOptions.map((option, index) => {
              const Icon = serviceIcons[option.id];
              const active = draft === option.id;
              return (
                <label className="service-option" key={option.id} data-selected={active}>
                  <span className="service-option-icon"><Icon size={26} strokeWidth={1.5} aria-hidden="true" /></span>
                  <span className="service-option-copy">
                    <span className="service-option-title" id={`service-label-${option.id}`}>{option.name}</span>
                    <span className="service-option-description" id={`service-description-${option.id}`}>{option.description}</span>
                  </span>
                  <span className="service-radio-target">
                    <input
                      type="radio"
                      name="service"
                      value={option.id}
                      checked={active}
                      required
                      aria-labelledby={`service-label-${option.id}`}
                      aria-describedby={`service-description-${option.id}${error ? " service-error" : ""}`}
                      ref={index === 0 ? firstRadio : undefined}
                      onChange={() => { setDraft(option.id); setError(false); }}
                    />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {selected ? (
          <section className="service-details" aria-labelledby="service-detail-title">
            <h2 id="service-detail-title">{selected.detailTitle}</h2>
            <p>{selected.detail}</p>
            <dl>{selected.conditions.map(condition => <div key={condition.label}><dt>{condition.label}</dt><dd>{condition.value}</dd></div>)}</dl>
            <p className="service-detail-notice"><Info size={18} aria-hidden="true" />{selected.notice}</p>
          </section>
        ) : (
          <div className="service-before-choice"><Info size={20} aria-hidden="true" /><p>Les informations utiles à votre choix apparaîtront ici. Les frais, horaires et conditions restent à confirmer.</p></div>
        )}
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{selected ? `${selected.name} sélectionné. Les informations de ce mode sont affichées sous les choix. Continuez pour conserver ce choix et passer à la finalisation.` : ""}</p>
        <Link href="/panier" className="button button--text service-back"><ArrowLeft size={18} aria-hidden="true" /> Retour au panier</Link>
      </div>

      <aside className="service-summary" aria-labelledby="service-summary-title">
        <div className="service-summary-heading"><h2 id="service-summary-title">Votre repas</h2><span>{count} article{count > 1 ? "s" : ""}</span></div>
        {items.length ? (
          <>
            <ul className="service-meal-list">
              {items.map(({ dish, quantity }) => (
                <li key={dish.id}>
                  <Image src={dish.image} alt="" width={48} height={56} sizes="48px" />
                  <div><span className="service-meal-name">{dish.name}</span><span className="service-meal-quantity">Quantité : {quantity}</span></div>
                  <strong>{formatPrice(dish.price * quantity)}</strong>
                </li>
              ))}
            </ul>
            <Link href="/panier" className="button button--text service-edit-basket">Modifier les articles</Link>
            <dl className="service-summary-facts">
              <div><dt>Mode de service</dt><dd>{selected?.name ?? "À choisir"}</dd></div>
              <div><dt>Frais éventuels</dt><dd>À confirmer</dd></div>
            </dl>
            <div className="service-total"><span>Total des articles</span><strong>{formatPrice(total)}</strong></div>
            <p className="service-total-note">Prix fictifs, hors frais éventuels.</p>
            <button className="button button--primary service-submit" type="submit">Continuer vers la finalisation</button>
            <p className="service-save-note">Votre choix sera conservé pour l’étape suivante. Aucune commande n’est envoyée.</p>
          </>
        ) : (
          <div className="service-empty">
            <ShoppingBag size={32} strokeWidth={1.5} aria-hidden="true" />
            <h3>Votre panier est vide.</h3>
            <p>Ajoutez un plat pour enregistrer un mode de service.</p>
            <Link href="/menu" className="button button--primary">Découvrir le menu</Link>
          </div>
        )}
      </aside>
    </form>
  );
}
