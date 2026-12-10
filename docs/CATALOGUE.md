# Menu complet et fiches des plats

Évolution du lot panier : le lien « Voir mon panier démo » des fiches ouvre désormais `/panier`. Le retour du navigateur conserve les filtres de la fiche. Voir [PANIER.md](PANIER.md) pour la page complète et ses vérifications ; les résultats ci-dessous décrivent le lot catalogue initial.

## Lot autorisé — 8 décembre 2026

Début de la phase 2 demandé par le propriétaire : catalogue et fiches uniquement. Le panier local existant est réutilisé ; checkout, authentification, commandes réelles, variantes et suppléments commerciaux restent hors de ce lot.

## Conception avant réalisation

Identité conservée : rouge #8B2118, or #D99B36, chocolat #512B1B, crème #FBF5EB, blanc #FFFFFF. Fraunces pour les titres et noms, DM Sans pour textes, navigation, prix et contrôles. Logo officiel intact.

Menu : une introduction courte, une photographie culinaire sur grand écran, puis une recherche immédiatement accessible. Catégories visibles et repliables sur plusieurs lignes, filtre « Disponibles uniquement », tri par prix, compteur et grille de cartes. Une seule colonne sur téléphone, deux sur tablette et trois sur ordinateur, en tenant compte du texte agrandi. État vide avec action de réinitialisation. Les filtres sont partageables dans l’URL et retrouvés avec le retour du navigateur.

Fiche : fil d’Ariane, photographie à gauche et informations à droite sur ordinateur ; ordre vertical sur mobile. Nom, disponibilité, description, portion indicative et prix précèdent la quantité et l’ajout au panier démo. Composition indicative et avertissement sur les allergènes suivent. Pas de nouvelle barre fixe qui concurrencerait la navigation basse. Suggestions vers d’autres fiches en bas de page.

```text
Menu, ordinateur                  Fiche, ordinateur
[Navigation commune]              [Navigation commune]
[Titre et texte     | Photo]       [Accueil / Menu / Plat]
[Information démo]                 [                  | Nom, état, prix]
[Recherche | disponibilité | tri]  [ Photo            | Description   ]
[Toutes / catégories avec compte]  [                  | Quantité, ajout]
[Résultats                     ]   [Composition et informations        ]
[Carte     | Carte    | Carte  ]   [Autres saveurs                      ]
```

Revue du brief : la direction reste Modern Heritage. Les deux suggestions automatiques UI UX Pro Max n’étaient pas suffisamment adaptées au catalogue ; leurs palettes et polices ne sont pas appliquées. Les principes généraux du skill et les résultats ciblés « No Results » / « Empty States » servent au parcours et à l’accessibilité. Les grandes photos existantes constituent l’élément distinctif ; aucun nouveau décor ni animation automatique.

## Données et limites

Six références fictives réutilisent les photographies générées déjà présentes : les trois plats de l’accueil, des brochettes de poulet, des pastels et du bissap. Noms, recettes, portions, prix et disponibilités sont démonstratifs. Aucune composition ni absence d’allergène n’est présentée comme vérifiée. L’accueil conserve ses trois plats. Les catégories deviennent des liens vers le catalogue filtré.

Routes livrées : `/menu` et `/menu/[slug]`, avec six fiches pré-rendues. Les liens internes utilisent la navigation Next.js pour conserver le panier entre les pages ; un rechargement réinitialise toujours la démonstration. Les fiches inconnues affichent une page introuvable avec statut HTTP 404.

## Réalisation

- Recherche sur nom, description, catégorie et composition, insensible aux accents et à la casse ; combinaison de mots, catégorie, disponibilité et tri.
- Paramètres d’URL `q`, `categorie`, `disponibles` et `tri`, validés et conservés dans les liens vers les fiches. Les autres paramètres ne sont pas propagés. La saisie remplace l’entrée d’historique ; les changements de filtres créent une entrée.
- Sur téléphone, recherche et catégories visibles, options de tri/disponibilité dépliables via un bouton avec `aria-expanded`. Une catégorie sélectionnée utilise texte, coche et état `aria-pressed`.
- Fiche avec quantité bornée, total indicatif et ajout groupé. Les quantités déjà présentes dans le panier sont prises en compte ; les articles épuisés restent consultables mais non ajoutables.
- Navigation principale, mobile, basse et footer adaptés aux routes. Les trois cartes de l’accueil ouvrent les fiches ; les quatre catégories ouvrent les filtres correspondants.
- Aucun changement de palette, de familles typographiques, de logo, de backend ni de dépendances. Barres de défilement toujours masquées, défilement natif conservé.

## Vérifications réelles

| Contrôle | Résultat |
|---|---|
| ESLint et TypeScript strict | Réussis |
| Vitest | 13 tests réussis dans 3 fichiers |
| Build Next.js | Réussi, menu et six fiches pré-rendus |
| Catalogue et fiches | 103 contrôles, 18 configurations, 9 audits axe sans violation détectée |
| Navigation mobile existante | 105 contrôles, 9 audits axe sans violation détectée |
| Non-régression responsive de l’accueil | 123 contrôles, 19 configurations, 10 audits axe sans violation détectée |

Vérifications effectuées dans Microsoft Edge sur un serveur de production local temporaire, port 3002. Catalogue et fiche Yassa testés à 320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×1000 et 1920×1080, ainsi qu’avec le texte à 200 % à 390 et 768 px. Revue visuelle des deux pages à 390, 768 et 1440 px. Débordements, cibles tactiles, safe areas, états vides, filtres combinés, rechargement, retour navigateur, panier entre routes, limites de quantité, plat épuisé, liens depuis l’accueil et route inconnue contrôlés.

Résultats : [catalogue](../output/playwright/catalogue-qa.json), [navigation](../output/playwright/catalogue-navigation.json), [accueil](../output/playwright/catalogue-home-regression.json). Captures : [menu mobile](../output/playwright/catalogue-menu-390.png), [menu tablette](../output/playwright/catalogue-menu-768.png), [menu ordinateur](../output/playwright/catalogue-menu-1440.png), [fiche mobile](../output/playwright/catalogue-plat-390.png), [fiche tablette](../output/playwright/catalogue-plat-768.png), [fiche ordinateur](../output/playwright/catalogue-plat-1440.png).

Aucune erreur applicative durant les scénarios finaux ; la requête volontaire vers une fiche inconnue renvoie bien 404. Edge peut signaler des préchargements d’image non utilisés pendant les changements rapides de viewport. Le premier build sous sandbox avait conservé une erreur de connexion locale dans le cache Turbopack : seul ce cache de compilation a été recréé, puis le build a réussi. Aucun changement de configuration applicative nécessaire.

Limites : essais dans Edge avec tailles simulées, sans appareils iOS/Android physiques ; audits automatiques non équivalents à une certification WCAG. Le script historique `browser-qa.js` a été adapté aux nouvelles destinations ; les trois scénarios exécutés pour ce lot sont ceux listés dans le tableau.

Prochaine étape proposée : concevoir la page panier complète et le choix du mode de service, après validation de ce lot. Le serveur de développement du propriétaire reste sur le port 3001. Aucun déploiement ni push distant.
