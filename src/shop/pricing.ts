/** Preisberechnung für den Mini-Shop. */

export const BULK_THRESHOLD = 10; // ab dieser Stückzahl gibt es Mengenrabatt
export const BULK_DISCOUNT = 0.1; // 10 % Rabatt

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Gesamtpreis einer Position inkl. Mengenrabatt. */
export function lineTotal(unitPrice: number, quantity: number): number {
  if (quantity < 0) throw new RangeError("quantity must not be negative");
  let total = unitPrice * quantity;
  if (quantity > BULK_THRESHOLD) {
    total *= 1 - BULK_DISCOUNT;
  }
  return round2(total);
}

/** Summe aller Positionen im Warenkorb. */
export function cartTotal(items: Array<[price: number, qty: number]>): number {
  return round2(items.reduce((sum, [price, qty]) => sum + lineTotal(price, qty), 0));
}
