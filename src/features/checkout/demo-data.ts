import type { CheckoutDraft } from "./checkout";
import type { ServiceMode } from "@/features/service/service-options";

/** Deliberately fictitious contact details for the local demonstration. */
const example: CheckoutDraft = {
  name: "Client démo", phone: "00 000 00 00", district: "Quartier de démonstration",
  address: "Adresse fictive pour cet essai", guests: "2", note: "",
};

export function completeWithExample(draft: CheckoutDraft, mode: ServiceMode): CheckoutDraft {
  const next = { ...draft };
  const fields: (keyof CheckoutDraft)[] = ["name", "phone"];
  if (mode === "delivery") fields.push("district", "address");
  if (mode === "dine-in") fields.push("guests");
  for (const field of fields) if (!next[field].trim()) next[field] = example[field];
  return next;
}
