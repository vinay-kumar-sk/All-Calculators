import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { SelectField } from "@/components/select-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { ModeTabs } from "@/components/mode-tabs";
import { dateAddSubtract, parseISODate, type DateUnit } from "@/lib/calc/dates";
import { formatLongDate, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/date-add-subtract")({
  component: Page,
  head: () =>
    seo({
      title: "Date Add/Subtract Calculator",
      description: "Add or subtract days, weeks, months or years from a date.",
      path: "/calculators/date-add-subtract",
    }),
});

function Page() {
  const [start, setStart] = useState("");
  const [amount, setAmount] = useState("7");
  const [unit, setUnit] = useState<DateUnit>("days");
  const [mode, setMode] = useState<"add" | "subtract">("add");
  const [error, setError] = useState<string | null>(null);
  const [out, setOut] = useState<Date | null>(null);

  function calculate() {
    setError(null);
    const d = parseISODate(start);
    const n = parseNumber(amount);
    if (!d) return setError("Please enter a valid starting date.");
    if (n === null) return setError("Please enter a valid number.");
    try {
      setOut(dateAddSubtract(d, n, unit, mode));
    } catch (e) {
      setOut(null);
      setError(e instanceof Error ? e.message : "Could not calculate that date.");
    }
  }

  return (
    <ToolPage toolId="date-add-subtract">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs
            label="Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: "add", label: "Add" },
              { value: "subtract", label: "Subtract" },
            ]}
          />
          <InputField id="dstart" label="Starting date" type="date" value={start} onChange={setStart} />
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField id="amt" label="Number" value={amount} onChange={setAmount} inputMode="numeric" />
            <SelectField
              id="unit"
              label="Unit"
              value={unit}
              onChange={(v) => setUnit(v as DateUnit)}
              options={[
                { value: "days", label: "Days" },
                { value: "weeks", label: "Weeks" },
                { value: "months", label: "Months" },
                { value: "years", label: "Years" },
              ]}
            />
          </div>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setStart("");
                setAmount("7");
                setOut(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {out ? (
        <ResultCard
          primary={formatLongDate(out)}
          details={[{ label: "ISO date", value: out.toISOString().slice(0, 10) }]}
          copyText={formatLongDate(out)}
        />
      ) : null}
    </ToolPage>
  );
}
