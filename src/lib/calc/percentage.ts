export type PercentageMode = "of" | "is" | "increase" | "decrease";

export type PercentageResult = {
  value: number;
  label: string;
  details: { label: string; value: string }[];
};

export function percentOf(percent: number, of: number): number {
  return (percent / 100) * of;
}

export function isWhatPercent(part: number, whole: number): number {
  if (whole === 0) throw new Error("Cannot divide by zero. Enter a non-zero total.");
  return (part / whole) * 100;
}

export function percentChange(from: number, to: number, kind: "increase" | "decrease"): number {
  if (from === 0) throw new Error("Cannot calculate percentage change from zero.");
  const change = ((to - from) / from) * 100;
  if (kind === "increase" && change < 0) {
    return change;
  }
  if (kind === "decrease") {
    return -change;
  }
  return change;
}

export function calculatePercentage(
  mode: PercentageMode,
  a: number,
  b: number,
): PercentageResult {
  if (mode === "of") {
    const value = percentOf(a, b);
    return {
      value,
      label: `${a}% of ${b}`,
      details: [
        { label: "Percentage", value: `${a}%` },
        { label: "Number", value: String(b) },
        { label: "Result", value: String(value) },
      ],
    };
  }
  if (mode === "is") {
    const value = isWhatPercent(a, b);
    return {
      value,
      label: `${a} is ${value}% of ${b}`,
      details: [
        { label: "Part", value: String(a) },
        { label: "Whole", value: String(b) },
        { label: "Percentage", value: `${value}%` },
      ],
    };
  }
  const value = percentChange(a, b, mode);
  const dir = mode === "increase" ? "increase" : "decrease";
  return {
    value,
    label: `${a} → ${b} is a ${Math.abs(value)}% ${dir}`,
    details: [
      { label: "From", value: String(a) },
      { label: "To", value: String(b) },
      { label: "Change", value: String(b - a) },
      { label: "Percentage " + dir, value: `${value}%` },
    ],
  };
}
