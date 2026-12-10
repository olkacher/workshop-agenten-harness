import { describe, expect, it } from "vitest";
import { cartTotal, lineTotal } from "../src/shop/pricing.js";

describe("lineTotal", () => {
  it("gibt unter der Schwelle keinen Rabatt", () => {
    expect(lineTotal(5, 9)).toBe(45);
  });

  it("gibt ab 10 Stück 10 % Rabatt", () => {
    expect(lineTotal(5, 10)).toBe(45);
  });

  it("gibt über der Schwelle Rabatt", () => {
    expect(lineTotal(5, 20)).toBe(90);
  });

  it("lehnt negative Mengen ab", () => {
    expect(() => lineTotal(5, -1)).toThrow(RangeError);
  });
});

describe("cartTotal", () => {
  it("summiert alle Positionen", () => {
    expect(cartTotal([[5, 10], [2.5, 2]])).toBe(50);
  });
});
