export type Availability = "available" | "limited" | "sold-out";

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  categoryId: string;
  availability: Availability;
  demoLimit: number;
  details: string;
  portion: string;
  composition: readonly string[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
}
