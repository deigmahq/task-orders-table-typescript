/** How a row shows its values. Amounts are kept in cents, dates as YYYY-MM-DD. */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** 12345 -> "123.45" */
export function formatTotal(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const whole = Math.floor(Math.abs(cents) / 100);
  const fraction = String(Math.abs(cents) % 100).padStart(2, "0");
  return `${sign}${whole}.${fraction}`;
}

/** "2026-03-07" -> "7 Mar 2026" */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  const name = MONTHS[Number(month) - 1];
  if (!year || !name || !day) throw new RangeError(`not a date: ${iso}`);
  return `${Number(day)} ${name} ${year}`;
}
