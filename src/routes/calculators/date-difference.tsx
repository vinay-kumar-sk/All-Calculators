import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { dateDifference, parseISODate } from "@/lib/calc/dates";
import { formatNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/date-difference")({
  component: Page,
  head: () =>
    seo({
      title: "Date Difference Calculator",
      description: "Find days, weeks, months and years between two dates.",
      path: "/calculators/date-difference",
    }),
});

function Page() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ primary: string; details: { label: string; value: string }[]; copy: string } | null>(null);

  function calculate() {
    setError(null);
    const a = parseISODate(start);
    const b = parseISODate(end);
    if (!a) return setError("Please enter a valid start date.");
    if (!b) return setError("Please enter a valid end date.");
    const r = dateDifference(a, b);
    const span = `${r.years} years, ${r.months} months, ${r.days} days`;
    const prefix = r.inverted ? "End is before start · " : "";
    setResult({
      primary: `${prefix}${formatNumber(r.totalDays, 0)} days`,
      details: [
        { label: "Calendar span", value: span },
        { label: "Weeks", value: `${r.weeks} weeks, ${r.weekRemainder} days` },
        { label: "Total days", value: formatNumber(r.totalDays, 0) },
      ],
      copy: `${prefix}${span} (${r.totalDays} days)`,
    });
  }

  return (
    <ToolPage toolId="date-difference">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField id="start" label="Start date" type="date" value={start} onChange={setStart} />
            <InputField id="end" label="End date" type="date" value={end} onChange={setEnd} />
          </div>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setStart("");
                setEnd("");
                setError(null);
                setResult(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? <ResultCard primary={result.primary} details={result.details} copyText={result.copy} /> : null}
    </ToolPage>
  );
}
