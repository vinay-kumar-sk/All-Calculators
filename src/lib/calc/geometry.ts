export type Shape = "square" | "rectangle" | "triangle" | "circle";

export type AreaResult = {
  area: number;
  perimeter: number | null;
  shape: Shape;
  unit: string;
};

export function calculateArea(
  shape: Shape,
  values: Record<string, number>,
  unit: string,
): AreaResult {
  const u = unit || "units";
  if (shape === "square") {
    const s = values.side;
    if (!(s > 0)) throw new Error("Please enter a valid side length.");
    return { area: s * s, perimeter: 4 * s, shape, unit: u };
  }
  if (shape === "rectangle") {
    const l = values.length;
    const w = values.width;
    if (!(l > 0) || !(w > 0)) throw new Error("Please enter a valid length and width.");
    return { area: l * w, perimeter: 2 * (l + w), shape, unit: u };
  }
  if (shape === "triangle") {
    const b = values.base;
    const h = values.height;
    if (!(b > 0) || !(h > 0)) throw new Error("Please enter a valid base and height.");
    let perimeter: number | null = null;
    const s1 = values.side1;
    const s2 = values.side2;
    const s3 = values.side3;
    if (s1 > 0 && s2 > 0 && s3 > 0) {
      if (s1 + s2 <= s3 || s1 + s3 <= s2 || s2 + s3 <= s1) {
        throw new Error("Those three sides cannot form a triangle.");
      }
      perimeter = s1 + s2 + s3;
    }
    return { area: (b * h) / 2, perimeter, shape, unit: u };
  }
  const r = values.radius;
  if (!(r > 0)) throw new Error("Please enter a valid radius.");
  return { area: Math.PI * r * r, perimeter: 2 * Math.PI * r, shape, unit: u };
}
