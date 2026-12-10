"use client";

import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { ArrowLeft, Check, CircleCheck, FlaskConical, Info, ShoppingBag, Utensils } from "lucide-react";
import { useDemo } from "@/features/cart/demo-provider";
import { getCartSummary } from "@/features/cart/cart";
import { getServiceOption, type ServiceMode } from "@/features/service/service-options";
import { checkoutLabels, simulateCheckout, validateCheckout, type CheckoutErrors, type CheckoutField, type CheckoutSimulation } from "./checkout";
import { completeWithExample } from "./demo-data";
import { OrderSummary } from "./order-summary";

function focusTarget(target: HTMLElement | null) {
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start", behavior: "instant" });
}

export function CheckoutView() {
  const { cart, serviceMode } = useDemo();
  const summary = getCartSummary(cart);
  if (!summary.items.length || !serviceMode) {
    const empty = !summary.items.length;
    const Icon = empty ? ShoppingBag : Utensils;
    return <section className="checkout-guard" aria-labelledby="checkout-guard-title"><Icon size={36} strokeWidth={1.4} aria-hidden="true" /><h2 id="checkout-guard-title">{empty ? "Votre panier est encore vide." : "Comment souhaitez-vous savourer votre repas ?"}</h2><p>{empty ? "Ajoutez un plat pour essayer la finalisation de commande." : "Choisissez la livraison, le retrait ou le service sur place pour afficher les informations adaptées."}</p><Link href={empty ? "/menu" : "/commande/service"} className="button button--primary">{empty ? "Découvrir le menu" : "Choisir mon mode de service"}</Link></section>;
  }
  // Changing a service or the basket invalidates a completed simulation, not the draft.
  return <CheckoutForm key={JSON.stringify([serviceMode, cart])} mode={serviceMode} />;
}

function CheckoutForm({ mode }: { mode: ServiceMode }) {
  const { cart, checkoutDraft: draft, setCheckoutDraft } = useDemo();
  const summary = getCartSummary(cart);
  const service = getServiceOption(mode)!;
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");
  const [completed, setCompleted] = useState<CheckoutSimulation | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef<HTMLHeadingElement>(null);
  const invalidFields = (Object.keys(errors) as CheckoutField[]).filter(key => errors[key]);

  function change(field: CheckoutField, value: string) {
    const next = { ...draft, [field]: value };
    setCheckoutDraft(next);
    if (errors[field]) setErrors(current => {
      const updated = { ...current };
      const error = validateCheckout(next, mode)[field];
      if (error) updated[field] = error; else delete updated[field];
      return updated;
    });
  }

  function blur(field: CheckoutField) {
    if (!draft[field].trim() && !submitted) return;
    const error = validateCheckout(draft, mode)[field];
    setErrors(current => {
      const next = { ...current };
      if (error) next[field] = error; else delete next[field];
      return next;
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const result = simulateCheckout(cart, mode, draft);
    if (!result.ok) {
      setErrors(result.errors);
      requestAnimationFrame(() => focusTarget(errorRef.current));
      return;
    }
    setErrors({});
    setCompleted(result.simulation);
    requestAnimationFrame(() => focusTarget(completeRef.current));
  }

  function fillExample() {
    const next = completeWithExample(draft, mode);
    setCheckoutDraft(next);
    if (submitted) setErrors(validateCheckout(next, mode)); else setErrors({});
    setNotice("Les champs vides ont été complétés avec des informations fictives. Vos saisies existantes ont été conservées.");
  }

  function field(id: CheckoutField, options: { hint?: string; multiline?: boolean; required?: boolean; maxLength: number; autoComplete?: string; inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"]; type?: string }) {
    const error = errors[id];
    const props = {
      id: `checkout-${id}`, name: id, value: draft[id], required: options.required,
      maxLength: options.maxLength, autoComplete: options.autoComplete ?? "off",
      "aria-invalid": error ? true as const : undefined,
      "aria-describedby": [options.hint ? `checkout-${id}-hint` : null, error ? `checkout-${id}-error` : null].filter(Boolean).join(" ") || undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(id, event.target.value),
      onBlur: () => blur(id),
    };
    return <div className="checkout-field" key={id}><label htmlFor={props.id}>{checkoutLabels[id]}{!options.required && <span> (facultatif)</span>}</label>{options.multiline ? <textarea {...props} rows={3} /> : <input {...props} type={options.type ?? "text"} inputMode={options.inputMode} />}{options.hint && <p id={`checkout-${id}-hint`} className="checkout-hint">{options.hint}</p>}{error && <p id={`checkout-${id}-error`} className="checkout-field-error">{error}</p>}</div>;
  }

  if (completed) return <div className="checkout-layout checkout-result">
    <section className="checkout-complete" aria-labelledby="checkout-complete-title">
      <span className="checkout-complete-icon"><CircleCheck size={36} strokeWidth={1.5} aria-hidden="true" /></span>
      <h2 id="checkout-complete-title" ref={completeRef} tabIndex={-1}>Votre essai est terminé.</h2>
      <p className="checkout-complete-lead">Aucune commande envoyée, aucun paiement effectué.</p>
      <p>Vous avez testé le parcours <strong>{service.name.toLowerCase()}</strong>. Le restaurant n’a reçu aucune information et aucune table n’a été réservée.</p>
      <h3>Les informations de votre essai</h3>
      <dl className="checkout-result-details">
        <div><dt>Nom</dt><dd>{completed.name}</dd></div><div><dt>Téléphone</dt><dd>{completed.phone}</dd></div>
        {completed.district && <div><dt>Quartier ou commune</dt><dd>{completed.district}</dd></div>}
        {completed.address && <div><dt>Adresse de livraison</dt><dd>{completed.address}</dd></div>}
        {completed.guests !== undefined && <div><dt>Nombre de personnes</dt><dd>{completed.guests}</dd></div>}
        {completed.note && <div><dt>Votre précision</dt><dd>{completed.note}</dd></div>}
      </dl>
      <div className="checkout-conditions"><Info size={19} aria-hidden="true" /><p>{service.notice} Les frais et conditions restent à confirmer.</p></div>
      <button type="button" className="button button--secondary" onClick={() => { setCompleted(null); setSubmitted(false); requestAnimationFrame(() => focusTarget(document.getElementById("checkout-name"))); }}>Reprendre le formulaire</button>
      <p className="checkout-hint">Votre panier est conservé. Les informations de cet essai disparaîtront au rechargement.</p>
    </section>
    <OrderSummary summary={completed.summary} serviceName={service.name} completed><Link href="/menu" className="button button--primary service-submit">Retour au menu</Link><Link href="/panier" className="button button--text checkout-return-basket">Revoir mon panier</Link></OrderSummary>
  </div>;

  return <form className="checkout-layout" noValidate onSubmit={submit}>
    <div className="checkout-form-column">
      <div className="checkout-mode"><div><Check size={20} aria-hidden="true" /><span>Votre choix<strong>{service.name}</strong></span></div><Link href="/commande/service" className="button button--text">Modifier le service</Link></div>
      {invalidFields.length > 0 && <div className="checkout-errors" ref={errorRef} tabIndex={-1} role="alert" aria-labelledby="checkout-errors-title"><h2 id="checkout-errors-title">Quelques informations à corriger</h2><ul>{invalidFields.map(key => <li key={key}><a href={`#checkout-${key}`} onClick={event => { event.preventDefault(); focusTarget(document.getElementById(`checkout-${key}`)); }}>{checkoutLabels[key]} : {errors[key]}</a></li>)}</ul></div>}
      <div className="checkout-form-panel">
        <div className="checkout-form-heading"><h2>Vos informations</h2><p>Utilisez des informations fictives pour cet essai. Tous les champs sont requis, sauf mention « facultatif ».</p><button className="button button--secondary checkout-example" type="button" onClick={fillExample}><FlaskConical size={18} aria-hidden="true" /> Essayer avec un exemple</button><p className="checkout-hint">L’exemple complète uniquement les champs vides.</p><p className="checkout-example-notice" role="status" aria-live="polite">{notice}</p></div>
        <fieldset className="checkout-fieldset"><legend>Pour vous joindre</legend><div className="checkout-fields-grid">{field("name", { required: true, maxLength: 80, autoComplete: "name" })}{field("phone", { required: true, maxLength: 30, type: "tel", inputMode: "tel", autoComplete: "tel", hint: "De 9 à 15 chiffres, indicatif accepté." })}</div></fieldset>
        <fieldset className="checkout-fieldset"><legend>{mode === "delivery" ? "Votre livraison" : mode === "pickup" ? "Votre retrait" : "Votre repas sur place"}</legend>
          {mode === "delivery" && <div className="checkout-fields-grid checkout-fields-grid--single">{field("district", { required: true, maxLength: 100, autoComplete: "address-level2" })}{field("address", { required: true, maxLength: 240, multiline: true, autoComplete: "street-address", hint: "Précisez la rue, le bâtiment et un repère utile." })}</div>}
          {mode === "pickup" && <p className="checkout-section-copy">Le repas sera à récupérer au nom indiqué ci-dessus. Aucun déplacement ni retrait n’est à prévoir dans cette démonstration.</p>}
          {mode === "dine-in" && field("guests", { required: true, maxLength: 2, inputMode: "numeric", hint: "Une indication pour votre repas, sans réservation de table." })}
          <dl className="checkout-practical">{service.conditions.map(condition => <div key={condition.label}><dt>{condition.label}</dt><dd>{condition.value}</dd></div>)}</dl>
          <p className="checkout-hint">{service.notice}</p>
        </fieldset>
        <div className="checkout-note-field">{field("note", { maxLength: 500, multiline: true, hint: "Une indication utile à votre repas ou à son retrait. 500 caractères maximum." })}</div>
        <section className="checkout-payment" aria-labelledby="checkout-payment-title"><Info size={22} aria-hidden="true" /><div><h3 id="checkout-payment-title">Aucun paiement dans cette démo</h3><p>Aucune information bancaire n’est demandée. Les moyens de paiement seront précisés avant l’ouverture des commandes.</p></div></section>
      </div>
      <Link href="/commande/service" className="button button--text service-back"><ArrowLeft size={18} aria-hidden="true" /> Retour au choix du service</Link>
    </div>
    <OrderSummary summary={summary} serviceName={service.name}><button type="submit" className="button button--primary service-submit">Simuler la finalisation</button><p className="service-save-note">Crée un récapitulatif d’essai sur cet écran. Aucune commande, réservation ou préparation n’est lancée.</p></OrderSummary>
  </form>;
}
