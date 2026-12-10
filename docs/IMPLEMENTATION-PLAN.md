# Plan de la phase 1

## Analyse préalable — 7 décembre 2026

AGENTS.md, HOMEPAGE.md et ROADMAP.md lus intégralement. Dépôt initial : documentation, prompt de départ et logo PNG 1254 × 1254 ; aucune application ni dépendance. Node 22.23.5 et npm 10.9.9 disponibles. Le logo comporte un fond et des marges intrinsèques : le présenter entièrement, sans recadrage ni recoloration.

## Conception avant code

- Palette : primary #8B2118, accent #D99B36, foreground #512B1B, background #FBF5EB, surface #FFFFFF. États sémantiques distincts et contrastés.
- Fraunces : titres et plats ; DM Sans : texte, contrôles et chiffres ; next/font pour chargement local à l'exécution.
- Un hero asymétrique, titre à gauche / grand plat à droite, légende explicite des images illustratives. Le plat et la typographie portent la composition, sans décoration superflue.
- Services en bande ouverte ; trois plats ; catégories circulaires ; rupture chocolat et photographie de gestes ; formules simples ; contact honnête et footer rouge.
- Mobile : titre centré, CTA pleine largeur, image 5:4, menu modal et cinq destinations en navigation basse.

```text
Desktop                         Mobile
[annonce                      ] [annonce          ]
[logo   navigation   compte sac] [menu  logo    sac]
[titre / CTA  | grande photo   ] [titre / texte    ]
[             | légende       ] [CTA / photo 5:4  ]
[4 services                   ] [services 2 × 2   ]
[3 plats                      ] [plats empilés    ]
[catégories                    ] [catégories scroll]
[photo gestes | récit chocolat] [photo / récit    ]
[3 formules                   ] [formules empilées]
[contact / footer             ] [contact / footer ]
                                [navigation fixe  ]
```

Revue du plan : crème, sérif, italique rouge et label capitalisé sont explicitement validés dans HOMEPAGE.md et priment sur les préférences génériques des skills. Éviter leur répétition sur toutes les sections. Conserver une hiérarchie sobre, pas de compteurs ni de témoignages fictifs, pas de grilles de cartes partout.

## Ordre d'implémentation

1. Installer les skills sélectionnés et les dépendances nécessaires, conserver le lockfile npm.
2. Initialiser manuellement Next.js App Router dans le dépôt existant sans écraser ses ressources.
3. Centraliser types, données démo, tokens, format XOF et infrastructure minimale.
4. Construire composants serveur, îlots clients de navigation / dialogue / panier local en mémoire.
5. Intégrer sept images générées, optimisées en WebP, légendées et remplaçables.
6. Tester règles du panier avec Vitest, contrôles statiques, build production.
7. Vérifier navigateur, clavier, réduction des animations, liens, contrastes, console et sept largeurs ; conserver captures 390/768/1440 au minimum.
8. Documenter résultats réels, limites et suite proposée. S'arrêter en fin de phase 1.

## Choix de périmètre

Le panier est un aperçu de démonstration en mémoire, remis à zéro au rechargement. Les catégories ouvrent une explication du futur filtre ; les comptes et les formules ouvrent une information sans collecte de données. Aucun parcours métier complet ni service externe applicatif. Les animations CSS suffisent ; pas de Motion, shadcn/ui, gestionnaire d'état externe ni validation de formulaire sans besoin.
