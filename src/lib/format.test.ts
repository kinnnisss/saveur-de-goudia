import { describe, expect, it } from "vitest";
import { formatPrice } from "./format";

describe("prix FCFA", () => {
  it("affiche les prix sans décimales et avec le libellé FCFA", () => {
    expect(formatPrice(2500).replace(/\s/g, " ")).toBe("2 500 FCFA");
    expect(formatPrice(0)).toBe("0 FCFA");
  });
});
