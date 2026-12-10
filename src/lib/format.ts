import { site } from "./site";

const numberFormatter = new Intl.NumberFormat(site.locale, {
  maximumFractionDigits: 0,
});

/** XOF has no fractional unit; display the familiar FCFA label. */
export function formatPrice(amount: number): string {
  return `${numberFormatter.format(amount)} FCFA`;
}
