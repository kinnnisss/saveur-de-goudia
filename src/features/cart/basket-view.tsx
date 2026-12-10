"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Info, Minus, Plus, ShoppingBag, Trash2, Undo2 } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { useDemo } from "./demo-provider";
import { getServiceOption } from "@/features/service/service-options";
import { cartReducer, getCartSummary, type CartAction, type CartState } from "./cart";

interface UndoSelection {
  items: CartState;
  message: string;
}

export function BasketView() {
  const { cart, changeCart, serviceMode } = useDemo();
  const service = getServiceOption(serviceMode);
  const { items, count, total } = getCartSummary(cart);
  const [undo, setUndo] = useState<UndoSelection | null>(null);
  const [feedback, setFeedback] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const itemLinks = useRef(new Map<string, HTMLAnchorElement>());
  const serviceRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!serviceMode || window.location.hash !== "#basket-service") return;
    // Next scrolls to the fragment; explicitly move keyboard focus to the saved choice.
    const frame = requestAnimationFrame(() => serviceRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [serviceMode]);

  function focusSelection(id?: string) {
    requestAnimationFrame(() => {
      const target = id ? itemLinks.current.get(id) : headingRef.current;
      (target ?? headingRef.current)?.focus();
    });
  }

  function changeQuantity(id: string, direction: "add" | "remove") {
    const action: CartAction = { type: direction, id };
    const next = getCartSummary(cartReducer(cart, action));
    const item = next.items.find(entry => entry.dish.id === id);
    changeCart(action);
    if (item) setFeedback(`${item.dish.name} : quantité ${item.quantity}. Total des articles : ${formatPrice(next.total)}.`);
  }

  function removeItem(id: string) {
    const index = items.findIndex(item => item.dish.id === id);
    const item = items[index];
    if (!item) return;
    const message = `${item.dish.name} retiré du panier.`;
    setUndo({ items: { [id]: item.quantity }, message });
    setFeedback(`${message} Vous pouvez annuler cette suppression.`);
    changeCart({ type: "delete", id });
    focusSelection((items[index + 1] ?? items[index - 1])?.dish.id);
  }

  function clearCart() {
    setUndo({ items: cart, message: "Votre panier a été vidé." });
    setFeedback("Votre panier a été vidé. Vous pouvez annuler cette action.");
    changeCart({ type: "clear" });
    focusSelection();
  }

  function restoreSelection() {
    if (!undo) return;
    changeCart({ type: "restore", items: undo.items });
    setFeedback("Votre sélection a été restaurée, dans la limite des quantités de démonstration.");
    focusSelection(Object.keys(undo.items)[0]);
    setUndo(null);
  }

  return (
    <div className="basket-content">
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{feedback}</p>
      {undo && (
        <div className="basket-undo">
          <div><Check size={20} aria-hidden="true" /><p>{undo.message}</p></div>
          <button type="button" className="button button--text" onClick={restoreSelection}>
            <Undo2 size={18} aria-hidden="true" /> Annuler
          </button>
        </div>
      )}

      {items.length ? (
        <div className="basket-layout">
          <section className="basket-selection" aria-labelledby="basket-selection-title">
            <div className="basket-selection-heading">
              <h2 id="basket-selection-title" ref={headingRef} tabIndex={-1}>Votre sélection</h2>
              <span>{count} article{count > 1 ? "s" : ""}</span>
            </div>
            <ul className="basket-lines">
              {items.map(({ dish, quantity }) => (
                <li className="basket-line" key={dish.id}>
                  <Link href={`/menu/${dish.id}`} className="basket-photo" tabIndex={-1} aria-hidden="true">
                    <Image src={dish.image} alt="" width={128} height={128} sizes="(min-width: 640px) 112px, 80px" />
                  </Link>
                  <div className="basket-item-info">
                    <div className="basket-item-heading">
                      <h3>
                        <Link href={`/menu/${dish.id}`} ref={node => { if (node) itemLinks.current.set(dish.id, node); else itemLinks.current.delete(dish.id); }}>{dish.name}</Link>
                      </h3>
                      <button type="button" className="icon-button basket-remove" aria-label={`Supprimer ${dish.name} du panier`} onClick={() => removeItem(dish.id)}><Trash2 size={18} aria-hidden="true" /></button>
                    </div>
                    <p className="basket-portion">{dish.portion}</p>
                    <p className="basket-unit-price">{formatPrice(dish.price)} <span>l’unité</span></p>
                  </div>
                  <div className="basket-item-controls">
                    <div>
                      <div className="quantity-control" role="group" aria-label={`Quantité de ${dish.name}`}>
                        <button type="button" className="icon-button" aria-label={`Diminuer la quantité de ${dish.name}`} disabled={quantity <= 1} onClick={() => changeQuantity(dish.id, "remove")}><Minus size={18} aria-hidden="true" /></button>
                        <output aria-label={`Quantité de ${dish.name} : ${quantity}`}>{quantity}</output>
                        <button type="button" className="icon-button" aria-label={`Augmenter la quantité de ${dish.name}`} disabled={quantity >= dish.demoLimit} onClick={() => changeQuantity(dish.id, "add")}><Plus size={18} aria-hidden="true" /></button>
                      </div>
                      {quantity >= dish.demoLimit && <p className="basket-limit">Limite démo atteinte</p>}
                    </div>
                    <p className="basket-line-total"><span>Total</span><strong>{formatPrice(dish.price * quantity)}</strong></p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="basket-list-actions">
              <Link href="/menu" className="button button--text"><ArrowLeft size={18} aria-hidden="true" /> Retour au menu</Link>
              <button type="button" className="button button--text" onClick={clearCart}><Trash2 size={18} aria-hidden="true" /> Vider le panier</button>
            </div>
          </section>

          <aside className="basket-summary" aria-labelledby="basket-summary-title">
            <h2 id="basket-summary-title">Votre récapitulatif</h2>
            <dl className="basket-breakdown">
              <div><dt>Articles ({count})</dt><dd>{formatPrice(total)}</dd></div>
              <div><dt>Frais éventuels</dt><dd>À confirmer</dd></div>
            </dl>
            <div className="basket-grand-total"><span>Total des articles</span><strong>{formatPrice(total)}</strong></div>
            <p className="basket-total-note">Montant indicatif, hors frais éventuels.</p>
            {service && <section className="basket-service-choice" id="basket-service" ref={serviceRef} tabIndex={-1} aria-labelledby="basket-service-title"><h3 id="basket-service-title">Mode de service enregistré</h3><p><Check size={18} aria-hidden="true" />{service.name}</p><span>Préférence de démonstration. Conditions à confirmer.</span><Link href="/commande/service" className="button button--text">Modifier mon mode de service</Link></section>}
            <Link href={service ? "/commande/finalisation" : "/commande/service"} className="button button--primary basket-continue">{service ? "Finaliser en mode démo" : "Choisir mon mode de service"}</Link>
            <div className="basket-checkout-note"><Info size={19} aria-hidden="true" /><p><strong>Les commandes ne sont pas encore ouvertes.</strong> Aucun paiement ni commande réelle dans cette démonstration.</p></div>
          </aside>
        </div>
      ) : (
        <section className="basket-empty-state" aria-labelledby="basket-empty-title">
          <div className="basket-empty-icon"><ShoppingBag size={40} strokeWidth={1.3} aria-hidden="true" /></div>
          <h2 id="basket-empty-title" ref={headingRef} tabIndex={-1}>Votre prochaine découverte vous attend.</h2>
          <p>Votre panier est vide. Explorez le menu et ajoutez les saveurs qui vous font envie.</p>
          <Link href="/menu" className="button button--primary">Découvrir le menu</Link>
        </section>
      )}
    </div>
  );
}
