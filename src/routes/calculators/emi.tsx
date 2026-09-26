import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { SelectField } from "@/components/select-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateEmi } from "@/lib/calc/finance";
import { formatINR, formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/emi")({
  component: Page,
  head: () =>
    seo({
      title: "EMI Calculator",
      description: "Estimate monthly loan EMI, total interest and total payment.",
      path: "/calculators/emi",
    }),
});

function Page() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState<"years" | "months">("years");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateEmi> | null>(null);

  function calculate() {
    setError(null);
    const p = parseNumber(amount);
    const r = parseNumber(rate);
    const t = parseNumber(tenure);
    if (p === null) return setError("Please enter a valid loan amount.");
    if (r === null) return setError("Please enter a valid interest rate.");
    if (t === null) return setError("Please enter a valid tenure.");
    try {
      setResult(calculateEmi(p, r, t, unit));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate EMI.");
    }
  }

  const interestShare = result ? (result.totalInterest / result.totalPayment) * 100 : 0;

  return (
    <ToolPage toolId="emi">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="loan" label="Loan amount" value={amount} onChange={setAmount} inputMode="decimal" suffix="₹" />
          <InputField id="rate" label="Annual interest rate" value={rate} onChange={setRate} inputMode="decimal" suffix="%" />
          <div className="grid gap-5 sm:grid-cols-2">
            <InputField id="ten" label="Tenure" value={tenure} onChange={setTenure} inputMode="decimal" />
            <SelectField
              id="tunit"
              label="Tenure unit"
              value={unit}
              onChange={(v) => setUnit(v as "years" | "months")}
              options={[
                { value: "years", label: "Years" },
                { value: "months", label: "Months" },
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
                setAmount("");
                setRate("10");
                setTenure("5");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.emi)}
          details={[
            { label: "Principal", value: formatINR(result.principal) },
            { label: "Monthly EMI", value: formatINR(result.emi) },
            { label: "Total interest", value: formatINR(result.totalInterest) },
            { label: "Total payment", value: formatINR(result.totalPayment) },
            { label: "Tenure", value: `${result.months} months` },
          ]}
          copyText={`EMI ${formatINR(result.emi)} · Interest ${formatINR(result.totalInterest)} · Total ${formatINR(result.totalPayment)}`}
        >
          <div className="mt-6">
            <p className="text-sm text-result-muted">Payment split</p>
            <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-card/50">
              <span className="bg-primary" style={{ width: `${100 - interestShare}%` }} />
              <span className="bg-result-muted" style={{ width: `${interestShare}%` }} />
            </div>
            <p className="mt-2 text-sm text-result-muted">
              Principal {formatNumber(100 - interestShare)}% · Interest {formatNumber(interestShare)}%
            </p>
          </div>
        </ResultCard>
      ) : null}
    </ToolPage>
  );
}
