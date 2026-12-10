# Les Saveurs de Goudia — Instructions permanentes

## Projet
Restaurant à Dakar, Sénégal, initialement consacré à la cuisine sénégalaise traditionnelle. Services : sur place, retrait, livraison, abonnements repas. Mission : valoriser le savoir-faire familial et le patrimoine culinaire; ambition nationale et internationale. Ne pas enfermer l'identité visuelle ou le modèle de données dans une seule cuisine. Interface initiale en français, prix en FCFA (XOF), fuseau Africa/Dakar.

## Décisions validées
- Logo officiel : `public/brand/logo-goudia.png`. Ne pas redessiner, recolorer, déformer ni ajouter de drapeau, slogan ou symbole au logo. Le fichier est un PNG, pas un vectoriel.
- Direction artistique : Modern Heritage. Accueil éditorial et immersif, commande moderne et efficace. Accessible au grand public, sans ostentation.
- Fraunces pour titres, noms de plats et slogans; DM Sans pour navigation, textes, formulaires, prix et admin. Utiliser next/font.
- Palette : primaire #8B2118, accent #D99B36, texte #512B1B, fond #FBF5EB, surfaces #FFFFFF. Couleurs sémantiques séparées, contrastes accessibles.
- Stack : Next.js App Router, TypeScript strict, React, Tailwind CSS, shadcn/ui au besoin, Lucide React. Monolithe modulaire. Supabase PostgreSQL/Auth/Storage/Realtime prévu; PayDunya envisagé; hébergement Vercel Pro ou VPS à arbitrer. Zustand, Zod, React Hook Form, Motion, Recharts au besoin seulement. Vitest et Playwright pour tests pertinents.

## Architecture et qualité
- `src/app` pour routes, layouts et pages; `src/components` pour composants partagés; `src/features/<domaine>` pour composants, logique métier, services, repositories et validations selon besoin; `src/lib` pour infrastructure; `supabase/migrations` pour migrations lorsque la phase correspondante commence.
- Privilégier les Server Components; limiter les Client Components aux interactions nécessaires. Séparer UI et données. Ne pas surarchitecturer.
- Centraliser tokens, types et données de démonstration. Aucun secret en dur. `.env.example` sans vraies valeurs. Ne pas installer des dépendances inutiles. Respecter le gestionnaire de paquets existant et conserver le lockfile.
- Mobile-first, HTML sémantique, clavier, focus visible, contrastes, textes alternatifs, respect de prefers-reduced-motion. Cibles tactiles au moins 44 px, boutons principaux au moins 48 px.
- Les données fictives doivent être explicitement signalées dans le prototype et isolées des données réelles. Ne jamais inventer avis, adresse précise, horaires, coordonnées ou chiffres commerciaux. Aucun paiement ou commande réelle en mode démo.
- À terme : RLS, autorisations serveur, recalcul des prix côté serveur, stock transactionnel, webhooks vérifiés et idempotents; lien de suivi sécurisé. Ne pas implémenter ces intégrations avant leur phase.

## Méthode de travail
Lire `docs/ROADMAP.md` et `docs/HOMEPAGE.md` avant de modifier l'accueil. Inspecter le dépôt et les outils installés. Si le dépôt est vide, initialiser le projet sans écraser les fichiers présents. Pour chaque tâche, respecter strictement son périmètre et signaler les hypothèses. Ne pas modifier les décisions validées sans autorisation. Exécuter lint, typecheck, build et tests applicables; rapporter résultats réels et limites. Vérifier visuellement les tailles 390, 768 et 1440 px avec un navigateur si disponible. Pas de déploiement, push distant, secrets, services payants ou intégrations externes réelles sans autorisation. Documenter les changements dans le README et proposer une étape suivante sans l'exécuter automatiquement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
