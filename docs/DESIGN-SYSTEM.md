# Design system — Modern Heritage

## Identité

Une cuisine de transmission présentée avec une composition contemporaine. La typographie et la photographie portent l’identité. Pas de carrousel, d’ombres fortes, de glassmorphism ou de décor sans fonction.

Depuis la refonte du 8 décembre 2026 : photographie immersive sur fond chocolat, navigation et bandeau de services rouges, histoire sur crème avec collage photographique, menu sur blanc, grand bandeau des abonnements et footer avec galerie. La [référence et les choix de composition](REDESIGN-REFERENCE.md) complètent ce document. Les tokens et les polices restent identiques.

Le logo officiel `public/brand/logo-goudia.png` est utilisé intégralement dans le header. Aucun pixel du fichier source n’a été modifié. Son fond et ses marges intrinsèques sont conservés ; `object-fit: contain`. L’icône d’onglet `public/brand/icon-goudia.png` est une copie réduite proportionnellement à 96 × 96 px, sans recadrage, recoloration ni nouvelle composition. Le nom de marque en pied de page est du texte, pas une nouvelle version du logo.

## Tokens

Source de vérité : `src/app/globals.css`, bloc `:root`. Exposition Tailwind via `@theme inline`.

| Rôle | Valeur | Usage |
|---|---|---|
| Primary | `#8B2118` | CTA, navigation, annonce et footer |
| Accent | `#D99B36` | Repères, texte sur chocolat ; jamais texte courant sur crème |
| Foreground | `#512B1B` | Texte et fond du récit |
| Background | `#FBF5EB` | Fond principal |
| Surface | `#FFFFFF` | Services, plats, navigation basse |
| Muted | `#785C4F` | Texte secondaire lisible |
| Border | `#E5D8C8` | Séparateurs et contours |
| Success / surface | `#28553A` / `#EDF4ED` | Disponible |
| Warning / surface | `#704709` / `#FFF0D3` | Quantité limitée |
| Unavailable / surface | `#655C56` / `#F0ECE8` | Épuisé / désactivé |
| Focus | `#235A7A` | Contour de focus 3 px ; or sur fond sombre |

Les états sont toujours exprimés par du texte, pas uniquement par leur couleur. Les couleurs de fond complémentaires restent définies dans le même fichier de styles.

## Typographie et espace

- Fraunces variable, normal et italique : H1/H2/H3, noms des plats et signature. DM Sans variable : tout le reste, notamment prix et navigation.
- `next/font/google`, sous-ensemble latin, `display: swap`. Les fichiers de polices sont servis par Next au navigateur.
- H1 : 38–44 px mobile, 60 px tablette, jusqu’à 76 px desktop ; H2 32/40/48 px ; plats 24/28 px. Texte courant 16 px, prix 18 px, métadonnées 13 px minimum.
- Contenu maximal 1280 px ; marges 20/32/64 px, puis centrage sur grands écrans. Espacement vertical 48/64/96 px.
- Grilles CSS adaptées au contenu : hero avec image de fond sur desktop et visuel au-dessus du texte sur mobile ; collage et récit en deux colonnes desktop ; plats 1/2/3 colonnes ; services 2/4.
- Rayons : boutons 8 px, plats/formules 12 px mobile et 16 px tablette/desktop ; photographies éditoriales 4 px.
- Cibles interactives d’au moins 44 × 44 px ; boutons principaux de 48 px minimum.

## Composants

| Composant | Responsabilité | États / comportements |
|---|---|---|
| `Button` | Action locale commune | primary, secondary, text, disabled, hover, focus |
| `Dialog` | Fenêtre modale native accessible | Ouverture, boucle de Tab/Maj+Tab, Échap, backdrop, restauration du focus, scroll bloqué |
| `InfoButton` | Fonction future explicitée | Ouvre un message et un bouton de fermeture sans collecte |
| `Header` | Identité et navigation | Rouge, sticky 64/80 px, intégré au hero ; inset de 16 px sur desktop ; menu latéral, compte futur, compteur démo |
| `MobileNavigation` | Navigation mobile/tablette | Panneau gauche de 360 px maximum, pleine hauteur, logo intact, liens DM Sans de 56 px, section active avec point et `aria-current`, fermeture fixe de 48 px |
| `Footer` | Navigation secondaire et identité | Contact conditionnel et mentions provisoires |
| `DishCard` | Présentation serveur d’un plat | Image 5:4, description, prix, disponibilité textuelle |
| `AddToCart` | Îlot client d’ajout | Quantité, limite, désactivé si épuisé |
| `DemoProvider` | État interactif partagé | Panier mémoire, fenêtres et feedback `aria-live` |
| `HomePage` | Composition serveur de l’accueil | Toutes les sections validées, avis conditionnels |

## Responsive

Affinement du 8 décembre : [rapport responsive](RESPONSIVE.md). Les cartes de plats utilisent une grille intrinsèque avec une largeur minimale de 16 rem, qui se replie aussi lorsque le texte est agrandi. Les formules prennent toute la largeur en rangées entre 640 et 1023 px. Le footer passe à deux colonnes sur tablette, puis quatre sur ordinateur.

Sous 480 px et 700 px de hauteur, le hero utilise une photographie de fond pour donner priorité au texte et au bouton principal. En paysage sous 1024 px et 500 px de hauteur, le header passe à 56 px, les entrées de navigation basse sont horizontales et les actions du hero suivent immédiatement le titre. Le contenu reste accessible par défilement.

La hauteur initiale de la navigation basse est centralisée dans `--bottom-nav-height`. Sa hauteur réelle, mesurée par `ResizeObserver`, alimente `--bottom-nav-occupied-height` pour la page et les notifications. Les cinq colonnes peuvent accueillir des libellés agrandis. Texte courant en rem, césure des titres et grilles de services adaptatives ; aucun masquage global des débordements.

- Sous 640 px : CTA principal pleine largeur, plats empilés, catégories à défilement horizontal interne, services 2 × 2.
- Le nombre de plats par rangée dépend de leur largeur minimale et de la place disponible ; à 768 px, contact en deux colonnes et formules en rangées confortables.
- À partir de 1024 px : header desktop, hero asymétrique, trois plats, quatre services, histoire en deux colonnes.
- La navigation basse accompagne mobile et tablette sous 1024 px. Le corps réserve son espace et la safe area. Son lien Panier ouvre `/panier`. Le header conserve un aperçu en dialogue avec accès à la page complète.
- Le menu ☰ réserve au moins 24 px de voile cliquable et utilise `100dvh`. Son en-tête reste visible tandis que le contenu défile en paysage ou avec du texte agrandi. Le panneau se ferme au passage à 1024 px. Ses liens gardent les ancres natives et l’historique, puis transfèrent le focus à la destination.
- Les catégories ont un scroll intentionnel limité à leur conteneur, sans débordement de la page.

## Images et mouvement

Huit visuels générés et explicitement illustratifs, dont le hero panoramique ajouté le 8 décembre. `next/image`, `sizes`, dimensions réservées, WebP 84 (85 pour le nouveau hero), lazy loading hors hero/logo. Hero chargé immédiatement avec `fetchPriority="high"` ; le logo conserve son PNG original. La composition de l’accueil est isolée dans `src/app/home.css` ; les tokens et composants communs restent dans `globals.css`.

Transitions de contrôles 200 ms ; entrée hero 600 ms, contenu toujours disponible ; zoom des photos 1,035 maximum ; dialogue 200 ms. Sous `prefers-reduced-motion: reduce`, aucune animation/transition ni défilement fluide. Motion n’est pas installé puisque CSS couvre les besoins.

Menu mobile : entrée latérale 240 ms, sortie 180 ms ; aucune animation sous mouvement réduit. Le dialogue natif garde la page arrière inerte. Les titres des dialogues ont des identifiants uniques et le verrouillage du défilement compense la largeur de la barre de défilement.

## Accessibilité et contenu

Un H1, landmarks, sections nommées, liens d’évitement, vrais boutons, libellés explicites et alternatives d’image. Dialogues dans la top layer native ; focus visible et restitué. Les audits axe-core complètent les tests clavier, sans constituer une certification complète WCAG.

Pas d’avis, horaires, adresse précise, numéro, statut ouvert ou statistiques inventés. Pas de JSON-LD Restaurant/Review/Offer à partir des données fictives. Le catalogue et le panier utilisent des données de démonstration ; règles métier réelles et persistance arrivent dans leurs phases respectives.

## Page panier

Surfaces blanches sur fond crème, titres Fraunces et contrôles/prix DM Sans. Liste à séparateurs et récapitulatif à liseré or ; actions principales rouges. Quantités contrôlées par boutons de 48 px et suppression séparée. Annulation de la dernière suppression ou du vidage, annonce de statut et focus restitué. Résumé sous les articles jusqu’à 1023 px puis en colonne latérale ; aucun panneau fixe supplémentaire sur téléphone. L’état vide compact présente une action claire vers le menu. Styles isolés dans `src/app/basket.css`.

## Choix du mode de service

Trois lignes radio natives avec icônes Lucide, noms Fraunces et descriptions DM Sans. Le cercle coché et le contour indiquent la sélection ; le focus clavier bleu entoure toute la cible. Les lignes gardent leurs dimensions lors d’une sélection. Les détails pratiques suivent le choix, dans une surface blanche à liseré or. Récapitulatif des articles à droite dès 1024 px, en dessous sur les autres tailles, toujours dans le flux. Un seul bouton principal enregistre la préférence puis ouvre la finalisation. Styles isolés dans `src/app/service.css`. Aucun nouveau token ni nouvelle police.

## Finalisation de démonstration

Formulaire blanc à sections séparées sur fond crème, titres Fraunces, champs et prix DM Sans. Le récapitulatif à liseré or reste dans le flux : à droite dès 1024 px, après le formulaire sinon. Nom et téléphone se placent côte à côte seulement si leur largeur minimale en rem est disponible ; les aides suivent les champs pour conserver leur alignement. Contrôles de 52 px minimum, libellés visibles, champs supplémentaires selon le service, action principale rouge de 48 px minimum.

Les erreurs sont indiquées près des champs et réunies dans un résumé avec liens et focus au premier envoi invalide. Aucun message pour un champ vide quitté avant un premier essai. Les saisies sont conservées pendant la navigation. Le résultat de simulation utilise le vert sémantique existant, annonce explicitement l’absence de commande et de paiement, et permet de reprendre le formulaire. Progression partagée Panier / Service / Finalisation ; l’étape courante utilise `aria-current`. Styles dans `src/app/checkout.css`, sans nouvelle couleur, police ou barre fixe.
