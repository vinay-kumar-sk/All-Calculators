import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateAge, parseISODate } from "@/lib/calc/dates";
import { formatLongDate, formatNumber, formatDateISO } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/age")({
  component: Page,
  head: () =>
    seo({
      title: "Age Calculator",
      description: "Calculate exact age in years, months and days, plus the next birthday.",
      path: "/calculators/age",
    }),
});

function Page() {
  const [dob, setDob] = useState("");
  const [asOf, setAsOf] = useState(() => formatDateISO(new Date()));
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ primary: string; details: { label: string; value: string }[]; copy: string } | null>(null);

  function calculate() {
    setError(null);
    const start = parseISODate(dob);
    const end = parseISODate(asOf);
    if (!start) return setError("Please enter a valid date of birth.");
    if (!end) return setError("Please enter a valid “as of” date.");
    try {
      const r = calculateAge(start, end);
      const primary = `${r.years} years, ${r.months} months, ${r.days} days`;
      setResult({
        primary,
        details: [
          { label: "Years", value: String(r.years) },
          { label: "Months", value: String(r.months) },
          { label: "Days", value: String(r.days) },
          { label: "Total days", value: formatNumber(r.totalDays, 0) },
          { label: "Next birthday", value: formatLongDate(r.nextBirthday) },
          { label: "Days until birthday", value: String(r.daysUntilBirthday) },
        ],
        copy: `Age: ${primary}. Total days: ${r.totalDays}. Next birthday: ${formatLongDate(r.nextBirthday)}.`,
      });
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Please check the dates.");
    }
  }

  return (
    <ToolPage toolId="age">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="dob" label="Date of birth" type="date" value={dob} onChange={setDob} />
          <InputField id="asof" label="Calculate as of" type="date" value={asOf} onChange={setAsOf} />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setDob("");
                setAsOf(formatDateISO(new Date()));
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
