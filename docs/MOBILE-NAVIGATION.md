# Menu de navigation mobile — 8 décembre 2026

## Périmètre

Correction du menu de navigation ☰, conformément à la clarification du propriétaire. La fenêtre centrée contenant de grands liens en Fraunces est remplacée par un panneau latéral adapté à la navigation. La liste des plats, l’identité validée et les fonctionnalités de phase 1 sont conservées.

## Résultat

- Panneau gauche de 360 px maximum, hauteur `100dvh`, voile cliquable et safe areas.
- Logo officiel intact, en-tête et bouton de fermeture de 48 px toujours visibles. Le corps du panneau défile indépendamment sur petits écrans, en paysage ou avec du texte agrandi.
- Liens DM Sans 16 px, zones tactiles de 56 px, espacement de 8 px, icônes Lucide et section active indiquée visuellement et par `aria-current="location"`.
- Dialogue natif : page arrière inerte, blocage du défilement avec compensation de la barre de défilement, focus initial sur la fermeture, boucle Tab/Maj+Tab, Échap et retour au déclencheur.
- Liens conservant les ancres et l’historique du navigateur. Après sélection, fermeture du panneau et focus sur la section demandée sans mouvement supplémentaire.
- Fermeture automatique à partir de 1024 px ; entrée de 240 ms et sortie de 180 ms, désactivées avec la préférence de mouvement réduit.
- Identifiants uniques pour les titres des dialogues afin de séparer navigation, panier et informations.

Fichiers principaux : `src/components/layout/mobile-navigation.tsx`, `header.tsx`, `src/components/ui/dialog.tsx`, `src/features/cart/demo-provider.tsx` et `src/app/globals.css`. Aucune dépendance applicative ajoutée. Les recommandations ciblées d’UI UX Pro Max sont documentées dans [SKILLS.md](SKILLS.md).

## Vérifications réalisées

| Contrôle | Résultat |
|---|---|
| `npm run lint` | Réussi |
| `npm run typecheck` | Réussi |
| `npm test` | 8 tests réussis, 2 fichiers |
| `npm run build` | Réussi, accueil pré-rendu statiquement |
| `scripts/mobile-navigation-qa.js` | 117 vérifications réussies sur le build de production |
| axe-core, règles WCAG A/AA 2.0/2.1/2.2 | 9 audits, aucune violation détectée |
| Console et réponses HTTP pendant le scénario final | Aucune erreur |

Navigateur utilisé : Microsoft Edge 158.0.4370.61. Formats vérifiés : 320×640, 390×844, 430×932, 768×1024, 844×390 et 1440×1000. Contrôles supplémentaires : texte à 200 %, mouvement réduit, fermeture par Échap/bouton/voile, focus, ancres, historique, redimensionnement vers desktop et fonctionnement du panier et des informations.

Captures inspectées visuellement : [320 px](../output/playwright/mobile-navigation-320.png), [390 px](../output/playwright/mobile-navigation-390.png), [768 px](../output/playwright/mobile-navigation-768.png), [paysage](../output/playwright/mobile-navigation-844.png), [ordinateur](../output/playwright/mobile-navigation-desktop-1440.png) et [texte agrandi](../output/playwright/mobile-navigation-text-200.png). Résultats détaillés : [mobile-navigation-qa.json](../output/playwright/mobile-navigation-qa.json).

Le script ciblé utilise l’origine de la page déjà ouverte. Les contrôles ont tourné sur un serveur temporaire de production au port 3002 ; le serveur de développement reste disponible au port 3001. Le clic sur le bouton sticky utilise ses coordonnées visibles pour éviter le repositionnement du document par l’automatisation.

Ces audits et vérifications sur Edge ne constituent pas une certification WCAG complète ni des essais sur des appareils iOS/Android physiques. Prochaine étape proposée : valider le confort du panneau sur les téléphones réellement utilisés par les clients. Aucun déploiement ni phase suivante engagé.
