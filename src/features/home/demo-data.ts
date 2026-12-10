export const demoPlans = [
  {
    name: "Goudia Hebdo",
    rhythm: "Au fil de la semaine",
    description: "Une formule à imaginer autour de vos repas de la semaine.",
  },
  {
    name: "Goudia Mensuel",
    rhythm: "Un rendez-vous régulier",
    description: "Une formule à imaginer pour accompagner votre quotidien.",
  },
  {
    name: "Goudia Famille",
    rhythm: "Le plaisir d’être ensemble",
    description: "Une formule à imaginer pour les repas à partager.",
  },
] as const;

// No review section until genuine, approved reviews exist.
export const customerReviews: readonly { author: string; text: string }[] = [];
