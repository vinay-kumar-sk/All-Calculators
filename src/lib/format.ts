export function formatNumber(n: number, maxFractionDigits = 2): string {
  if (!Number.isFinite(n)) return "—";
  const rounded = Number(n.toFixed(maxFractionDigits));
  const isInt = Math.abs(rounded - Math.round(rounded)) < 1e-9;
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: isInt ? 0 : maxFractionDigits,
    minimumFractionDigits: isInt ? 0 : Math.min(2, maxFractionDigits),
  }).format(rounded);
}

export function formatPrecise(n: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  let digits = maxFractionDigits;
  if (abs > 0 && abs < 0.0001) digits = 10;
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
  }).format(n);
}

export function formatINR(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatCurrency(n: number, symbol = "₹"): string {
  if (!Number.isFinite(n)) return "—";
  return `${symbol}${formatNumber(n, 2)}`;
}

export function formatPercent(n: number, digits = 2): string {
  return `${formatNumber(n, digits)}%`;
}

export function formatDateISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatLongDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function parseNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, "");
  if (trimmed === "" || trimmed === "-" || trimmed === ".") return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function clampHuge(n: number): boolean {
  return Math.abs(n) > 1e15;
}
