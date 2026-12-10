# Responsivité — 8 décembre 2026

## Périmètre et diagnostic

Affinement du design de référence validé, sans modification de la palette, des typographies, du logo, des données de démonstration ou des fonctionnalités métier.

L’audit initial a identifié un hero trop haut sur les écrans courts, des formules étroites sur tablette, des mots débordant des services et des cartes avec le texte agrandi, ainsi qu’une navigation basse dont les colonnes et l’espace réservé ne suivaient pas la taille du texte. Les marges négatives des catégories débordaient également de leur conteneur, sans déborder de la page.

## Corrections

- Hero mobile avec hauteur de photo fluide ; variante en image de fond sous 480 px et 700 px de hauteur. À 320×568, le bouton principal passe d’environ 687 px à 446 px du haut de la fenêtre et devient visible au-dessus de la navigation.
- En paysage sous 1024 px et 500 px de hauteur : header de 56 px, titre plus compact, actions directement après le titre et navigation basse avec icônes et libellés côte à côte. Les deux actions du hero restent visibles dès l’arrivée aux formats testés.
- Grilles de plats et de services intrinsèques : colonnes selon la largeur disponible et la taille du texte, sans largeur minimale qui force un débordement. Prix et boutons alignés dans les cartes.
- Formules en rangées entre 640 et 1023 px. Footer à deux colonnes sur tablette et galerie dimensionnée dans son conteneur.
- Collage de l’histoire réduit sur tablette ; sa signature reste dans le flux et peut prendre plusieurs lignes sans chevaucher la seconde image.
- Texte courant en rem, titres avec césure et retour à la ligne ; catégories agrandies avec le texte et défilement limité à leur propre liste.
- Navigation basse à cinq colonnes réductibles. `ResizeObserver` dans le header mesure sa hauteur réelle, y compris les libellés sur plusieurs lignes et les safe areas. `--bottom-nav-occupied-height` réserve cette hauteur à la page, au défilement et aux notifications. La mesure ne redimensionne pas la barre elle-même, ce qui évite une boucle de redimensionnement. Une valeur CSS initiale est disponible avant la mesure.
- Tailles `sizes` des images ajustées aux nouvelles grilles et au collage.

Fichiers principaux : `src/app/globals.css`, `src/app/home.css`, `src/components/layout/header.tsx`, `src/features/home/home-page.tsx`, `src/features/menu/dish-card.tsx`. Aucune dépendance ajoutée.

## Vérifications réelles

| Contrôle | Résultat |
|---|---|
| ESLint | Réussi |
| TypeScript strict | Réussi |
| Tests unitaires | 8 tests réussis, 2 fichiers |
| Build Next.js | Réussi, accueil pré-rendu statiquement |
| Script responsive | 123 contrôles réussis, 19 configurations |
| axe-core WCAG A/AA 2.0/2.1/2.2 | 10 audits sans violation détectée |
| Console et réponses HTTP | Aucune erreur pendant le scénario final |

Build de production local, Microsoft Edge 158.0.4370.61. Largeurs : 320, 360, 390, 430, 600, 640, 767, 768, 820, 1023, 1024, 1280, 1440 et 1920 px ; paysage 667×375 et 844×390 ; texte à 200 % sur 320, 390 et 768 px. Le contrôle vérifie les débordements de la page et des contenus, les cibles tactiles d’au moins 44 px, les catégories, l’espace réservé sous la barre basse, les sections, les actions visibles sur écrans courts, le panier à 320 px, le total, le focus après navigation, les fenêtres et le mouvement réduit.

Revue visuelle effectuée sur les captures à 390, 768 et 1440 px, ainsi que sur les petits mobiles, le paysage et le texte agrandi. [Résultats détaillés](../output/playwright/responsive-qa.json). [Audit avant](../output/playwright/responsive-before.json) et [mesures intermédiaires après correction CSS](../output/playwright/responsive-after.json).

Captures finales : [mobile](../output/playwright/responsive-home-390.png), [tablette](../output/playwright/responsive-home-768.png), [ordinateur](../output/playwright/responsive-home-1440.png), [petit téléphone](../output/playwright/responsive-hero-320.png), [paysage](../output/playwright/responsive-hero-844-landscape.png), [texte agrandi](../output/playwright/responsive-hero-390-text200.png).

Le script `scripts/responsive-qa.js` utilise l’origine du site déjà ouvert dans Playwright CLI. Les tests ont tourné sur le port temporaire 3002 ; le serveur de développement du propriétaire reste sur 3001. Les audits automatiques et essais sur Edge ne constituent pas une certification WCAG complète ni des tests sur téléphones physiques. Prochaine étape proposée : validation sur les appareils iOS/Android réellement utilisés. Aucun déploiement ni changement de phase.

## Barres de défilement masquées — 8 décembre 2026

À la demande du propriétaire, `globals.css` masque les barres verticales et horizontales avec `scrollbar-width: none` et le pseudo-élément WebKit. La règle spécifique qui affichait une barre fine dans les catégories est supprimée. Les propriétés de débordement et le défilement natif sont conservés.

Vérification dans Edge sur le serveur local : barres masquées et défilement au clavier fonctionnel à 390, 768 et 1440 px ; défilement à la molette de la page et du menu mobile en paysage ; déplacement horizontal des catégories et déplacement vertical du panier vérifiés. Captures revues aux trois largeurs. ESLint, TypeScript, les 8 tests unitaires et le build ont réussi. [Résultats ciblés](../output/playwright/no-scrollbars-check.json). Aucun essai sur appareil physique pour cette modification.
