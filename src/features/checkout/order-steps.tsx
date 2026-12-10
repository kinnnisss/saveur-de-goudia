import Link from "next/link";

export function OrderSteps({ current }: { current: "service" | "finalisation" }) {
  return <nav className="service-progress order-progress" aria-label="Étapes du parcours"><ol>
    <li><Link href="/panier"><span aria-hidden="true">1</span> Panier</Link></li>
    <li aria-current={current === "service" ? "step" : undefined}>{current === "service" ? <><span aria-hidden="true">2</span> Service</> : <Link href="/commande/service"><span aria-hidden="true">2</span> Service</Link>}</li>
    <li aria-current={current === "finalisation" ? "step" : undefined}><span aria-hidden="true">3</span> Finalisation</li>
  </ol></nav>;
}
