import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { SelectField } from "@/components/select-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateCompound, COMPOUND_FREQ, type CompoundFreq } from "@/lib/calc/finance";
import { formatINR, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/compound-interest")({
  component: Page,
  head: () =>
    seo({
      title: "Compound Interest Calculator",
      description: "See how a lump sum grows with yearly, quarterly, monthly or daily compounding.",
      path: "/calculators/compound-interest",
    }),
});

function Page() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("5");
  const [freq, setFreq] = useState<CompoundFreq>("quarterly");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateCompound> | null>(null);

  function calculate() {
    setError(null);
    const p = parseNumber(principal);
    const r = parseNumber(rate);
    const y = parseNumber(years);
    if (p === null) return setError("Please enter a valid principal.");
    if (r === null) return setError("Please enter a valid interest rate.");
    if (y === null) return setError("Please enter a valid time period.");
    try {
      setResult(calculateCompound(p, r, y, freq));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate.");
    }
  }

  const max = result ? result.finalAmount : 1;

  return (
    <ToolPage toolId="compound-interest">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="p" label="Principal" value={principal} onChange={setPrincipal} inputMode="decimal" suffix="₹" />
          <InputField id="r" label="Annual interest rate" value={rate} onChange={setRate} inputMode="decimal" suffix="%" />
          <InputField id="y" label="Time (years)" value={years} onChange={setYears} inputMode="decimal" />
          <SelectField
            id="f"
            label="Compounding frequency"
            value={freq}
            onChange={(v) => setFreq(v as CompoundFreq)}
            options={(Object.keys(COMPOUND_FREQ) as CompoundFreq[]).map((k) => ({
              value: k,
              label: k.charAt(0).toUpperCase() + k.slice(1),
            }))}
          />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setPrincipal("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.finalAmount)}
          details={[
            { label: "Principal", value: formatINR(result.principal) },
            { label: "Interest earned", value: formatINR(result.interest) },
            { label: "Final amount", value: formatINR(result.finalAmount) },
          ]}
          copyText={`Final amount ${formatINR(result.finalAmount)}, interest ${formatINR(result.interest)}`}
        >
          <div className="mt-6 space-y-2">
            <p className="text-sm text-result-muted">Growth by year</p>
            {result.points.map((p) => (
              <div key={p.year} className="flex items-center gap-3">
                <span className="w-12 text-sm tabular-nums">Y{p.year}</span>
                <div className="h-2 flex-1 rounded-full bg-card/50">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${Math.max(4, (p.amount / max) * 100)}%` }}
                  />
                </div>
                <span className="w-28 text-right text-sm tabular-nums">{formatINR(p.amount)}</span>
              </div>
            ))}
          </div>
        </ResultCard>
      ) : null}
    </ToolPage>
  );
}
