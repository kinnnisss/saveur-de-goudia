import { getCartSummary, type CartState } from "@/features/cart/cart";
import { getServiceOption, type ServiceMode } from "@/features/service/service-options";

export const checkoutLabels = {
  name: "Nom complet", phone: "Téléphone", district: "Quartier ou commune",
  address: "Adresse de livraison", guests: "Nombre de personnes", note: "Précision pour votre repas",
} as const;
export type CheckoutField = keyof typeof checkoutLabels;
export type CheckoutDraft = Record<CheckoutField, string>;
export type CheckoutErrors = Partial<Record<CheckoutField, string>>;
export const emptyCheckoutDraft: CheckoutDraft = { name: "", phone: "", district: "", address: "", guests: "1", note: "" };

export function validateCheckout(draft: CheckoutDraft, mode: ServiceMode): CheckoutErrors {
  const errors: CheckoutErrors = {};
  const name = draft.name.trim();
  if (name.length < 2 || name.length > 80 || !/\p{L}/u.test(name)) errors.name = "Indiquez un nom de 2 à 80 caractères.";
  const phone = draft.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (phone.length > 30 || !/^\+?[\d\s().-]+$/.test(phone) || digits.length < 9 || digits.length > 15) errors.phone = "Indiquez un téléphone de 9 à 15 chiffres, avec l’indicatif si nécessaire.";
  if (mode === "delivery") {
    if (draft.district.trim().length < 2 || draft.district.trim().length > 100) errors.district = "Précisez un quartier ou une commune de 2 à 100 caractères.";
    if (draft.address.trim().length < 5 || draft.address.trim().length > 240) errors.address = "Précisez une adresse de 5 à 240 caractères.";
  }
  if (mode === "dine-in" && (!/^\d{1,2}$/.test(draft.guests.trim()) || Number(draft.guests) < 1)) errors.guests = "Indiquez un nombre entier de personnes entre 1 et 99 pour cet essai.";
  if (draft.note.trim().length > 500) errors.note = "Limitez votre précision à 500 caractères.";
  return errors;
}

export interface CheckoutSimulation {
  mode: ServiceMode;
  name: string;
  phone: string;
  district?: string;
  address?: string;
  guests?: number;
  note: string;
  summary: ReturnType<typeof getCartSummary>;
}

/** Pure local simulation: no order, network request, payment or persistence. */
export function simulateCheckout(cart: CartState, mode: ServiceMode | null, draft: CheckoutDraft):
  | { ok: true; simulation: CheckoutSimulation }
  | { ok: false; reason: "cart" | "service" | "fields"; errors: CheckoutErrors } {
  const summary = getCartSummary(cart);
  if (!summary.items.length) return { ok: false, reason: "cart", errors: {} };
  if (!mode || !getServiceOption(mode)) return { ok: false, reason: "service", errors: {} };
  const errors = validateCheckout(draft, mode);
  if (Object.keys(errors).length) return { ok: false, reason: "fields", errors };
  return { ok: true, simulation: {
    mode, name: draft.name.trim().replace(/\s+/g, " "), phone: draft.phone.trim(),
    ...(mode === "delivery" ? { district: draft.district.trim(), address: draft.address.trim() } : {}),
    ...(mode === "dine-in" ? { guests: Number(draft.guests.trim()) } : {}),
    note: draft.note.trim(), summary,
  } };
}
