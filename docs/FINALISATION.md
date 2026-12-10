# Finalisation de commande en démonstration

## Conception — 9 décembre 2026

Lot autorisé : `/commande/finalisation`, formulaire adapté au mode choisi, validation accessible et résultat local de simulation. Aucun paiement, commande, réservation, contact externe ou intégration réelle. Les zones, frais, horaires et disponibilités restent à confirmer. Aucun numéro de commande, délai garanti ou adresse du restaurant inventé.

Palette conservée : rouge #8B2118, or #D99B36, chocolat #512B1B, crème #FBF5EB, blanc #FFFFFF. Fraunces pour titres et noms de plats ; DM Sans pour textes, prix et champs. Logo officiel et tokens inchangés.

Composition : un formulaire de lecture continue à gauche, avec sections séparées, et le récapitulatif illustré du repas à droite. Sur téléphone/tablette, le récapitulatif et l’action suivent le formulaire. Alignement à gauche, champ de 48 px minimum, aucun panneau fixe supplémentaire. Bandeau de démonstration explicite et bouton « Simuler la finalisation ».

```text
Ordinateur                              Téléphone
[Panier > Service > Finalisation]       [Fil d’Ariane, titre]
[Titre + information démo]              [Information démo]
[Service choisi | Récapitulatif]        [Service choisi / Modifier]
[Nom, téléphone | Articles     ]        [Coordonnées]
[Champs adaptés | Frais inconnus]       [Champs du service]
[Précision      | Total articles]       [Précision facultative]
[Paiement démo  | Simuler       ]       [Récapitulatif et Simuler]
```

Revue du brief : poursuivre l’interface de commande Modern Heritage, sans hero promotionnel ni nouvelle palette. Le premier résultat UI UX Pro Max pour `restaurant checkout form` concerne un constructeur de formulaires : écarté. Recherche resserrée `restaurant food ordering`, identité du projet prioritaire. Recommandations vérifiées : résumé des erreurs focalisable avec liens, erreurs près des champs, conservation des saisies et validation non prématurée. Les étapes représentent exclusivement des écrans existants.

Parcours : le choix du service mène désormais à la finalisation. Le panier ayant déjà un mode propose aussi la finalisation, avec modification du mode en action secondaire. Accès direct sans panier : lien vers le menu ; sans mode : lien vers le choix du service. Aucune redirection automatique qui ferait perdre le contexte.

Informations : nom et téléphone pour tous ; quartier/commune et adresse pour la livraison ; conditions de retrait pour le retrait ; nombre de personnes pour sur place, sans réservation. Précision facultative commune. Les formats et limites de saisie sont des règles du prototype, pas une capacité ou une disponibilité commerciale. Exemple explicitement fictif disponible uniquement pour remplir les champs vides.

État : brouillon en mémoire dans le contexte existant pour conserver les saisies lors des retours au panier/service. Aucun stockage durable, aucune saisie dans l’URL ou les journaux, aucune requête d’envoi. Les champs d’un autre mode ne sont ni validés ni repris dans le résultat. Simulation locale figée ; toute modification du panier ou du service réinitialise cet écran de résultat et conserve le brouillon. Le panier n’est pas vidé après l’essai. Rechargement : tout est réinitialisé.

Vérification prévue : validation pure par Vitest (formats, limites, champs selon service, calcul du panier et normalisation), lint, TypeScript, build ; navigation, erreurs, clavier, résultat, conservation du brouillon, changement du panier, absence d’envoi réseau et de stockage ; axe-core et captures à 390/768/1440 px, 320 px, paysage et texte à 200 %.

## Réalisation

- Route serveur pré-rendue, métadonnées françaises, fil d’Ariane et progression partagée Panier / Service / Finalisation. Formulaire interactif isolé dans `CheckoutView`, règles pures dans `checkout.ts` et exemple fictif dans `demo-data.ts`. Aucune dépendance ajoutée.
- Formulaire contrôlé : nom et téléphone, adresse uniquement en livraison, nombre de personnes uniquement sur place, précision facultative. Format de téléphone souple avec indicatif, espaces et séparateurs. Les limites du nombre de personnes sont celles d’un champ de démonstration, sans indication de capacité du restaurant.
- Validation au départ du champ lorsqu’il est renseigné, puis au clic sur « Simuler la finalisation ». Les champs déjà invalides se corrigent pendant la saisie. Résumé annoncé et focalisé, liens vers chaque contrôle, attributs `aria-invalid` et `aria-describedby`, champs requis et libellés explicites. Les informations saisies restent présentes après un échec.
- « Essayer avec un exemple » remplit uniquement les champs vides utiles au mode actif. Le nom, l’adresse et le téléphone de cet exemple sont explicitement fictifs ; aucun contact commercial inventé.
- Brouillon partagé en mémoire avec les pages du panier et du service. Les changements de quantité actualisent le total. Toute modification du panier ou du service invalide un résultat antérieur, sans effacer le brouillon. Le résultat ne reprend jamais l’adresse ou le nombre de personnes d’un autre service.
- Écran de résultat local avec détails de l’essai, articles, quantités et total en FCFA. Aucune commande, réservation, préparation ou transaction n’est créée. Reprise du formulaire avec focus, retour au menu et accès au panier conservé. Accès direct sans panier ou sans mode : explication et action adaptée.
- Palette, Fraunces, DM Sans, logo, navigation et masquage des barres de défilement conservés. Une colonne sur téléphone/tablette, deux dès 1024 px ; champs qui se replient selon la largeur disponible et la taille du texte. Cibles de 44 px minimum, champs de 52 px et action principale de 48 px minimum. Aucun panneau fixe supplémentaire.
- Revue visuelle à 390, 768 et 1440 px : les aides ont été placées après les champs pour aligner nom et téléphone dans les colonnes, puis les contrôles navigateur ont été rejoués sur le build final.

## Vérifications réalisées

| Contrôle | Résultat |
|---|---|
| ESLint | Réussi, sans erreur ni avertissement |
| TypeScript strict | Réussi |
| Vitest | 36 tests réussis dans 4 fichiers, dont 20 tests de finalisation |
| Build Next.js | Réussi, `/commande/finalisation` pré-rendu |
| Parcours finalisation | 266 contrôles réussis, 47 configurations |
| axe-core WCAG A/AA, finalisation | 24 audits sans violation détectée |
| Non-régression choix du service | 238 contrôles réussis, 39 configurations |
| axe-core WCAG A/AA, service | 17 audits sans violation détectée |
| Console et HTTP, deux parcours | Aucune erreur |
| Envoi de données, scénario finalisation | Aucune requête autre que GET/HEAD ; aucun localStorage/sessionStorage ni donnée de formulaire dans l’URL |
| Site de développement | HTTP 200 sur `http://localhost:3001/commande/finalisation` |

Vérification du build final avec Microsoft Edge et serveur de production temporaire sur le port 3002. Formulaires livraison, retrait et sur place : 320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×1000, 1920×1080 et texte à 200 % à 390/768 px. Résultats vérifiés à 390/768/1440 px et texte à 200 % à 390/768 px ; état vide à 390/768/1440 px. Contrôles complémentaires sur l’état sans service et les erreurs. Cibles tactiles, débordements, espace réservé à la navigation basse, barres masquées et mouvement réduit vérifiés.

Scénarios : parcours depuis le menu, erreurs et focus, liens du résumé vers les champs, conservation des saisies après échec, exemple ne remplaçant pas une saisie, retour au panier avec changement du total, changement des trois services, exclusion des anciennes informations d’un autre mode, reprise du formulaire, invalidation du résultat après changement de quantité, panier vidé, absence de stockage et réinitialisation au rechargement. La non-régression du service vérifie également radios au clavier, abandon du choix, historique, détails et récapitulatif.

Rapports : [finalisation](../output/playwright/checkout-qa.json), [service](../output/playwright/checkout-service-regression.json). Formulaire livraison : [mobile](../output/playwright/checkout-livraison-390.png), [tablette](../output/playwright/checkout-livraison-768.png), [ordinateur](../output/playwright/checkout-livraison-1440.png). Résultat : [mobile](../output/playwright/checkout-resultat-livraison-390.png), [tablette](../output/playwright/checkout-resultat-livraison-768.png), [ordinateur](../output/playwright/checkout-resultat-livraison-1440.png). Autres états : [retrait](../output/playwright/checkout-retrait-390.png), [sur place](../output/playwright/checkout-sur-place-390.png), [erreurs](../output/playwright/checkout-erreurs-390.png), [panier vide](../output/playwright/checkout-vide-390.png).

## Limites et suite

Essai entièrement local : aucune persistance après rechargement, aucun backend ni paiement. Les informations commerciales doivent être validées avant toute utilisation réelle. Les vérifications utilisent des viewports simulés dans Edge, sans appareils physiques iOS/Android ; les audits automatiques ne constituent pas une certification WCAG.

Prochaine étape proposée : concevoir le suivi de commande en mode démo. Ce lot n’a pas été commencé. Aucun déploiement, push distant ou service payant.
