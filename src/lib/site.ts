export const site = {
  name: "Les Saveurs de Goudia",
  locale: "fr-SN",
  currency: "XOF",
  timeZone: "Africa/Dakar",
  location: "Dakar, Sénégal",
  isDemo: true,
} as const;

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Le menu" },
  { href: "/#formules", label: "Nos formules" },
  { href: "/#histoire", label: "Notre histoire" },
] as const;
