import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateProfit } from "@/lib/calc/finance";
import { formatINR, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/profit-margin")({
  component: Page,
  head: () =>
    seo({
      title: "Profit Margin Calculator",
      description: "Calculate profit, markup and profit margin from cost and selling price.",
      path: "/calculators/profit-margin",
    }),
});

function Page() {
  const [cost, setCost] = useState("");
  const [sell, setSell] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateProfit> | null>(null);

  function calculate() {
    setError(null);
    const c = parseNumber(cost);
    const s = parseNumber(sell);
    if (c === null) return setError("Please enter a valid cost price.");
    if (s === null) return setError("Please enter a valid selling price.");
    try {
      setResult(calculateProfit(c, s));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate.");
    }
  }

  return (
    <ToolPage toolId="profit-margin">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="cp" label="Cost price" value={cost} onChange={setCost} inputMode="decimal" suffix="₹" />
          <InputField id="sp" label="Selling price" value={sell} onChange={setSell} inputMode="decimal" suffix="₹" />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setCost("");
                setSell("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.profit)}
          details={[
            { label: result.isLoss ? "Loss" : "Profit", value: formatINR(Math.abs(result.profit)) },
            { label: "Markup (on cost)", value: formatPercent(result.markupPct) },
            { label: "Profit margin (on selling price)", value: formatPercent(result.marginPct) },
          ]}
          copyText={`Profit ${formatINR(result.profit)}, markup ${formatPercent(result.markupPct)}, margin ${formatPercent(result.marginPct)}`}
        />
      ) : null}
    </ToolPage>
  );
}
