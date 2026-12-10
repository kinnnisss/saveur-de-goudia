"use client";

import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/features/cart/demo-provider";
import type { Dish } from "./types";

export function AddToCart({ dish }: { dish: Dish }) {
  const { addItem, cart } = useDemo();
  const quantity = cart[dish.id] ?? 0;
  const soldOut = dish.availability === "sold-out";
  const atLimit = quantity >= dish.demoLimit;
  return (
    <Button
      variant="secondary"
      className="add-button"
      disabled={soldOut || atLimit}
      aria-label={
        soldOut
          ? `${dish.name} : épuisé`
          : atLimit
            ? `${dish.name} : limite démo atteinte`
            : `Ajouter ${dish.name} au panier démo`
      }
      onClick={() => addItem(dish.id)}
    >
      {soldOut ? (
        "Indisponible"
      ) : atLimit ? (
        "Limite atteinte"
      ) : (
        <>
          {quantity > 0 ? <Check size={18} /> : <Plus size={18} />} Ajouter
          {quantity > 0 && <span>({quantity})</span>}
        </>
      )}
    </Button>
  );
}
