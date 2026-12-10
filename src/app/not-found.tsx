import Link from "next/link";

export default function NotFound() {
  return (
    <main id="contenu" tabIndex={-1} className="container section not-found">
      <p className="eyebrow">Page introuvable</p>
      <h1>Revenons à table.</h1>
      <p>Cette page n’existe pas dans le prototype.</p>
      <Link href="/" className="button button--primary">
        Retour à l’accueil
      </Link>
    </main>
  );
}
