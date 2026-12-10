# Page d'accueil — spécification UI/UX validée

## Mise à jour visuelle — 8 décembre 2026

Le propriétaire a demandé une composition semblable à la référence de restaurant fournie en image, personnalisée pour Goudia, en gardant les couleurs et typographies. Cette demande remplace les dispositions initiales du hero, du bandeau de services et de l’histoire ci-dessous. Voir [REDESIGN-REFERENCE.md](REDESIGN-REFERENCE.md) pour la direction et la validation.

Composition actuelle : annonce chocolat ; navigation rouge intégrée au hero ; grand visuel culinaire sur fond chocolat, titre crème et italique or ; bandeau rouge des quatre services en chevauchement ; histoire sur crème avec deux photographies superposées ; menu et catégories sur blanc ; bandeau photographique des abonnements puis formules ; contact ; footer rouge avec invitation et galerie. Sur mobile, le visuel précède le texte, les CTA s’empilent, le menu latéral et la navigation basse restent disponibles.

Le texte principal, les polices Fraunces/DM Sans, les tokens de couleur, le logo officiel, le mode démonstration et les limites fonctionnelles restent applicables. L’or déjà présent dans la palette permet de garder un contraste lisible pour l’italique du hero sombre. Aucun avis, contact, application, actualité ou formulaire fictif n’est ajouté pour reproduire les contenus génériques de la référence.

Affinement responsive du même jour : accueil compact sur les écrans courts, actions rapprochées du titre en paysage, grilles intrinsèques, formules en rangées sur tablette et prise en charge du texte agrandi. Les règles actuelles sont précisées dans [RESPONSIVE.md](RESPONSIVE.md).

## Spécification initiale conservée pour historique

Évolution catalogue du 8 décembre 2026 : les CTA de découverte et les liens Menu ouvrent `/menu`. Les catégories ouvrent le catalogue filtré ; les photos et noms des trois plats ouvrent leur fiche. L’accueil conserve sa sélection initiale. Les destinations provisoires décrites ci-dessous pour le catalogue sont désormais remplacées par ces pages.

## Principes
Modern Heritage, chaleureux, éditorial, gourmand, mobile-first. Pas de carrousel hero automatique ni d'animations excessives. Logo PNG officiel dans public/brand. Pas de nouveaux éléments identitaires nationaux dans le logo. Le contenu peut parler de l'héritage sénégalais.

## Ordre des sections
1. Barre d'annonce rouge profond : « Sur place · À emporter · Livraison à Dakar » (modifiable).
2. Header sticky : logo à gauche sur desktop, navigation Accueil / Le menu / Nos formules / Notre histoire, compte et panier avec compteur; lien Contact dans navigation secondaire/footer. Mobile : hamburger, logo centré et panier. Header 80 px desktop / 64 px mobile.
3. Hero crème : texte à gauche et grande photo culinaire à droite, composition asymétrique. Mobile : texte centré, CTA pleine largeur puis image 5:4. Texte « DE NOTRE FAMILLE À VOTRE TABLE », H1 « Des saveurs qui racontent une histoire. » avec dernière partie rouge et italique. Description « Des recettes transmises, une passion familiale et le plaisir de vous réunir autour d'un bon repas. » CTA « Découvrir le menu », lien « Entrer dans notre univers ». Hero 620–700 px indicatifs desktop, hauteur naturelle mobile.
4. Quatre services : Sur place, À emporter, Livraison, Abonnements. Sur place mène aux informations; retrait/livraison au menu avec mode sélectionné lorsque disponible; abonnements à leurs formules. Fond blanc. Icônes simples.
5. Menu du jour : « À table aujourd'hui. » Cartes photo 5:4 (carré mobile possible), nom, courte description, prix, disponibilité, bouton ajout. États disponible, quantité limitée, épuisé; pas de commande d'un plat épuisé. Exemples fictifs : thiéboudienne 2500 FCFA, yassa poulet 3000 FCFA, mafé 2500 FCFA. Les vraies données seront administrables. Ajout prototype local clairement indiqué comme démo, sans transaction réelle.
6. Catégories dynamiques à terme : « Explorez nos saveurs ». Photos circulaires, défilement horizontal tactile mobile. Exemples : Traditionnels, Grillades, Entrées, Boissons. Lien vers filtre du menu lorsque implémenté.
7. Histoire sur fond chocolat : photo de gestes culinaires, texte crème et accent or. « Tout commence par une histoire de famille. » Valoriser transmission, savoir-faire et ambition sans inventer la biographie de la fondatrice. Lien histoire.
8. Abonnements sur fond crème : « Bien manger, chaque jour. » Cartes Goudia Hebdo, Goudia Mensuel, Goudia Famille (noms/formules commerciaux à confirmer). Pas de tarifs ni de bénéfices non validés. Sur mobile, cartes empilées ou aperçu et CTA.
9. Avis : section masquée jusqu'à publication de véritables avis. Aucun faux témoignage ou compteur.
10. Localisation/contact : « On vous attend. » Dakar, Sénégal. Adresse exacte, horaires, WhatsApp et carte uniquement quand les informations réelles sont disponibles. Pas de fausses coordonnées ni de statut ouvert/fermé inventé.
11. Footer rouge profond : logo ou nom, slogan « Un héritage, une passion, des saveurs. », navigation, informations et liens de contact conditionnels, mentions légales à compléter. Aucun faux lien de réseau social.

## Responsive et design system
Références : desktop 1440 px, tablette 768 px, mobile 390 px. Contenu max 1280 px; marges 64–80 / 32 / 20 px; sections 96 / 64 / 48 px; gaps 24 / 16 / 12 px. Grille 12 colonnes desktop, 4 mobile. Plats jusqu'à 4/3/2 par rangée selon disponibilité et largeur (3 cartes démo desktop). Cartes 16 px de rayon desktop, 12 mobile; boutons 8 px. H1 Fraunces 68–76 px desktop, 38–44 mobile; H2 48/32; H3 32/24; texte DM Sans 16 px; prix 18–20 px; secondaires 13 px minimum indicatif. Vérifier contrastes et focus. Sur mobile navigation basse fixe Accueil, Menu, Formules, Panier, Compte, avec safe-area et espace pour ne pas masquer le contenu.

## Interactions
Transitions 150–300 ms, hero apparition légère ~600 ms (jamais de blocage du contenu), zoom photo au survol 1.04 max, feedback panier immédiat; désactiver animations non essentielles si reduced-motion. Panier latéral desktop, page dédiée mobile à terme. Pour la phase accueil, prévoir un aperçu panier démo fonctionnel et des destinations provisoires clairement indiquées, sans pages métier complètes. Navigation vers sections existantes fonctionnelle, pas de liens cassés ni de CTA trompeurs. Images réelles à fournir : utiliser des placeholders cohérents et explicites si aucun visuel autorisé n'est fourni, pas de photo présentée comme réelle. Optimiser images avec next/image. Objectif LCP <= 2.5 s au 75e percentile en production, non garanti avant mesures.

## Critères de validation phase 1
Accueil complet responsive, tokens et polices centralisés, logo officiel, aucune rupture de layout à 390/768/1440, contrôles clavier et focus, navigation et panier de démonstration utilisables, aucun service externe requis, aucun avis/coordonnée inventé, build et vérifications documentés. Vérifier visuellement sur navigateur lorsque disponible et fournir captures si possible. Ne pas déclarer une vérification non effectuée.
