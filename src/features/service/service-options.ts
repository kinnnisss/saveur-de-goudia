/** Service preferences only. Operational terms must be confirmed before launch. */
export const serviceOptions = [
  {
    id: "delivery",
    name: "Livraison",
    description: "Recevoir votre repas à l’adresse de votre choix.",
    detailTitle: "Les saveurs viennent à vous.",
    detail: "Votre adresse et vos indications d’accès seront demandées lors de la finalisation. Aucune adresse n’est collectée à cette étape.",
    conditions: [
      { label: "Zones desservies", value: "À confirmer" },
      { label: "Frais et délais", value: "À confirmer" },
    ],
    notice: "La disponibilité de la livraison devra être vérifiée pour votre adresse avant toute commande.",
  },
  {
    id: "pickup",
    name: "Retrait",
    description: "Récupérer votre repas au restaurant et l’emporter.",
    detailTitle: "À emporter, à savourer où vous voulez.",
    detail: "Vous viendrez récupérer votre repas au point de retrait. Les informations pratiques seront précisées avant l’ouverture des commandes.",
    conditions: [
      { label: "Point de retrait", value: "À confirmer" },
      { label: "Horaires de retrait", value: "À confirmer" },
    ],
    notice: "Ce choix ne programme pas de retrait et ne lance aucune préparation.",
  },
  {
    id: "dine-in",
    name: "Sur place",
    description: "S’installer au restaurant et partager un bon repas.",
    detailTitle: "Le plaisir de se retrouver à table.",
    detail: "Profitez de votre repas au restaurant. Les informations d’accueil seront précisées avant l’ouverture des commandes.",
    conditions: [
      { label: "Adresse du restaurant", value: "À confirmer" },
      { label: "Horaires d’accueil", value: "À confirmer" },
    ],
    notice: "Ce choix ne constitue pas une réservation et ne garantit pas la disponibilité d’une table.",
  },
] as const;

export type ServiceMode = (typeof serviceOptions)[number]["id"];

export function getServiceOption(mode: ServiceMode | null) {
  return serviceOptions.find(option => option.id === mode);
}
