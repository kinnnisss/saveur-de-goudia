# Skills — phase 1

## Sélection et provenance

Inventaire des skills fourni par l’environnement et dossier utilisateur inspectés. Catalogue officiel `openai/skills/skills/.curated` interrogé via `skill-installer/scripts/list-skills.py`. Les domaines demandés sont des critères de recherche, pas une obligation d’installer un skill par technologie.

| Nom exact | Source | Statut | Mobilisation effective | Limites |
|---|---|---|---|---|
| `skill-installer` | OpenAI, skill système local `C:/Users/DELL/.codex/skills/.system/skill-installer/SKILL.md` ; [dépôt officiel](https://github.com/openai/skills/tree/main/skills/.system/skill-installer) | Préinstallé | Inventaire officiel, lecture distante avant installation, installation des deux compléments avec le mécanisme fourni | Scripts réseau exécutés avec autorisation de l’environnement |
| `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Installé dans `C:/Users/DELL/.codex/skills/frontend-design` | Plan avant code, hiérarchie typographique, photographie centrale, sections variées, critique par captures | Les préférences génériques du skill cèdent devant la palette, les polices, l’italique rouge et les textes explicitement validés |
| `playwright` | [openai/skills](https://github.com/openai/skills/tree/main/skills/.curated/playwright) | Installé dans `C:/Users/DELL/.codex/skills/playwright` | CLI, snapshots avant actions, interactions, captures, revue, audits automatisés, console et mesures | Wrapper Bash transposé à son équivalent PowerShell `npm exec playwright-cli`. Edge utilisé car Chrome absent. Pas de dépendance `@playwright/test` redondante |
| `imagegen` | OpenAI, skill système local `C:/Users/DELL/.codex/skills/.system/imagegen/SKILL.md` | Préinstallé | Génération intégrée de sept visuels, consignes de lumière et composition, copie dans le projet, WebP et provenance documentée | Illustrations, pas de photos réelles du restaurant. Pas de fallback API ni de secret |
| `sites:sites` | Plugin OpenAI Sites 1.1.7 ; `C:/Users/DELL/.codex/plugins/cache/openai-curated-remote/sites/1.1.7/skills/sites/SKILL.md` | Préinstallé | Workflow local-only, présentation éditoriale, préparation, aperçu, validation et livraison locale | Framework imposé Next.js respecté ; aucun enregistrement, hébergement, synchronisation distante ou déploiement |

Les `SKILL.md` sélectionnés ont été lus intégralement. Les références `imagegen/references/prompting.md`, `playwright/references/cli.md`, `sites/references/design/presentation-led.md` et `sites/references/preview/local.md` ont été appliquées. Les skills nouvellement installés sont utilisables au prochain tour ; leurs instructions ont été explicitement chargées et appliquées dans ce travail.

## Contrôle avant installation

- Sources directes des organisations OpenAI et Anthropic ; contenu de chaque `SKILL.md` inspecté avant exécution de l’installateur.
- `frontend-design` contient des recommandations de conception, sans nécessité de service externe applicatif.
- `playwright` demande Node/npx, disponibles. Son script wrapper a été lu : il appelle la CLI Playwright. La version du projet est verrouillée par npm.
- Aucune clé, accès aux comptes, déploiement, hook de projet ou service payant ajouté.
- L’installation copie les skills dans le profil Codex ; elle ne remplace pas les consignes du dépôt.

## Couverture des domaines demandés

| Domaines | Application dans la phase |
|---|---|
| Frontend, UI/UX, branding, design system | `frontend-design` + `sites`, plan de composition, tokens, composants et revue visuelle |
| Next.js, React, TypeScript | Documentation officielle Next.js, App Router, composants serveur, îlots clients, strict TypeScript, lint |
| Tailwind / composants UI | Tailwind 4, tokens CSS via `@theme inline`, composants locaux ; shadcn/ui non nécessaire pour ce périmètre |
| Responsive | Styles mobile-first, sept viewports, captures et contrôle des débordements |
| Accessibilité | HTML sémantique, clavier, dialogue, axe-core WCAG A/AA, contrastes et cibles tactiles |
| Performance | `next/image`, WebP, lazy loading hors hero, `next/font`, sortie statique et mesures locales |
| Animation | CSS 150–600 ms selon le rôle, retour d’action et mouvement réduit ; Motion non nécessaire |
| Playwright / browser testing | Skill officiel installé et CLI utilisée réellement |
| Code review | Revue locale, ESLint, TypeScript, tests des règles du panier et vérifications utilisateur |
| SEO | Métadonnées, langue, titres sémantiques, icône officielle ; noindex sur le prototype |

Pas de skill générique Next/React/Tailwind/SEO identifié dans le catalogue OpenAI consulté. Ces domaines sont couverts par la documentation officielle et les vérifications du projet. Les skills Figma, déploiement et backend ne correspondent pas à la mission locale de phase 1 ; ils n’ont pas été installés.

Sources techniques : [installation Next.js](https://nextjs.org/docs/app/getting-started/installation), [next/font](https://nextjs.org/docs/app/api-reference/components/font), [next/image](https://nextjs.org/docs/app/api-reference/components/image), [registre npm Next.js](https://www.npmjs.com/package/next). Les versions effectives proviennent du registre npm interrogé puis du lockfile, plutôt que des exemples parfois anciens de la documentation.

## Correction du menu mobile — 8 décembre 2026

`ui-ux-pro-max`, explicitement demandé, a été trouvé dans le [dépôt officiel nextlevelbuilder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). Son `SKILL.md`, `references/quick-reference.md` et `references/pro-rules.md` ont été lus avant application. Installation par le script officiel `skill-installer`, depuis `.claude/skills/ui-ux-pro-max`, dans `C:/Users/DELL/.codex/skills/ui-ux-pro-max`. Le script de recherche local et ses imports ont été inspectés avant exécution.

Recherches ciblées exécutées avec `scripts/search.py` : `mobile navigation drawer active` et `keyboard focus modal` dans le domaine `ux`, puis `client navigation components` dans la stack `nextjs`. Application : liens DM Sans, repère de section active, cibles tactiles espacées, historique natif, focus visible et contenu dans le dialogue, retour logique du focus, safe areas et mouvement réduit. L’accueil reste serveur, la navigation interactive reste un îlot client. Les recommandations génériques cèdent devant les décisions Modern Heritage validées ; aucune nouvelle dépendance applicative.

`frontend-design` a guidé la hiérarchie et la revue visuelle ; `playwright` a servi aux contrôles sur Edge. La documentation Next.js fournie dans `node_modules/next/dist/docs/app/getting-started/server-and-client-components.md` a également été consultée. Voir [le bilan du menu mobile](MOBILE-NAVIGATION.md) pour les contrôles réellement réalisés et leurs limites.

## Refonte depuis la référence — 8 décembre 2026

`frontend-design` : plan de composition et revue contre la référence avant implémentation, puis critique sur captures. `ui-ux-pro-max` : recherche de design system `family restaurant heritage immersive`, puis recherche resserrée `restaurant culinary hospitality`. Les palettes et styles retournés ne correspondant pas à l’identité validée, ils sont écartés et non persistés. Application des règles générales des sections accessibilité, interactions et performance de `references/quick-reference.md`. Recherche Next.js `hero image responsive priority`, confrontée aux guides locaux Next sur les images et Server/Client Components ; `fetchPriority="high"` et chargement eager retenus pour le hero.

`imagegen` : un nouveau hero illustratif, mode intégré, inspection du résultat puis conversion WebP avec Sharp dans le projet ; prompt exact et provenance dans [IMAGE-PROMPTS.md](IMAGE-PROMPTS.md). `playwright` : revue visuelle, contrôles de responsive, interactions et audits axe sur le build de production. Aucun service applicatif externe ou dépendance ajouté.

## Affinement responsive — 8 décembre 2026

UI UX Pro Max : recherches ciblées `responsive layout mobile overflow` (domaine ux) et `responsive images sizes` (stack Next.js). Application des recommandations pertinentes sur le mobile-first, la détection des débordements sans les masquer, les dimensions réservées des images et les contrôles tactiles. Guide CSS local de Next.js consulté. Playwright : audit avant/après, revue visuelle et scénario de 19 configurations documentés dans [RESPONSIVE.md](RESPONSIVE.md). La direction artistique et les ressources visuelles de la refonte sont conservées.

## Catalogue et fiches — 8 décembre 2026

UI UX Pro Max : recherches de design system `restaurant menu food ordering`, puis `restaurant catalogue editorial`. Les propositions génériques ne correspondaient pas assez à l’identité existante : palettes, polices et modèles non appliqués. Recherche ciblée `filter search empty results` : résultats « No Results » et « Empty States » retenus. Recherche Next.js `dynamic routes server components`, confrontée aux guides locaux sur les routes dynamiques, paramètres de recherche et navigation. Application des règles générales d’accessibilité, de cibles tactiles, de feedback, de mouvement réduit et de responsive.

Frontend Design : conception documentée avant code et critique sur captures, avec identité conservée. Playwright CLI : tests du catalogue, des fiches, des filtres dans l’URL et du panier entre les pages sur Edge. Voir [CATALOGUE.md](CATALOGUE.md).

## Page panier — 8 décembre 2026

UI UX Pro Max : recherches de design system `restaurant shopping cart`, puis `commerce cart summary`. Les modèles de landing page et les palettes retournés ne correspondaient pas au panier demandé ; identité existante et règles générales du skill conservées. Recherche `undo delete confirmation` (ux) : résultat « Undo for Reversible Actions » appliqué aux suppressions et au vidage, avec annonce et restauration du focus. Recherche Next.js `context provider state` peu pertinente, resserrée en `server client components` : route et suggestions serveur, seul le panier interactif client, contexte déjà présent réutilisé.

Conception préalable et revue visuelle documentées dans [PANIER.md](PANIER.md). Playwright CLI et axe-core pour les contrôles responsive, clavier, focus, liens, récapitulatifs et annulations. Aucun nouveau package applicatif.

## Choix du mode de service — 9 décembre 2026

UI UX Pro Max : `restaurant service selection checkout` en design system reconnaît « Restaurant/Food Service ». Progression et informations utiles retenues ; style vif, palette et polices proposés écartés au profit de l’identité validée. `radio selection keyboard focus` (ux) renvoie « Focus States », adapté au focus de toute la carte ; recherche resserrée `radio group native input` : libellés visibles et contrôles natifs, sans résultat spécifiquement dédié au radiogroup. La sémantique radio repose donc sur le HTML natif et les règles générales du skill. `client context state` (Next.js) : page serveur et îlot client, contexte existant réutilisé. Guides locaux Next sur Server/Client Components et `useRouter` lus avant implémentation.

Frontend Design : plan et revue contre le brief avant code dans [SERVICE.md](SERVICE.md), puis critique sur captures. Playwright CLI : parcours de sélection, persistance pendant la navigation, abandon, erreurs, état vide, focus, responsivité et axe-core. Aucun package supplémentaire.

## Finalisation démo — 9 décembre 2026

UI UX Pro Max : `restaurant checkout form` retourne un constructeur de formulaires, résultat écarté. `restaurant food ordering` reconnaît le restaurant et le parcours de commande ; ses palettes et polices génériques cèdent devant Modern Heritage. Recherche UX `error summary validation` : résumé focalisable et liens d’erreurs, conservation des saisies après échec et validation non prématurée. Recherche React `controlled form state` : champs contrôlés, état local et contexte existant. Sections accessibilité, interactions et performance de la référence rapide, ainsi que les règles professionnelles, appliquées.

Frontend Design : plan avant code dans [FINALISATION.md](FINALISATION.md), puis revue visuelle à 390, 768 et 1440 px ; alignement des champs ajusté après inspection. Guides locaux Next.js Server/Client Components et `useRouter` consultés. Playwright CLI : navigation réelle entre menu, panier, service et formulaire, simulation, focus, responsive, absence d’envoi réseau et audits axe-core. Vitest pour les règles conditionnelles et le récapitulatif. Aucune dépendance ni intégration externe ajoutée.
