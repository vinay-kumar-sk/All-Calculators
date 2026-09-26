export type EfficiencyUnit = "kmpl" | "mpg";
export type DistanceUnit = "km" | "mi";

export type FuelResult = {
  fuel: number;
  cost: number;
  costPerKm: number;
  distanceKm: number;
  fuelLabel: string;
};

export function calculateFuelCost(
  distance: number,
  efficiency: number,
  price: number,
  distanceUnit: DistanceUnit,
  efficiencyUnit: EfficiencyUnit,
): FuelResult {
  if (distance <= 0) throw new Error("Please enter a valid distance.");
  if (efficiency <= 0) throw new Error("Please enter a valid fuel efficiency.");
  if (price < 0) throw new Error("Fuel price cannot be negative.");

  const distanceKm = distanceUnit === "km" ? distance : distance * 1.609344;
  let fuel: number;
  let fuelLabel: string;
  if (efficiencyUnit === "kmpl") {
    fuel = distanceKm / efficiency;
    fuelLabel = "litres";
  } else {
    const miles = distanceUnit === "mi" ? distance : distance / 1.609344;
    fuel = miles / efficiency;
    fuelLabel = "gallons";
  }
  const cost = fuel * price;
  const costPerKm = distanceKm === 0 ? 0 : cost / distanceKm;
  return { fuel, cost, costPerKm, distanceKm, fuelLabel };
}
