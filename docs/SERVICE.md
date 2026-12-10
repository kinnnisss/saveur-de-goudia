# Choix du mode de service

**Évolution du 9 décembre 2026 :** le lot [Finalisation](FINALISATION.md) prolonge maintenant ce parcours. « Continuer vers la finalisation » enregistre la préférence et ouvre `/commande/finalisation` ; la progression comporte trois étapes. Depuis le panier, la finalisation est l’action principale si un service est déjà enregistré, avec une action distincte pour le modifier. Le rapport ci-dessous décrit le lot initial et son ancien retour au panier. `scripts/service-qa.js` a été adapté à la nouvelle navigation.

Non-régression après cette évolution : 238 contrôles réussis, 39 configurations, 17 audits axe sans violation détectée, aucune erreur console/HTTP. [Rapport actualisé](../output/playwright/checkout-service-regression.json).

## Conception — 9 décembre 2026

Lot autorisé : page `/commande/service`, reliée au panier, proposant livraison, retrait et sur place. Aucun checkout, paiement, réservation de table, collecte de coordonnées ou commande réelle dans ce lot. Les conditions commerciales non validées restent « À confirmer ». Le choix est une préférence locale de démonstration, conservée pendant la navigation et réinitialisée au rechargement comme le panier.

Identité conservée : rouge #8B2118, or #D99B36, chocolat #512B1B, crème #FBF5EB, blanc #FFFFFF. Fraunces pour les titres et modes, DM Sans pour descriptions, contrôles et prix. Tokens existants, logo intact.

Direction : un choix de service calme et lisible, dans la continuité du panier. Trois grandes lignes radio illustrées par les icônes Lucide, suivies des informations du mode sélectionné. Récapitulatif des vrais articles du panier de démonstration à droite sur ordinateur, sous les choix sur mobile et tablette. Texte aligné à gauche, une seule action principale, pas de barre fixe supplémentaire.

```text
Ordinateur                                Mobile
[Accueil / Panier / Service]               [Panier > Mode de service]
[À votre façon.]                          [À votre façon.]
[Panier > Mode de service]                [Information démo]
[Information démo]                        [Livraison      ○]
[Livraison      ○ | Votre sélection]      [Retrait        ○]
[Retrait        ○ | Articles/photos]      [Sur place      ○]
[Sur place      ○ | Total articles ]      [Informations du choix]
[Détails du choix | Choix / Frais   ]      [Récapitulatif]
[Retour au panier| Enregistrer    ]       [Enregistrer mon choix]
```

Revue du brief : le résultat UI UX Pro Max reconnaît « Restaurant/Food Service » et recommande une progression lisible. Son style vif, ses nouvelles polices et sa palette proposée ne correspondent pas aux décisions validées : on conserve intégralement Modern Heritage et on évite un hero marketing. Les étapes n’indiquent que les pages existantes, sans étape de paiement fictive. Le contenu distinctif est le lien entre le repas choisi et la manière de le savourer.

Interactions prévues : radios natifs dans un fieldset, aucun choix précoché au premier passage, focus visible sur toute la ligne, sélection au clavier avec les flèches, détails adaptés au choix. Enregistrer renvoie au panier et y affiche le mode enregistré, modifiable. Revenir sans enregistrer ne modifie pas le choix enregistré. Si le panier est vide, accès au menu avec explication ; aucune validation possible. Les frais inconnus ne deviennent jamais zéro et ne sont pas inclus dans le total des articles.

Validation prévue : lint, TypeScript, build, tests existants ; parcours panier/service/retour, changement et abandon de choix, panier vidé depuis l’aperçu, rechargement, clavier, axe-core et captures à 390/768/1440 px, débordements de 320 à 1920 px, paysage et texte agrandi.

## Réalisation

- Route serveur pré-rendue avec métadonnées, fil d’Ariane et deux étapes correspondant aux pages existantes. Îlot client `ServiceChoice` pour la sélection et le récapitulatif ; aucune dépendance ajoutée.
- Trois modes et leurs textes centralisés dans `src/features/service/service-options.ts`. Radios natifs, sélection unique, aucune valeur précochée, libellés et descriptions associés. L’erreur au premier enregistrement sans choix est annoncée et le focus revient au premier radio.
- Détails adaptés à chaque mode, conditions non validées clairement signalées. Aucun tarif zéro implicite, adresse, délai, créneau ou disponibilité inventé. Aucun champ personnel ni API externe.
- Préférence enregistrée dans `DemoProvider`, distincte du brouillon de la page. Navigation interne et modifications du panier la conservent ; une sortie sans enregistrement laisse la préférence antérieure intacte. Le rechargement réinitialise panier et choix. Vider le panier conserve la préférence locale mais retire l’action d’enregistrement tant qu’il n’y a aucun article.
- L’action principale du panier ouvre la page ; après enregistrement, retour à `#basket-service`, avec défilement natif et transfert explicite du focus à la préférence enregistrée. Le lien devient « Modifier mon mode de service ». Le lien Panier de la navigation basse indique l’appartenance au parcours.
- Récapitulatif illustré synchronisé avec les quantités de l’aperçu, hors frais éventuels. Colonne latérale à partir de 1024 px ; sous les choix sinon. Aucun conteneur à hauteur fixe ni nouvelle barre fixe. Cibles de 44 px minimum, mouvement réduit, zoom, couleurs forcées et barres de défilement masquées conservés.
- Revue visuelle : en-tête compact sur téléphone, fil d’Ariane conservé et étapes redondantes masquées sous 640 px. Lignes du repas adaptées à la largeur de leur conteneur et à la taille du texte : prix à côté du nom seulement si l’espace le permet, sinon en dessous. Correction vérifiée à texte agrandi, sans tronquer les intitulés.

Les données commerciales devront être validées avant de transformer ce prototype en parcours de commande réel. Prochaine étape proposée : finalisation de commande de démonstration selon le mode choisi, sans la commencer dans ce lot.

## Vérifications réalisées

| Contrôle | Résultat |
|---|---|
| ESLint | Réussi, sans erreur ni avertissement |
| TypeScript strict | Réussi |
| Vitest | 16 tests réussis dans 3 fichiers |
| Build Next.js | Réussi, `/commande/service` pré-rendu |
| Parcours de choix du service | 236 contrôles réussis, 39 configurations |
| axe-core WCAG A/AA sur ce parcours | 17 audits sans violation détectée |
| Non-régression du panier | 109 contrôles, 18 configurations, 8 audits axe sans violation détectée |
| Console et réponses HTTP dans les deux scénarios | Aucune erreur |
| Aperçu de développement | `/commande/service` répond HTTP 200 sur le port 3001 |

Vérifications sur Microsoft Edge et build de production local temporaire (port 3002). États initial, livraison, retrait et sur place : 320×568, 390×844, 768×1024, 844×390, 1024×768, 1440×1000, 1920×1080 et texte à 200 % à 390/768 px. État vide à 390/768/1440 px. Revue visuelle des trois tailles demandées, puis corrections de compacité mobile et de repli des prix avec le texte agrandi.

Scénarios : erreur sans sélection, radios au clavier, unicité du choix, enregistrement des trois modes, retour du focus visible entre les navigations, modification et abandon, historique arrière/avant, récapitulatif synchronisé avec l’aperçu, vidage du panier et réinitialisation au rechargement. Mouvement réduit et apparence native des radios en couleurs forcées vérifiés. Les audits attendent la fin du défilement natif ; les régions volontairement réservées aux lecteurs d’écran sont exclues des mesures de débordement visuel.

Rapports : [service](../output/playwright/service-qa.json), [non-régression panier](../output/playwright/service-basket-regression.json). Captures livraison : [mobile](../output/playwright/service-livraison-390.png), [tablette](../output/playwright/service-livraison-768.png), [ordinateur](../output/playwright/service-livraison-1440.png). Autres états : [retrait](../output/playwright/service-retrait-390.png), [sur place](../output/playwright/service-sur-place-390.png), [panier vide](../output/playwright/service-vide-390.png).

Limites : viewports simulés dans Edge, sans appareils physiques iOS/Android. Les audits automatiques ne constituent pas une certification WCAG. Pas de déploiement, push distant, backend ou intégration externe réelle. Le checkout, les informations personnelles et la confirmation de commande restent hors de ce lot.
