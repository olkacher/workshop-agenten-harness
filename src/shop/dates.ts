/** Fälligkeitsberechnung für Rechnungen. Datumswerte als "YYYY-MM-DD". */

export const PAYMENT_TERM_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Fälligkeit = Rechnungsdatum + 30 Tage.
 * Fällt die Fälligkeit auf ein Wochenende, verschiebt sie sich
 * auf den folgenden Montag.
 */
export function dueDate(invoiceDate: string): string {
  let due = new Date(Date.parse(`${invoiceDate}T00:00:00Z`) + PAYMENT_TERM_DAYS * DAY_MS);
  const weekday = due.getUTCDay(); // 0 = Sonntag, 6 = Samstag
  if (weekday === 6) {
    due = new Date(due.getTime() + 1 * DAY_MS);
  } else if (weekday === 0) {
    due = new Date(due.getTime() + 1 * DAY_MS);
  }
  return due.toISOString().slice(0, 10);
}
