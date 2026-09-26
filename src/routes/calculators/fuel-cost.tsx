import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { SelectField } from "@/components/select-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateFuelCost, type DistanceUnit, type EfficiencyUnit } from "@/lib/calc/fuel";
import { formatINR, formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/fuel-cost")({
  component: Page,
  head: () =>
    seo({
      title: "Fuel Cost Calculator",
      description: "Estimate fuel needed and trip cost from distance, mileage and fuel price.",
      path: "/calculators/fuel-cost",
    }),
});

function Page() {
  const [distance, setDistance] = useState("");
  const [efficiency, setEfficiency] = useState("");
  const [price, setPrice] = useState("");
  const [dUnit, setDUnit] = useState<DistanceUnit>("km");
  const [eUnit, setEUnit] = useState<EfficiencyUnit>("kmpl");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateFuelCost> | null>(null);

  function calculate() {
    setError(null);
    const d = parseNumber(distance);
    const e = parseNumber(efficiency);
    const p = parseNumber(price);
    if (d === null) return setError("Please enter a valid distance.");
    if (e === null) return setError("Please enter a valid fuel efficiency.");
    if (p === null) return setError("Please enter a valid fuel price.");
    try {
      setResult(calculateFuelCost(d, e, p, dUnit, eUnit));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Could not calculate fuel cost.");
    }
  }

  return (
    <ToolPage toolId="fuel-cost">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField id="dist" label="Distance" value={distance} onChange={setDistance} inputMode="decimal" />
            <SelectField
              id="du"
              label="Distance unit"
              value={dUnit}
              onChange={(v) => setDUnit(v as DistanceUnit)}
              options={[
                { value: "km", label: "Kilometres" },
                { value: "mi", label: "Miles" },
              ]}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField id="eff" label="Fuel efficiency" value={efficiency} onChange={setEfficiency} inputMode="decimal" />
            <SelectField
              id="eu"
              label="Efficiency unit"
              value={eUnit}
              onChange={(v) => setEUnit(v as EfficiencyUnit)}
              options={[
                { value: "kmpl", label: "km/l" },
                { value: "mpg", label: "mpg (US)" },
              ]}
            />
          </div>
          <InputField
            id="price"
            label="Fuel price"
            value={price}
            onChange={setPrice}
            inputMode="decimal"
            hint="Enter the price you actually pay. ToolBox does not assume a market rate."
            suffix={eUnit === "kmpl" ? "₹/L" : "₹/gal"}
          />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setDistance("");
                setEfficiency("");
                setPrice("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.cost)}
          details={[
            { label: "Fuel required", value: `${formatNumber(result.fuel, 2)} ${result.fuelLabel}` },
            { label: "Total fuel cost", value: formatINR(result.cost) },
            { label: "Cost per kilometre", value: formatINR(result.costPerKm) },
          ]}
          copyText={`Fuel ${formatNumber(result.fuel, 2)} ${result.fuelLabel}, cost ${formatINR(result.cost)}`}
        />
      ) : null}
    </ToolPage>
  );
}
