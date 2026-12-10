import type { Category, Dish } from "./types";

/** Illustrative data only. Never use as a production catalogue or stock source. */
export const demoDishes: readonly Dish[] = [
  {
    id: "thieboudienne",
    name: "Thiéboudienne",
    description:
      "Riz parfumé, poisson et légumes fondants. Le goût du partage.",
    price: 2500,
    image: "/images/thieboudienne.webp",
    imageAlt:
      "Illustration générée : poisson, riz rouge et légumes dans un plat en céramique.",
    categoryId: "traditionnels",
    availability: "available",
    demoLimit: 20,
    details: "Un riz rouge parfumé, un morceau de poisson et des légumes mijotés. Une évocation de la cuisine de partage qui inspire Les Saveurs de Goudia.",
    portion: "Une assiette individuelle",
    composition: ["Riz", "Poisson", "Carotte", "Chou", "Manioc", "Sauce tomate"],
  },
  {
    id: "yassa",
    name: "Yassa poulet",
    description:
      "Poulet doré, oignons confits et citron, accompagné de riz blanc.",
    price: 3000,
    image: "/images/yassa.webp",
    imageAlt: "Illustration générée : poulet yassa aux oignons et riz blanc.",
    categoryId: "traditionnels",
    availability: "limited",
    demoLimit: 3,
    details: "Le caractère du citron, la douceur des oignons et un poulet doré, réunis autour d’un riz blanc. Une assiette généreuse aux saveurs familières.",
    portion: "Une assiette individuelle",
    composition: ["Poulet", "Riz blanc", "Oignons", "Citron", "Moutarde"],
  },
  {
    id: "mafe",
    name: "Mafé",
    description:
      "Une sauce à l’arachide onctueuse, du bœuf tendre et du riz blanc.",
    price: 2500,
    image: "/images/mafe.webp",
    imageAlt:
      "Illustration générée : mafé de bœuf en sauce à l’arachide avec du riz.",
    categoryId: "traditionnels",
    availability: "sold-out",
    demoLimit: 0,
    details: "Une sauce à l’arachide enveloppe le bœuf et les légumes, avec du riz blanc pour accompagner chaque bouchée. Un classique qui prend son temps.",
    portion: "Une assiette individuelle",
    composition: ["Bœuf", "Riz blanc", "Arachide", "Carotte", "Sauce tomate"],
  },
  {
    id: "brochettes-poulet",
    name: "Brochettes de poulet",
    description: "Poulet grillé, poivrons et oignons, avec une touche de citron.",
    price: 3500,
    image: "/images/grillades.webp",
    imageAlt: "Illustration générée : brochettes de poulet grillé aux poivrons et oignons.",
    categoryId: "grillades",
    availability: "available",
    demoLimit: 20,
    details: "Des morceaux de poulet dorés au gril, des légumes colorés et une touche citronnée. Une autre façon de retrouver le plaisir d’un repas partagé.",
    portion: "Une assiette de trois brochettes",
    composition: ["Poulet", "Poivrons", "Oignons", "Citron", "Épices"],
  },
  {
    id: "pastels",
    name: "Pastels au poisson",
    description: "Petits chaussons dorés au poisson et leur sauce tomate.",
    price: 1500,
    image: "/images/entrees.webp",
    imageAlt: "Illustration générée : pastels dorés avec une sauce tomate dans un petit bol.",
    categoryId: "entrees",
    availability: "available",
    demoLimit: 20,
    details: "Une pâte dorée, une farce au poisson et une sauce tomate à partager. Une entrée à découvrir avant le plat ou au fil d’un moment convivial.",
    portion: "Une assiette de quatre pastels",
    composition: ["Farine de blé", "Poisson", "Oignons", "Tomate", "Huile"],
  },
  {
    id: "bissap",
    name: "Bissap",
    description: "Une infusion d’hibiscus fraîche, à la couleur profonde et au goût fruité.",
    price: 1000,
    image: "/images/bissap.webp",
    imageAlt: "Illustration générée : un verre de bissap rouge avec des glaçons et des fleurs d’hibiscus.",
    categoryId: "boissons",
    availability: "available",
    demoLimit: 20,
    details: "Une boisson à base de fleurs d’hibiscus, servie fraîche. Sa saveur acidulée accompagne aussi bien les plats mijotés que les grillades.",
    portion: "Un verre de 25 cl",
    composition: ["Eau", "Fleurs d’hibiscus", "Sucre"],
  },
];

export const featuredDishes = demoDishes.slice(0, 3);

export function getDemoDish(slug: string) {
  return demoDishes.find((dish) => dish.id === slug);
}

export const demoCategories: readonly Category[] = [
  {
    id: "traditionnels",
    name: "Traditionnels",
    image: "/images/thieboudienne.webp",
  },
  { id: "grillades", name: "Grillades", image: "/images/grillades.webp" },
  { id: "entrees", name: "Entrées", image: "/images/entrees.webp" },
  { id: "boissons", name: "Boissons", image: "/images/bissap.webp" },
];

export const availabilityLabels = {
  available: "Disponible",
  limited: "Quantité limitée",
  "sold-out": "Épuisé",
} as const;
