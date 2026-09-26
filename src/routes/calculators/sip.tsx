import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateSip } from "@/lib/calc/finance";
import { formatINR, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/sip")({
  component: Page,
  head: () =>
    seo({
      title: "SIP Calculator",
      description: "Estimate the future value of a monthly systematic investment plan. Returns are estimates.",
      path: "/calculators/sip",
    }),
});

function Page() {
  const [monthly, setMonthly] = useState("");
  const [ret, setRet] = useState("12");
  const [years, setYears] = useState("10");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateSip> | null>(null);

  function calculate() {
    setError(null);
    const m = parseNumber(monthly);
    const r = parseNumber(ret);
    const y = parseNumber(years);
    if (m === null) return setError("Please enter a valid monthly investment.");
    if (r === null) return setError("Please enter a valid expected return.");
    if (y === null) return setError("Please enter a valid duration.");
    try {
      setResult(calculateSip(m, r, y));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate.");
    }
  }

  const max = result ? result.estimatedValue : 1;

  return (
    <ToolPage toolId="sip">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="m" label="Monthly investment" value={monthly} onChange={setMonthly} inputMode="decimal" suffix="₹" />
          <InputField id="r" label="Expected annual return" value={ret} onChange={setRet} inputMode="decimal" suffix="%" />
          <InputField id="y" label="Investment duration (years)" value={years} onChange={setYears} inputMode="decimal" />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setMonthly("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.estimatedValue)}
          details={[
            { label: "Total invested", value: formatINR(result.invested) },
            { label: "Estimated returns", value: formatINR(result.estimatedReturns) },
            { label: "Estimated final value", value: formatINR(result.estimatedValue) },
          ]}
          copyText={`Invested ${formatINR(result.invested)}, estimated value ${formatINR(result.estimatedValue)}`}
        >
          <div className="mt-6 space-y-2">
            <p className="text-sm text-result-muted">Estimated growth (not a guarantee)</p>
            {result.points.map((p) => (
              <div key={p.year} className="flex items-center gap-3">
                <span className="w-12 text-sm tabular-nums">Y{p.year}</span>
                <div className="h-2 flex-1 rounded-full bg-card/50">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${Math.max(4, (p.value / max) * 100)}%` }}
                  />
                </div>
                <span className="w-28 text-right text-sm tabular-nums">{formatINR(p.value)}</span>
              </div>
            ))}
          </div>
        </ResultCard>
      ) : null}
    </ToolPage>
  );
}
