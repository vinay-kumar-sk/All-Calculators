import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { ModeTabs } from "@/components/mode-tabs";
import { calculatePercentage, type PercentageMode } from "@/lib/calc/percentage";
import { formatNumber, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/percentage")({
  component: Page,
  head: () =>
    seo({
      title: "Percentage Calculator",
      description:
        "Calculate a percentage of a number, find what percent one number is of another, or measure percentage increase and decrease.",
      path: "/calculators/percentage",
    }),
});

const MODES: { value: PercentageMode; label: string }[] = [
  { value: "of", label: "% of a number" },
  { value: "is", label: "X is what % of Y" },
  { value: "increase", label: "Increase" },
  { value: "decrease", label: "Decrease" },
];

function labels(mode: PercentageMode): [string, string] {
  if (mode === "of") return ["Percentage", "Number"];
  if (mode === "is") return ["This number", "Is what percent of"];
  if (mode === "increase") return ["Original value", "New value"];
  return ["Original value", "New value"];
}

function Page() {
  const [mode, setMode] = useState<PercentageMode>("of");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ primary: string; details: { label: string; value: string }[]; copy: string } | null>(null);

  function calculate() {
    setError(null);
    const n1 = parseNumber(a);
    const n2 = parseNumber(b);
    if (n1 === null) return setError(mode === "of" ? "Please enter a valid percentage." : "Please enter a valid first number.");
    if (n2 === null) return setError("Please enter a valid second number.");
    try {
      const r = calculatePercentage(mode, n1, n2);
      const primary = mode === "of" ? formatNumber(r.value, 4) : formatPercent(r.value, 4);
      setResult({
        primary,
        details: [
          { label: labels(mode)[0], value: formatNumber(n1, 4) },
          { label: labels(mode)[1], value: formatNumber(n2, 4) },
        ],
        copy: `${r.label} = ${primary}`,
      });
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Please check your values.");
    }
  }

  function reset() {
    setA("");
    setB("");
    setError(null);
    setResult(null);
  }

  const [l1, l2] = labels(mode);

  return (
    <ToolPage toolId="percentage">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs label="Calculation type" value={mode} onChange={setMode} options={MODES} />
          <InputField id="pct-a" label={l1} value={a} onChange={setA} inputMode="decimal" suffix={mode === "of" ? "%" : undefined} />
          <InputField id="pct-b" label={l2} value={b} onChange={setB} inputMode="decimal" />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton onClick={reset} />
          </div>
        </form>
      </CalculatorCard>
      {result ? <ResultCard primary={result.primary} details={result.details} copyText={result.copy} /> : null}
    </ToolPage>
  );
}
