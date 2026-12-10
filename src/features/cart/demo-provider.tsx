"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { formatPrice } from "@/lib/format";
import { demoDishes } from "@/features/menu/demo-data";
import type { ServiceMode } from "@/features/service/service-options";
import { emptyCheckoutDraft, type CheckoutDraft } from "@/features/checkout/checkout";
import { cartReducer, getCartSummary, type CartAction, type CartState } from "./cart";

type Panel = "cart" | "menu" | { title: string; description: string } | null;
interface DemoContextValue {
  cart: CartState;
  count: number;
  panel: Panel;
  openPanel: (panel: Panel) => void;
  addItem: (id: string, quantity?: number) => void;
  changeCart: (action: CartAction) => void;
  serviceMode: ServiceMode | null;
  chooseService: (mode: ServiceMode) => void;
  checkoutDraft: CheckoutDraft;
  setCheckoutDraft: Dispatch<SetStateAction<CheckoutDraft>>;
}
const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoProvider manquant");
  return context;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, {});
  const [serviceMode, chooseService] = useState<ServiceMode | null>(null);
  const [checkoutDraft, setCheckoutDraft] = useState<CheckoutDraft>(emptyCheckoutDraft);
  const [panel, openPanel] = useState<Panel>(null);
  const [notice, setNotice] = useState<{
    text: string;
    version: number;
  } | null>(null);
  const summary = getCartSummary(cart);
  const close = useCallback(() => openPanel(null), []);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function addItem(id: string, amount = 1) {
    const dish = demoDishes.find((item) => item.id === id);
    if (!dish || dish.availability === "sold-out" || !Number.isInteger(amount) || amount < 1) return;
    const quantity = cart[id] ?? 0;
    const added = Math.min(amount, Math.max(0, dish.demoLimit - quantity));
    dispatch({ type: "add", id, quantity: amount });
    setNotice((current) => ({
      text:
        quantity >= dish.demoLimit
          ? "Limite de démonstration atteinte."
          : added === 1 ? `${dish.name} ajouté au panier démo.` : `${added} × ${dish.name} ajoutés au panier démo.`,
      version: (current?.version ?? 0) + 1,
    }));
  }

  const title =
    panel === "cart"
      ? "Votre panier démo"
      : panel === "menu"
        ? "Bienvenue chez Goudia"
        : (panel?.title ?? "");

  return (
    <DemoContext.Provider
      value={{ cart, count: summary.count, panel, openPanel, addItem, changeCart: dispatch, serviceMode, chooseService, checkoutDraft, setCheckoutDraft }}
    >
      {children}
      <div
        className="toast-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {notice && (
          <div className="toast" key={notice.version}>
            <span>{notice.text}</span>
            <button
              className="icon-button"
              aria-label="Fermer la notification"
              onClick={() => setNotice(null)}
            >
              <X size={18} />
            </button>
          </div>
        )}
      </div>
      <MobileNavigation open={panel === "menu"} onClose={close} />
      <Dialog
        open={panel !== null && panel !== "menu"}
        title={title}
        onClose={close}
        drawer={panel === "cart"}
      >
        {typeof panel === "object" && panel && (
          <div className="info-content">
            <p>{panel.description}</p>
            <Button onClick={close}>J’ai compris</Button>
          </div>
        )}
        {panel === "cart" && (
          <div className="cart-content">
            <p className="demo-note">
              Démonstration uniquement. Aucun paiement ni commande réelle. Ce
              panier est réinitialisé au rechargement.
            </p>
            {summary.items.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag size={40} strokeWidth={1.3} />
                <h3>Une envie de saveurs ?</h3>
                <p>Ajoutez un plat pour essayer le panier.</p>
                <Link
                  href="/menu"
                  className="button button--primary"
                  onClick={close}
                >
                  Découvrir le menu
                </Link>
                <Link href="/panier" className="button button--text" onClick={close}>
                  Voir le panier complet
                </Link>
              </div>
            ) : (
              <>
                <ul className="cart-items">
                  {summary.items.map(({ dish, quantity }) => (
                    <li key={dish.id} className="cart-item">
                      <Image
                        src={dish.image}
                        alt=""
                        width={80}
                        height={80}
                        className="cart-image"
                      />
                      <div className="cart-item-details">
                        <h3>{dish.name}</h3>
                        <p>{formatPrice(dish.price)}</p>
                        <div className="quantity-control">
                          <button
                            className="icon-button"
                            aria-label={`Retirer une portion de ${dish.name}`}
                            onClick={() =>
                              dispatch({ type: "remove", id: dish.id })
                            }
                          >
                            <Minus size={16} />
                          </button>
                          <span
                            aria-label={`${quantity} portion${quantity > 1 ? "s" : ""}`}
                          >
                            {quantity}
                          </span>
                          <button
                            className="icon-button"
                            aria-label={`Ajouter une portion de ${dish.name}`}
                            disabled={quantity >= dish.demoLimit}
                            onClick={() =>
                              dispatch({ type: "add", id: dish.id })
                            }
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="icon-button remove-item"
                        aria-label={`Supprimer ${dish.name} du panier`}
                        onClick={() =>
                          dispatch({ type: "delete", id: dish.id })
                        }
                      >
                        <Trash2 size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="cart-total" aria-live="polite">
                  <span>Total indicatif</span>
                  <strong>{formatPrice(summary.total)}</strong>
                </div>
                <p className="small muted">
                  Prix fictifs. Les frais et conditions de service restent à confirmer.
                </p>
                <div className="cart-actions">
                  <Link href="/panier" className="button button--primary" onClick={close}>
                    Voir le panier complet
                  </Link>
                  <Link
                    href="/menu"
                    className="button button--secondary"
                    onClick={close}
                  >
                    Continuer à découvrir
                  </Link>
                  <Button
                    variant="text"
                    onClick={() => dispatch({ type: "clear" })}
                  >
                    Vider le panier
                  </Button>
                </div>
                <p className="checkout-note">
                  La commande en ligne sera proposée dans une prochaine phase.
                </p>
              </>
            )}
          </div>
        )}
      </Dialog>
    </DemoContext.Provider>
  );
}
