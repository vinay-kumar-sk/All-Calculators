import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { ModeTabs } from "@/components/mode-tabs";
import { calculateBmiImperial, calculateBmiMetric } from "@/lib/calc/health";
import { formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/bmi")({
  component: Page,
  head: () =>
    seo({
      title: "BMI Calculator",
      description: "Estimate Body Mass Index from height and weight. Informational only — not a diagnosis.",
      path: "/calculators/bmi",
    }),
});

function Page() {
  const [system, setSystem] = useState<"metric" | "imperial">("metric");
  const [cm, setCm] = useState("");
  const [kg, setKg] = useState("");
  const [ft, setFt] = useState("");
  const [inch, setInch] = useState("");
  const [lb, setLb] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateBmiMetric> | null>(null);

  function calculate() {
    setError(null);
    try {
      if (system === "metric") {
        const h = parseNumber(cm);
        const w = parseNumber(kg);
        if (h === null) return setError("Please enter a valid height.");
        if (w === null) return setError("Please enter a valid weight.");
        setResult(calculateBmiMetric(h, w));
      } else {
        const f = parseNumber(ft);
        const i = parseNumber(inch) ?? 0;
        const w = parseNumber(lb);
        if (f === null) return setError("Please enter a valid height in feet.");
        if (w === null) return setError("Please enter a valid weight.");
        setResult(calculateBmiImperial(f, i, w));
      }
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate BMI.");
    }
  }

  return (
    <ToolPage toolId="bmi">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs
            label="Unit system"
            value={system}
            onChange={setSystem}
            options={[
              { value: "metric", label: "Metric" },
              { value: "imperial", label: "Imperial" },
            ]}
          />
          {system === "metric" ? (
            <>
              <InputField id="cm" label="Height" value={cm} onChange={setCm} inputMode="decimal" suffix="cm" />
              <InputField id="kg" label="Weight" value={kg} onChange={setKg} inputMode="decimal" suffix="kg" />
            </>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <InputField id="ft" label="Height (feet)" value={ft} onChange={setFt} inputMode="numeric" suffix="ft" />
                <InputField id="in" label="Height (inches)" value={inch} onChange={setInch} inputMode="decimal" suffix="in" />
              </div>
              <InputField id="lb" label="Weight" value={lb} onChange={setLb} inputMode="decimal" suffix="lb" />
            </>
          )}
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setCm("");
                setKg("");
                setFt("");
                setInch("");
                setLb("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatNumber(result.bmi, 1)}
          details={[
            { label: "Category", value: result.category.label },
            { label: "Range", value: result.category.hint },
          ]}
          copyText={`BMI ${formatNumber(result.bmi, 1)} (${result.category.label})`}
        />
      ) : null}
    </ToolPage>
  );
}
