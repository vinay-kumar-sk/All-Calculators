export type UnitKind = "length" | "weight" | "temperature" | "area" | "volume" | "time" | "data";

export type UnitDef = { id: string; label: string; toBase: number };

export const UNIT_GROUPS: Record<UnitKind, { label: string; units: UnitDef[] }> = {
  length: {
    label: "Length",
    units: [
      { id: "mm", label: "Millimetre (mm)", toBase: 0.001 },
      { id: "cm", label: "Centimetre (cm)", toBase: 0.01 },
      { id: "m", label: "Metre (m)", toBase: 1 },
      { id: "km", label: "Kilometre (km)", toBase: 1000 },
      { id: "in", label: "Inch (in)", toBase: 0.0254 },
      { id: "ft", label: "Foot (ft)", toBase: 0.3048 },
      { id: "yd", label: "Yard (yd)", toBase: 0.9144 },
      { id: "mi", label: "Mile (mi)", toBase: 1609.344 },
    ],
  },
  weight: {
    label: "Weight / Mass",
    units: [
      { id: "mg", label: "Milligram (mg)", toBase: 0.001 },
      { id: "g", label: "Gram (g)", toBase: 1 },
      { id: "kg", label: "Kilogram (kg)", toBase: 1000 },
      { id: "oz", label: "Ounce (oz)", toBase: 28.349523125 },
      { id: "lb", label: "Pound (lb)", toBase: 453.59237 },
      { id: "t", label: "Tonne (t)", toBase: 1_000_000 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id: "C", label: "Celsius (°C)", toBase: 1 },
      { id: "F", label: "Fahrenheit (°F)", toBase: 1 },
      { id: "K", label: "Kelvin (K)", toBase: 1 },
    ],
  },
  area: {
    label: "Area",
    units: [
      { id: "m2", label: "Square metre (m²)", toBase: 1 },
      { id: "km2", label: "Square kilometre (km²)", toBase: 1_000_000 },
      { id: "ft2", label: "Square foot (ft²)", toBase: 0.09290304 },
      { id: "yd2", label: "Square yard (yd²)", toBase: 0.83612736 },
      { id: "ac", label: "Acre", toBase: 4046.8564224 },
      { id: "ha", label: "Hectare (ha)", toBase: 10_000 },
    ],
  },
  volume: {
    label: "Volume",
    units: [
      { id: "ml", label: "Millilitre (ml)", toBase: 0.001 },
      { id: "l", label: "Litre (L)", toBase: 1 },
      { id: "m3", label: "Cubic metre (m³)", toBase: 1000 },
      { id: "gal", label: "US gallon (gal)", toBase: 3.785411784 },
    ],
  },
  time: {
    label: "Time",
    units: [
      { id: "s", label: "Seconds", toBase: 1 },
      { id: "min", label: "Minutes", toBase: 60 },
      { id: "h", label: "Hours", toBase: 3600 },
      { id: "d", label: "Days", toBase: 86400 },
      { id: "wk", label: "Weeks", toBase: 604800 },
    ],
  },
  data: {
    label: "Data",
    units: [
      { id: "B", label: "Bytes", toBase: 1 },
      { id: "KB", label: "KB (1,024 bytes)", toBase: 1024 },
      { id: "MB", label: "MB", toBase: 1024 ** 2 },
      { id: "GB", label: "GB", toBase: 1024 ** 3 },
      { id: "TB", label: "TB", toBase: 1024 ** 4 },
    ],
  },
};

function toCelsius(value: number, from: string): number {
  if (from === "C") return value;
  if (from === "F") return (value - 32) * (5 / 9);
  if (from === "K") return value - 273.15;
  throw new Error("Unknown temperature unit.");
}

function fromCelsius(c: number, to: string): number {
  if (to === "C") return c;
  if (to === "F") return c * (9 / 5) + 32;
  if (to === "K") return c + 273.15;
  throw new Error("Unknown temperature unit.");
}

export function convertUnit(kind: UnitKind, value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) throw new Error("Please enter a valid number.");
  if (from === to) return value;
  if (kind === "temperature") {
    const c = toCelsius(value, from);
    if (from === "K" && value < 0) throw new Error("Kelvin cannot be below 0.");
    const out = fromCelsius(c, to);
    if (to === "K" && out < 0) throw new Error("That conversion is below 0 K.");
    return out;
  }
  const units = UNIT_GROUPS[kind].units;
  const src = units.find((u) => u.id === from);
  const dst = units.find((u) => u.id === to);
  if (!src || !dst) throw new Error("Unknown unit.");
  return (value * src.toBase) / dst.toBase;
}
