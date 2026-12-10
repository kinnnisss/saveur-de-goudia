"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useDemo } from "@/features/cart/demo-provider";
import { formatPrice } from "@/lib/format";
import type { Dish } from "./types";

export function DishPurchase({ dish }: { dish: Dish }) {
  const { cart, addItem } = useDemo();
  const [requested, setRequested] = useState(1);
  const remaining = Math.max(0, dish.demoLimit - (cart[dish.id] ?? 0));
  const quantity = Math.min(requested, Math.max(1, remaining));
  const soldOut = dish.availability === "sold-out";
  const disabled = soldOut || !remaining;

  return <div className="dish-purchase">
    <div className="purchase-heading"><span id="quantity-label">Quantité</span><span className="small muted">Prix de démonstration</span></div>
    <div className="purchase-row">
      <div className="quantity-control" role="group" aria-labelledby="quantity-label">
        <button className="icon-button" type="button" aria-label="Diminuer la quantité" disabled={disabled || quantity <= 1} onClick={() => setRequested(quantity - 1)}><Minus size={18} aria-hidden="true" /></button>
        <output aria-live="polite" aria-label="Quantité sélectionnée">{quantity}</output>
        <button className="icon-button" type="button" aria-label="Augmenter la quantité" disabled={disabled || quantity >= remaining} onClick={() => setRequested(quantity + 1)}><Plus size={18} aria-hidden="true" /></button>
      </div>
      <button type="button" className="button button--primary purchase-button" disabled={disabled} onClick={() => addItem(dish.id, quantity)} aria-label={disabled ? soldOut ? `${dish.name} : indisponible` : "Limite démo atteinte" : `Ajouter ${quantity} × ${dish.name} au panier démo`}>
        <ShoppingBag size={20} aria-hidden="true" /><span>{soldOut ? "Indisponible" : !remaining ? "Limite atteinte" : "Ajouter au panier démo"}{!disabled && <strong>{formatPrice(dish.price * quantity)}</strong>}</span>
      </button>
    </div>
    <p className="purchase-note" role="status">{soldOut ? "Ce plat est épuisé dans cette démonstration. Découvrez les autres saveurs du menu." : !remaining ? "Vous avez atteint la limite de démonstration pour ce plat." : dish.availability === "limited" ? `Limite démo : ${remaining} article${remaining > 1 ? "s" : ""} supplémentaire${remaining > 1 ? "s" : ""} possible${remaining > 1 ? "s" : ""}.` : "Ajout local uniquement. Aucune commande ni aucun paiement réel."}</p>
    {(cart[dish.id] ?? 0) > 0 && <Link href="/panier" className="button button--text purchase-cart-link">Voir mon panier démo ({cart[dish.id]})</Link>}
  </div>;
}
