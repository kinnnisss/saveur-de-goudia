import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { getCartSummary } from "@/features/cart/cart";
import { formatPrice } from "@/lib/format";

export function OrderSummary({ summary, serviceName, children, completed = false }: {
  summary: ReturnType<typeof getCartSummary>; serviceName: string; children: ReactNode; completed?: boolean;
}) {
  return <aside className="service-summary checkout-summary" aria-labelledby="checkout-summary-title">
    <div className="service-summary-heading"><h2 id="checkout-summary-title">{completed ? "Votre essai en détail" : "Votre repas"}</h2><span>{summary.count} article{summary.count > 1 ? "s" : ""}</span></div>
    <ul className="service-meal-list">{summary.items.map(({ dish, quantity }) => <li key={dish.id}><Image src={dish.image} alt="" width={48} height={56} sizes="48px" /><div><span className="service-meal-name">{dish.name}</span><span className="service-meal-quantity">Quantité : {quantity}</span></div><strong>{formatPrice(dish.price * quantity)}</strong></li>)}</ul>
    {!completed && <Link href="/panier" className="button button--text service-edit-basket">Modifier les articles</Link>}
    <dl className="service-summary-facts"><div><dt>Mode de service</dt><dd>{serviceName}</dd></div><div><dt>Frais éventuels</dt><dd>À confirmer</dd></div></dl>
    <div className="service-total"><span>Total des articles</span><strong>{formatPrice(summary.total)}</strong></div>
    <p className="service-total-note">Prix fictifs, hors frais éventuels. Aucun montant à payer.</p>
    {children}
  </aside>;
}
