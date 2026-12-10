# Page panier complète

Évolution du 9 décembre : l’action principale du récapitulatif ouvre désormais le [choix du mode de service](SERVICE.md). Après enregistrement, le mode choisi apparaît dans le panier avec une action de modification. Le compte rendu ci-dessous décrit le lot initial du panier.

## Lot autorisé et conception — 8 décembre 2026

Le propriétaire demande la page panier complète, avec identité et responsivité conservées. Ce lot ajoute `/panier` au catalogue existant. Le choix du mode de service, le checkout, le paiement, l’authentification et les commandes réelles ne sont pas entamés.

Palette : rouge #8B2118, or #D99B36, chocolat #512B1B, crème #FBF5EB et surfaces blanches. Fraunces pour titres et noms des plats ; DM Sans pour navigation, textes, quantités et prix. Logo officiel inchangé.

Conception : titre court, indication de démonstration, liste de produits illustrés avec liens vers les fiches, portion indicative, prix unitaire, quantité et montant de ligne. Le récapitulatif se place à droite sur ordinateur et suit la liste sur mobile/tablette. Les lignes se réorganisent sans tableau horizontal. Le résumé reste dans le flux sur petit écran ; aucune barre fixe supplémentaire ne concurrence la navigation basse.

```text
Ordinateur                         Mobile
[Navigation commune]               [Navigation commune]
[Accueil / Panier]                 [Titre et information démo]
[Votre panier     Retour au menu]  [Article, prix, quantité]
[Information démo]                 [Article, prix, quantité]
[Votre sélection | Récapitulatif]  [Récapitulatif]
[Photo, détails  | Articles     ]  [Compléter mon panier]
[Quantité, total | Frais inconnus] [Suggestions]
[Vider le panier | Total articles]
[Suggestions                     ]
```

Revue du brief : priorité à la lecture des articles et des montants. Pas de hero promotionnel, de changement de palette ni de fausse étape de paiement. L’aperçu du panier dans le header est conservé avec accès explicite à la page complète ; la navigation basse et le lien de la fiche ouvrent directement `/panier`.

Interactions : minimum une unité dans le sélecteur ; suppression explicite via bouton séparé. Limites de démonstration cumulées avec le catalogue et les fiches. Suppression et vidage réversibles par « Annuler » ; restauration bornée par les limites, sans écraser les ajouts effectués entre-temps. Message annoncé et focus conservé après disparition d’une ligne. État vide avec lien vers le menu et suggestions utiles.

Les prix et recettes restent fictifs ; aucun frais inventé, promotion, seuil de gratuité ou délai de livraison. Le panier reste partagé entre les pages et réinitialisé au rechargement, comme dans les lots précédents. L’annulation est disponible tant que la page panier reste ouverte, jusqu’à la suppression suivante.

## Réalisation

- Route `/panier` serveur avec métadonnées ; liste et récapitulatif dans `BasketView`, seul composant interactif nouveau. Suggestions serveur réutilisant les cartes existantes.
- Réutilisation du contexte et du reducer du panier. Action `restore` : fusion des articles supprimés avec l’état courant, en revalidant identifiants, quantités entières positives, disponibilité et limites.
- Lignes blanches avec photographie, nom cliquable, portion fictive, prix unitaire, contrôles de 48 px et montant de ligne. Suppression séparée du bouton moins, désactivé à une unité.
- Suppression et vidage immédiats avec annulation visible, sans expiration automatique. Annonce contextualisée dans une région de statut ; focus sur le prochain article ou sur le titre de l’état vide, puis sur l’article restauré.
- Résumé dans le flux sur téléphone/tablette ; latéral et sticky à partir de 1024 px, sauf écran court. Les frais non définis restent « À confirmer », sans montant fictif ajouté au total.
- État vide compact sur téléphone : à 390×844, le bouton vers le menu apparaît entièrement au-dessus de la navigation basse dès l’arrivée.
- Barres de défilement masquées conservées, zoom et défilement natifs préservés, mouvement réduit respecté. Aucune nouvelle dépendance.

## Vérifications réelles

| Contrôle | Résultat |
|---|---|
| ESLint et TypeScript strict | Réussis |
| Vitest | 16 tests réussis dans 3 fichiers |
| Build Next.js | Réussi, `/panier` pré-rendu |
| Panier vide et rempli | 109 contrôles réussis, 18 configurations |
| axe-core WCAG A/AA | 8 audits sans violation détectée |
| Non-régression catalogue et fiches | 103 contrôles, 18 configurations, 9 audits axe sans violation détectée |
| Console et réponses HTTP pendant le scénario panier | Aucune erreur |

Essais sur Microsoft Edge, build de production local sur le port temporaire 3002. Pour chacun des états vide et rempli : 320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×1000 et 1920×1080, puis texte à 200 % à 390 et 768 px. Revue visuelle des captures à 390, 768 et 1440 px. Contrôles du clavier, du focus, du total, des limites, des annulations, du dernier article, du rechargement, de l’aperçu, des suggestions et des allers-retours vers les fiches et le menu.

Le contrôle de débordement distingue la superposition volontaire du badge sur son icône des vrais dépassements du viewport ; les limites du badge et de la navigation restent vérifiées.

[Résultats du panier](../output/playwright/basket-qa.json). Captures remplies : [mobile](../output/playwright/basket-rempli-390.png), [tablette](../output/playwright/basket-rempli-768.png), [ordinateur](../output/playwright/basket-rempli-1440.png). États vides : [mobile](../output/playwright/basket-vide-390.png), [tablette](../output/playwright/basket-vide-768.png), [ordinateur](../output/playwright/basket-vide-1440.png).

[Résultats de non-régression du catalogue](../output/playwright/basket-catalogue-regression.json) : recherche, filtres partagés, retour depuis une fiche, quantités, navigation mobile et page inconnue. Les scripts de l’accueil ont été adaptés pour continuer de tester l’aperçu via le header ; ils n’ont pas été réexécutés pour ce lot.

Limites : tests dans Edge avec viewports simulés, sans appareils physiques iOS/Android ; audit automatique non équivalent à une certification WCAG. Données locales de démonstration, sans persistance au rechargement, backend, checkout ou commande réelle.

Prochaine étape proposée : concevoir le choix du mode de service et ses informations, puis la finalisation de commande. Aucun déploiement ni push distant. Le serveur de développement reste disponible sur le port 3001.
