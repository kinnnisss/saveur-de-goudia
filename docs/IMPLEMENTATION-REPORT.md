# Bilan de la phase 1 — 7 décembre 2026

## Résultat et périmètre

Application locale fonctionnelle : fondations Next.js, design system Modern Heritage, accueil responsive complet et panier de démonstration. La phase 1 est terminée pour revue du propriétaire. Aucune phase suivante engagée, aucune connexion Supabase, transaction, collecte client, publication ou push distant.

Les documents initiaux `AGENTS.md`, `HOMEPAGE.md`, `ROADMAP.md`, `PROMPT-DEPART.md` et le PNG officiel sont conservés. Le dépôt ne contenait initialement aucun code ; initialisation manuelle pour éviter d’écraser les fichiers présents. Aucun commit effectué ; les livrables restent dans l’espace de travail.

## Skills

Installés via le mécanisme officiel : `frontend-design` depuis `anthropics/skills` et `playwright` depuis `openai/skills`. Sources et instructions inspectées avant installation ; instructions installées lues intégralement.

Effectivement mobilisés : `skill-installer`, `frontend-design`, `playwright`, `imagegen` et `sites:sites` en mode local-only. Voir [SKILLS.md](SKILLS.md) pour les sources, la couverture des domaines, les permissions et limites. Aucun skill redondant de déploiement, Figma ou backend ajouté.

## Technologies effectives

Versions exactes verrouillées dans `package-lock.json` :

| Technologie | Version | Rôle |
|---|---|---|
| Node.js / npm | 22.23.5 / 10.9.9 | Environnement de validation |
| Next.js | 16.5.1 | App Router, composants serveur, build statique de l’accueil |
| React / React DOM | 19.3.1 | Îlots interactifs |
| TypeScript | 5.9.3 | Mode strict |
| Tailwind CSS / plugin PostCSS | 4.3.5 | Socle CSS et exposition des tokens |
| Lucide React | 1.88.0 | Icônes fonctionnelles |
| ESLint / eslint-config-next | 9.39.5 / 16.5.1 | Qualité et règles Next/React |
| Vitest | 5.1.2 | Tests des règles du panier et de la monnaie |
| Playwright CLI | 0.1.25 | Tests navigateur et captures |
| axe-core | 4.14.1 | Audits automatisés d’accessibilité |
| Microsoft Edge | 158.0.4370.61 | Navigateur réellement utilisé |

ESLint 10 a été évalué, mais les peer dependencies des plugins import/react/jsx-a11y de Next l’excluent. ESLint 9.39.5 est conservé pour un arbre compatible et un `npm ci` reproductible. npm signale sa fin de maintenance : migration à prévoir dès que la configuration Next et ses plugins acceptent ESLint 10. Aucun contournement `--force` ou `--legacy-peer-deps` conservé.

Motion, shadcn/ui, Zustand, Zod et React Hook Form ne sont pas installés : aucun besoin de cette phase ne justifie ces dépendances. Prettier a été utilisé ponctuellement pour formater le code, sans ajout au manifeste.

## Fonctionnalités et composants

- Annonce, header sticky 64/80 px, logo officiel, navigation desktop, menu modal et navigation basse mobile/tablette.
- Hero asymétrique, quatre services, trois plats fictifs et leurs états disponible/limité/épuisé, catégories avec photos circulaires et défilement interne mobile.
- Histoire familiale avec complément dépliable, trois pistes de formules sans tarifs ni souscription, contact limité à Dakar/Sénégal, footer et mentions provisoires.
- Avis masqués : tableau vide, aucune fabrication de témoignage.
- Panier local en mémoire : ajout, compteurs synchronisés, limites démo, retrait, suppression, total FCFA, vidage, état vide, remise à zéro au rechargement.
- Fonctionnalités futures expliquées dans de vrais dialogues ; aucune fausse destination ni action de paiement.
- Animations CSS, zoom 1,035 maximum, feedback d’ajout annoncé, préférence de mouvement réduit respectée.
- Métadonnées françaises, langue `fr`, icône, `noindex/nofollow` pour le prototype. Pas de données structurées commerciales fondées sur des informations fictives.

Composants principaux : `Button`, `Dialog`, `InfoButton`, `Header`, `Footer`, `DishCard`, `AddToCart`, `DemoProvider` et `HomePage`. L’architecture sépare composition serveur, données démo, règles pures du panier et interactions client. Les catégories utilisent des identifiants ouverts, sans imposer une cuisine unique.

## Fichiers livrés

| Emplacement | Contenu |
|---|---|
| `src/app/` | Routes, layout, polices, métadonnées, page 404 et styles/tokens |
| `src/components/` | Composants UI et structure commune |
| `src/features/` | Accueil, menu démo, panier et tests |
| `src/lib/` | Configuration locale/devise/fuseau et format monétaire |
| `public/images/` | Sept WebP générés et illustratifs |
| `public/brand/icon-goudia.png` | Copie réduite 96 × 96 du logo pour l’onglet |
| Configurations racine et lockfile | Next, TypeScript, Tailwind, ESLint, Vitest, scripts npm |
| `scripts/browser-qa.js` | Parcours et audits navigateur reproductibles via CLI |
| `scripts/performance-qa.js` | Mesures locales de chargement |
| `README.md`, `docs/` | Installation, plan, skills, design system, provenance et bilan |
| `output/playwright/` | Captures et rapports JSON |

Le logo original a le même SHA-256 avant et après : `386DEF9470CA0C8BDD45CB03729EFE10B8F93D38EB09D515C7C28905EF80A89F`.

## Vérifications techniques

| Vérification exécutée | Résultat final |
|---|---|
| `npm ci` | Réinstallation réussie depuis le lockfile ; 0 vulnérabilité signalée par l’audit npm de cette installation |
| `npm ls eslint --all` | Arbre compatible après retour à ESLint 9 |
| `npm run lint` | Réussi, aucune erreur ni avertissement de lint |
| `npm run typecheck` | Réussi, types de routes générés puis `tsc --noEmit` |
| `npm test` | 2 fichiers, 8 tests réussis |
| `npm run build` | Réussi ; `/` et `/_not-found` pré-rendus statiquement |

Tests unitaires : total et quantités multi-plats, refus d’un identifiant inconnu et d’un plat épuisé, limite de quantité, retrait jusqu’à suppression sans négatif, suppression sans mutation des autres lignes, vidage, exclusion des lignes invalides, format FCFA sans décimales.

## Vérifications navigateur et accessibilité

**88 assertions réussies**, dont **12 audits axe-core sans violation**, dans une session Edge neuve sur la version de production finale. Rapport complet : [browser-qa.json](../output/playwright/browser-qa.json).

- Sept largeurs : 320, 390, 430, 768, 1024, 1440 et 1920 px. Aucun débordement horizontal de la page, image cassée ou ancre sans cible. Les catégories conservent leur défilement interne intentionnel.
- Un seul H1 ; polices attendues ; toutes les cibles mesurées au moins 44 px (tolérance 0,5 px pour arrondis de mesure). Images chargées avant capture.
- WCAG A/AA automatisé, dont contrastes : accueil aux sept largeurs, panier desktop, panier vide, navigation mobile, panier mobile et information compte.
- Panier : total 11 500 FCFA pour 1 thiéboudienne + 3 yassa, puis 8 500 après retrait et 6 000 après suppression. Quantités limitées et plat épuisé correctement bloqués.
- Tab dans le dialogue, Échap, restauration du focus, lien d’évitement premier au clavier et transfert du focus au contenu. Maj+Tab vérifié séparément : retour au dernier bouton du dialogue.
- Navigation mobile vers le menu, fenêtres compte/catégorie/formule/mentions, récit dépliable et réduction des animations.
- **0 erreur et 0 avertissement console**, **0 réponse réseau en erreur** dans le parcours final. Aucune ressource distante chargée par la page.

Cela ne constitue pas une certification WCAG : pas de campagne avec lecteur d’écran réel, d’appareil physique, Safari ou Firefox dans cette session.

## Vérification visuelle

Captures produites aux sept largeurs. Inspection visuelle effective des compositions mobile 390 px, tablette 768 px et desktop 1440 px, ainsi que des paniers desktop et mobile.

- Desktop : hiérarchie Fraunces lisible, grand plat à droite, trois cartes alignées, récit chocolat équilibré et contact sans fausse carte.
- Tablette : composition verticale, deux plats par rangée, catégories visibles, formules compactes et navigation basse.
- Mobile : CTA pleine largeur, plats empilés, catégories tactiles, formulaire absent, panier plein écran et navigation fixe avec espace réservé.
- Les premières captures avaient des images hors écran encore en lazy loading : la procédure finale fait défiler et décode toutes les images avant capture.

Captures finales : [mobile](../output/playwright/home-390.png), [tablette](../output/playwright/home-768.png), [desktop](../output/playwright/home-1440.png), [panier mobile](../output/playwright/cart-390.png), [panier desktop](../output/playwright/cart-1440.png), [navigation mobile](../output/playwright/navigation-390.png). Les images plein écran incluent naturellement la barre fixe à la position du viewport de capture.

## Performance mesurée

Six chargements du build de production local : trois à 390 px et trois à 1440 px, cache navigateur désactivé, cache serveur chaud, sans ralentissement CPU/réseau. Rapport brut : [performance.json](../output/playwright/performance.json).

| Mesure | Mobile 390 px | Desktop 1440 px |
|---|---|---|
| LCP médian local | 120 ms | 144 ms |
| LCP observé min–max | 108–172 ms | 116–152 ms |
| CLS observé | 0 | 0 |
| Transfert initial observé | 357 842 octets | 528 810 octets |
| JavaScript transféré | 155 772 octets | 155 772 octets |
| Requêtes pendant la fenêtre de mesure | 18 | 23 |

La réduction de l’icône d’onglet économise environ 1,44 Mo par chargement sans cache. Les photos hors écran restent chargées à la demande ; ces poids ne correspondent pas à un défilement complet de toute la page.

Ces chiffres localhost ne prédisent ni un réseau mobile à Dakar ni la production. L’objectif LCP ≤ 2,5 s au 75e percentile n’est donc **pas validé en conditions réelles**. Aucun score Lighthouse, INP terrain ou résultat multi-appareil n’est revendiqué.

## Problèmes rencontrés et corrections

1. Réseau et accès loopback limités dans le sandbox : installations/build et navigateur exécutés avec les permissions prévues. Chrome absent : Edge installé utilisé. Port 3000 occupé : serveur du projet sur 3001, sans arrêter l’autre service.
2. Deux erreurs de lint initiales : lien vers `/` remplacé par `next/link` et identifiant de notification rendu déterministe. Configuration Vitest passée en ESM pour supprimer un avertissement.
3. Espace manquant dans le titre des catégories mobile : correction du texte autour du saut de ligne masqué.
4. Focus natif pouvant atteindre les contrôles du navigateur : boucle Tab/Maj+Tab explicite et restauration du focus. Lien d’évitement complété par une cible `tabIndex=-1`.
5. Audit des contrastes lancé pendant une animation : mesure désormais après stabilisation. Mesures de cibles tolérantes aux fractions de pixel.
6. Favicon manquant, puis PNG original trop volumineux pour cet usage : copie réduite proportionnelle de 11 539 octets, sans modification du logo source.
7. Préchargement d’image signalé dans une ancienne session redimensionnée : priorité de chargement du hero ajustée ; session finale sans avertissement.
8. Après formatage, point-virgule final incompatible avec l’évaluateur Playwright CLI : scripts corrigés, convention documentée dans le README.

## Décisions techniques prises dans le périmètre

npm retenu car aucun gestionnaire n’existait. Panier en mémoire plutôt qu’une persistance non demandée ; limites 20/3 purement illustratives. Dialogues natifs complétés pour le clavier, sans bibliothèque supplémentaire. Navigation basse également sur tablette sous 1024 px. Grilles CSS correspondant aux subdivisions utiles plutôt qu’un balisage de grille vide. Images générées plutôt que photos externes aux droits incertains. `noindex` tant que les contenus restent fictifs. Aucun tarif ou avantage d’abonnement inventé.

## Limites et prochaine phase proposée

Les images sont des évocations et non des photos du restaurant ; recettes, prix, stocks et noms des formules sont des exemples. Adresse exacte, horaires, contacts, photographies officielles, mentions légales et conditions commerciales restent à fournir et valider. Le panier ne passe aucune commande et ne persiste pas. La présence du drapeau `isDemo` est informative : il ne doit pas être considéré comme une bascule de mise en production.

Après validation de cette phase uniquement : concevoir les écrans de catalogue et parcours client de phase 2, en clarifiant les contenus réels. Backend, autorisations serveur, stock transactionnel et paiements appartiennent aux phases ultérieures.

Commandes de lancement : `npm ci`, puis `npm run dev` ; ou `npm run build` puis `npm run start -- --port 3001`. Aucune action de phase 2 n’a été exécutée.
