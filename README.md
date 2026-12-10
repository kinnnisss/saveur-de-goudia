# Les Saveurs de Goudia

Prototype local : **accueil Modern Heritage, catalogue, fiches des plats, panier, choix du service et finalisation démo de la phase 2**. Interface française, prix en FCFA (XOF), configuration Africa/Dakar. Aucun backend, paiement, compte réel ni commande réelle.

**Finalisation du 9 décembre 2026 :** `/commande/finalisation` adapte le formulaire au service choisi : coordonnées fictives pour tous, adresse en livraison et nombre de personnes sur place. Exemple de saisie, erreurs accessibles, brouillon conservé pendant la navigation, récapitulatif des articles et résultat local explicitement simulé. Aucun envoi, stockage durable, paiement ou réservation. [Conception et vérifications](docs/FINALISATION.md).

**Mode de service du 9 décembre 2026 :** `/commande/service` permet de comparer livraison, retrait et sur place, de consulter les informations propres à chaque mode puis d’enregistrer son choix et de continuer vers la finalisation. Radios accessibles au clavier, récapitulatif synchronisé, modification sans perte des articles et accès au menu si le panier est vide. Les frais, adresses, horaires et zones ne sont pas inventés. Aucun choix ne crée de commande ni de réservation. [Conception et vérifications](docs/SERVICE.md).

**Panier du 8 décembre 2026 :** `/panier` présente les articles, prix unitaires, quantités, montants de ligne et récapitulatif. Suppression et vidage annulables, restauration sans écraser les nouveaux ajouts, état vide, suggestions et navigation clavier. Accessible depuis la navigation basse, les fiches et l’aperçu du header. Le panier est partagé entre les pages et réinitialisé au rechargement. [Conception et vérifications](docs/PANIER.md).

**Catalogue du 8 décembre 2026 :** `/menu` propose six références fictives, recherche sans accents, quatre catégories, filtre de disponibilité, tri par prix et état vide avec réinitialisation. Les six fiches `/menu/[slug]` présentent photo, description, composition indicative, quantité et ajout au panier démo. Filtres conservés dans l’URL, navigation interne sans perte du panier, affichage adapté au texte agrandi et barres de défilement masquées. [Conception et vérifications](docs/CATALOGUE.md).

**Refonte du 8 décembre 2026 :** composition inspirée de la référence visuelle fournie, avec les couleurs, le logo, Fraunces et DM Sans conservés. Grand hero photographique, navigation rouge intégrée, bandeau de services en surimpression, collage consacré à la transmission familiale, abonnements et footer enrichis. [Direction et vérifications](docs/REDESIGN-REFERENCE.md).

**Responsivité affinée :** accueil plus compact sur petit téléphone et en paysage, grilles de plats adaptatives, formules en rangées sur tablette, collage qui suit la taille du texte, footer rééquilibré et navigation basse compatible avec le texte agrandi. [Détail des corrections et vérifications](docs/RESPONSIVE.md).

Les barres de défilement sont masquées sur toutes les tailles d’écran, y compris dans les catégories, le menu mobile et le panier. Le défilement natif reste disponible à la souris, au clavier et au toucher.

## Dépôt GitHub

Dépôt : [kinnnisss/saveur-de-goudia](https://github.com/kinnnisss/saveur-de-goudia), branche principale `main`, remote `origin`.

Le premier commit contient le prototype, ses ressources, les tests et la documentation avec ses captures. `.gitignore` exclut les dépendances, les builds, les caches et les fichiers `.env` ; seul `.env.example`, sans secret, est versionné. La publication du code sur GitHub ne déploie pas le site.

## Lancer le projet

Prérequis : Node.js 22 ou supérieur, npm. Versions utilisées : Node 22.23.5 et npm 10.9.9.

```powershell
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Si ce port est occupé :

```powershell
npm run dev -- --port 3001
```

Les polices Fraunces et DM Sans sont téléchargées par `next/font` à la compilation, puis servies localement. Un accès Internet est donc nécessaire à l’installation et au premier build, pas de clé d’API ni de `.env` requis.

## Vérifier et lancer la version de production

```powershell
npm run lint
npm run typecheck
npm test
npm run build
npm run start -- --port 3001
```

Les tests navigateur utilisent Microsoft Edge installé et le serveur de production sur le port 3001 :

```powershell
npm exec playwright-cli -- -s=goudia open http://127.0.0.1:3001 --browser msedge --headed
npm exec playwright-cli -- -s=goudia run-code --filename scripts/browser-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/mobile-navigation-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/responsive-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/catalogue-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/basket-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/service-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/checkout-qa.js
npm exec playwright-cli -- -s=goudia run-code --filename scripts/performance-qa.js
npm exec playwright-cli -- -s=goudia close
```

Adapter `--browser` si nécessaire (`chrome`, `firefox`, `webkit` ou `msedge` installé). Sous un environnement restreint, le serveur et le navigateur peuvent nécessiter des permissions réseau locales. Les scripts CLI sont des expressions de fonction ; ne pas ajouter de point-virgule après leur accolade finale.

## Ce qui est réalisé

- Barre d’annonce, header sticky, menu mobile et navigation basse avec safe area.
- Menu ☰ : panneau latéral pleine hauteur, logo officiel, liens en DM Sans, section active et cibles de 56 px. Fermeture fixe, défilement interne, Échap, boucle de focus et transfert du focus à la section choisie ; fermeture automatique à partir de 1024 px.
- Hero immersif, quatre services, histoire familiale en collage, trois plats, catégories, formules illustrées, contact et footer avec galerie.
- Menu complet avec six références démo, filtres partageables, catégories reliées depuis l’accueil et fiches individuelles pré-rendues ; lien retour conservant les filtres. Sur téléphone, options de disponibilité et de tri regroupées dans un panneau dépliable.
- Panier de démonstration : ajout unitaire ou par quantité, suppression, total, état vide, limite locale et indisponibilité. Conservé entre les pages, réinitialisé au rechargement.
- Page panier : lignes illustrées, prix unitaires et totaux, résumé latéral sur ordinateur puis sous la liste sur mobile/tablette. Annulation de la dernière suppression ou du vidage, avec retour du focus ; suggestions d’entrée et de boisson.
- Choix du service depuis le panier : livraison, retrait ou sur place, informations adaptées, détails du repas et total hors frais éventuels. Enregistrement explicite puis accès à la finalisation ; aucun choix par défaut. Préférence locale conservée pendant la navigation, y compris si le panier est vidé, et effacée au rechargement. Quitter sans continuer ne modifie pas la préférence enregistrée.
- Finalisation démo : formulaire conditionnel, champs et résumé des erreurs reliés au clavier, exemple fictif qui complète les champs vides, total synchronisé avec le panier. Le résultat local reprend uniquement les informations utiles au service choisi. Toute modification du panier ou du service invalide ce résultat ; le brouillon reste en mémoire. Aucun numéro de commande, délai ou tarif commercial inventé.
- Fenêtres explicatives pour le compte, les formules et les mentions légales encore à venir ; aucune souscription simulée.
- Avis absents tant qu’aucun véritable témoignage n’est validé.
- Huit images illustratives générées, WebP, `next/image`, polices locales, animations CSS avec mouvement réduit.
- Dialogues accessibles au clavier, boucle de focus, Échap, retour au déclencheur et annonces d’ajout.
- Métadonnées françaises ; `noindex/nofollow` volontaire tant que le contenu reste fictif.

## Architecture

```text
src/app/                Routes, layout, métadonnées, tokens et styles ; home.css pour la composition
src/components/layout/  Header et footer
src/components/ui/      Boutons, dialogue accessible, information provisoire
src/features/home/      Accueil serveur, formules et avis
src/features/menu/      Types, plats démo, cartes et ajout client
src/features/cart/      Règles pures, état local partagé, aperçu et page panier
src/features/service/   Modes de service, informations et sélection interactive
src/features/checkout/  Formulaire démo, validation, exemple fictif et récapitulatif
src/lib/                Configuration du site et format monétaire
public/brand/           Logo officiel intact
public/images/          Huit visuels illustratifs générés
scripts/                Vérifications navigateur et mesures locales
output/playwright/      Captures et résultats des vérifications
docs/                   Spécifications et rapports
```

L’accueil, les cartes et les pages du parcours sont des Server Components. Les îlots clients couvrent la navigation, les fenêtres, le panier, le choix du service et le formulaire. Pas de dossier Supabase ni de services abstraits vides : ils arriveront dans la phase correspondante.

## Remplacer les données

- Plats, descriptions, portions, compositions indicatives, prix, disponibilités et catégories : `src/features/menu/demo-data.ts`. Les trois premiers plats composent la sélection de l’accueil.
- Formules et avis : `src/features/home/demo-data.ts`.
- Modes et conditions à confirmer : `src/features/service/service-options.ts`. Exemple de saisie fictif : `src/features/checkout/demo-data.ts`.
- Identité, devise, locale et fuseau : `src/lib/site.ts`.
- Images et provenance : [IMAGE-PROMPTS.md](docs/IMAGE-PROMPTS.md).
- Identité graphique et composants : [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).

Les limites 20 portions / 3 portions sont de simples règles de démonstration, sans relation avec un stock réel. Les types utilisent des identifiants de catégories ouverts, sans imposer une cuisine unique.

## Livrables et suite

- [Plan initial](docs/IMPLEMENTATION-PLAN.md)
- [Skills sélectionnés et mobilisés](docs/SKILLS.md)
- [Rapport d’implémentation et de vérification](docs/IMPLEMENTATION-REPORT.md)
- Captures de la refonte : [desktop](output/playwright/redesign-home-1440.png), [tablette](output/playwright/redesign-home-768.png), [mobile](output/playwright/redesign-home-390.png).
- Captures responsive actualisées : [ordinateur](output/playwright/responsive-home-1440.png), [tablette](output/playwright/responsive-home-768.png), [mobile](output/playwright/responsive-home-390.png), [paysage](output/playwright/responsive-hero-844-landscape.png).
- Correction du menu mobile : [bilan et vérifications](docs/MOBILE-NAVIGATION.md), [capture 390 px](output/playwright/mobile-navigation-390.png), [capture 768 px](output/playwright/mobile-navigation-768.png).
- Finalisation démo : [bilan et vérifications](docs/FINALISATION.md), [mobile](output/playwright/checkout-livraison-390.png), [tablette](output/playwright/checkout-livraison-768.png), [ordinateur](output/playwright/checkout-livraison-1440.png), [résultat de simulation](output/playwright/checkout-resultat-livraison-1440.png). Lint, TypeScript, build et 36 tests unitaires réussis ; 266 contrôles navigateur de finalisation et 238 de non-régression du service, 41 audits axe sans violation détectée. Viewports Edge simulés, sans certification WCAG ni test sur appareils physiques.

Les lots réalisés de la phase 2 couvrent le catalogue, les fiches, le panier, le choix du service et la finalisation de démonstration. Prochaine étape proposée : concevoir le suivi de commande en mode démo, avec des états clairement fictifs. Variantes, suppléments, tarifs et contenus réels restent à confirmer. Aucun déploiement du site effectué.
