# Roadmap Goudia

Développer par lots validés, sans entamer automatiquement le suivant.

## Phase 1 — Fondations et accueil (réalisée)
Initialiser Next.js avec TypeScript, Tailwind, App Router, ESLint, src/ si dépôt vide. Design tokens et polices, logo, composants de base, header/footer, accueil desktop/mobile selon HOMEPAGE.md, aperçu panier local et données de démonstration. README avec commandes. Tests et revue visuelle.

## Phase 2 — Catalogue et parcours client
Lot autorisé le 8 décembre 2026 : menu complet et fiches des plats, avec recherche, catégories, filtres, tri et ajout au panier de démonstration existant. Conception dans [CATALOGUE.md](CATALOGUE.md). Les autres écrans ne sont pas entamés automatiquement.

Lot suivant autorisé : page panier complète, quantités, suppression et annulation, récapitulatif et état vide responsive. Conception dans [PANIER.md](PANIER.md).

Lot autorisé le 9 décembre 2026 : page de choix du service (livraison, retrait, sur place) reliée au panier. Conception dans [SERVICE.md](SERVICE.md). Préférence locale uniquement ; frais, horaires et zones à confirmer.

Lot suivant autorisé le 9 décembre 2026 : finalisation de commande en démonstration, adaptée au service choisi, avec formulaire validé et récapitulatif local. Conception dans [FINALISATION.md](FINALISATION.md). Coordonnées fictives en mémoire, aucun envoi, paiement ni commande réelle. Le suivi et le compte restent pour de prochains lots.

Menu, recherche, filtres, catégories, fiches plats, variantes, suppléments, panier, choix mode de service, checkout invité, suivi, compte. Concevoir les pages avant implémentation. Aucune transaction réelle avant phase suivante.

## Phase 3 — Backend et données
Supabase et migrations, Auth, RLS, restaurants, catégories, plats, menus quotidiens, portions, commandes, stock transactionnel, suivi sécurisé et tests. Prix et permissions côté serveur. Paiements espèces et intégration éventuelle PayDunya (compte marchand/conditions à vérifier); vérification serveur, webhooks idempotents et remboursements. Ne jamais simuler un paiement comme s'il était réel.

## Phase 4 — Gestion restaurant
Administration, saisie des commandes manuelles, écran cuisine, caisse, catalogue, zones de livraison, abonnements prépayés, planning de repas et finances simplifiées. Compte client et historique. Intégrer RLS et rôles dès les modules privés. Les fonctionnalités de lancement doivent être testées de bout en bout avant production.

## Phase 5 — Croissance
Stocks ingrédients/recettes et coûts de revient, fournisseurs, personnel, tables/QR, promotions, fidélité, service traiteur, PWA, multi-restaurants et langues. Priorités à revoir selon les besoins réels et capacités. Architecture extensible sans développement anticipé de toutes les fonctions.

## Points à confirmer
Adresse, horaires, contacts, photos des vrais plats, menu et prix, tarifs/conditions des abonnements, zones/frais/créneaux de livraison, règles d'annulation et remboursement, conformité de l'ouverture, hébergement, compte marchand. Pas de fausses données commerciales en production.
