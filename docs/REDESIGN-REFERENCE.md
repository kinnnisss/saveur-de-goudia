# Refonte d’après la référence — 8 décembre 2026

## Direction validée par la demande

Reprendre la composition du site de restauration fourni en image, en conservant l’identité de Goudia. Cette demande remplace la disposition antérieure du hero et de l’histoire décrite dans HOMEPAGE.md. Elle autorise une refonte visuelle de l’accueil, dans le périmètre fonctionnel de la phase 1.

Palette conservée : rouge #8B2118, or #D99B36, chocolat #512B1B, crème #FBF5EB, blanc #FFFFFF. Fraunces pour les titres et signatures ; DM Sans pour la navigation, le texte et les prix. Logo PNG officiel utilisé sans modification.

## Composition avant implémentation

```text
Annonce discrète sur fond chocolat
┌ Navigation rouge intégrée à la photographie ┐
│ Titre à gauche          Plat partagé à droite│
│ Texte + deux actions                        │
└──── Bandeau rouge des quatre services ──────┘
  Photographies superposées | Histoire familiale
  Menu illustré : trois plats de démonstration
  Catégories culinaires
  Grand bandeau repas du quotidien + formules
  Informations pratiques / footer enrichi
```

Sur mobile : photo visible au-dessus du texte sur fond chocolat, actions pleine largeur, services en deux colonnes, collage compact et sections empilées. Navigation latérale accessible conservée. Les textes longs restent alignés à gauche.

## Revue du plan

Les signatures visuelles de la référence sont retenues : photographie immersive, barre de navigation colorée, services chevauchant le hero, collage éditorial et pied de page riche. Les coquillages, le chef générique, l’application mobile, les faux avis et le formulaire de newsletter ne correspondent pas au contenu disponible de Goudia. Leur place est donnée aux plats, aux gestes transmis et aux projets d’abonnements déjà prévus. Le site garde une identité familiale plutôt qu’un décor de restaurant interchangeable.

La recherche de design system UI UX Pro Max a retourné des styles et palettes génériques peu adaptés, même après une recherche plus ciblée. Ils ne sont pas appliqués. La direction repose sur la référence utilisateur et les choix Modern Heritage ; les règles générales d’accessibilité, de responsive et de performance du skill restent utilisées. La documentation Next.js locale prime sur les exemples plus anciens du moteur de recherche, notamment pour le chargement de l’image principale.

## Implémentation et visuel

La composition est isolée dans `src/app/home.css` et les anciennes règles du hero, des services et de l’histoire ont été retirées de `globals.css`. Les tokens communs restent dans `globals.css`. L’accueil reste un Server Component ; les fenêtres, la navigation et le panier conservent leurs îlots clients. Aucune dépendance supplémentaire, aucun changement de données métier ni de logo.

Le nouveau visuel, créé avec l’outil intégré `image_gen`, est enregistré dans [public/images/goudia-hero.webp](../public/images/goudia-hero.webp). La scène est illustrative, avec un cadrage panoramique laissant de la place au titre. [Prompt exact, source et traitement WebP](IMAGE-PROMPTS.md#refonte-du-8-décembre-2026--hero-immersif).

## Vérifications finales

| Vérification | Résultat |
|---|---|
| Lint | Réussi |
| TypeScript strict | Réussi |
| Tests unitaires | 8 réussis dans 2 fichiers |
| Build Next.js | Réussi, accueil pré-rendu statiquement |
| Parcours accueil et panier | 88 vérifications réussies, 12 audits axe sans violation détectée |
| Navigation mobile détaillée | 117 vérifications réussies, 9 audits axe sans violation détectée |
| Console et HTTP du parcours accueil | Aucune erreur, aucun avertissement |

Microsoft Edge 158.0.4370.61, build de production local. Accueil vérifié à 320, 390, 430, 768, 1024, 1440 et 1920 px ; menu également testé en paysage 844×390 et avec texte à 200 %. Revue visuelle des captures mobile, tablette et ordinateur : composition, cadrage, textes, contrastes, collage, cartes et footer. Le clavier, les ancres, les liens, les cibles de 44 px minimum, les images visibles, le mouvement réduit et le panier démo font partie des contrôles.

Résultats détaillés : [accueil](../output/playwright/redesign-browser-qa.json), [navigation](../output/playwright/redesign-navigation-qa.json). Captures : [ordinateur](../output/playwright/redesign-home-1440.png), [tablette](../output/playwright/redesign-home-768.png), [mobile](../output/playwright/redesign-home-390.png), [premier écran ordinateur](../output/playwright/redesign-hero-1440.png).

Mesures locales de chargement : trois passages à 390 px et trois à 1440 px, cache navigateur désactivé, cache serveur chaud, sans ralentissement CPU/réseau. LCP entre 356 et 448 ms ; CLS observé à 0 sur les six passages. Ce sont des mesures de laboratoire sur localhost, pas des Core Web Vitals en production ni un résultat au 75e percentile. [Données brutes](../output/playwright/redesign-performance.json).

Les audits automatiques complètent la revue visuelle et clavier ; ils ne certifient pas une conformité WCAG complète. Les essais ont été réalisés sur Edge avec redimensionnement, sans appareil iOS/Android physique. Les données et photos restent des démonstrations signalées. Prochaine étape proposée : validation du rendu par le propriétaire sur son téléphone, puis remplacement des visuels et informations provisoires par les contenus réels autorisés. Aucun déploiement ou phase suivante exécuté.
