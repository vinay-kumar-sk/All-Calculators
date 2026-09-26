import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { SelectField } from "@/components/select-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateSalary, type TaxMode } from "@/lib/calc/finance";
import { formatINR, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/salary")({
  component: Page,
  head: () =>
    seo({
      title: "Salary Calculator",
      description: "Break annual CTC into monthly estimates with visible allowances, deductions and tax options.",
      path: "/calculators/salary",
    }),
});

function Page() {
  const [ctc, setCtc] = useState("");
  const [basic, setBasic] = useState("");
  const [allow, setAllow] = useState("");
  const [ded, setDed] = useState("0");
  const [pf, setPf] = useState("12");
  const [taxMode, setTaxMode] = useState<TaxMode>("none");
  const [customTax, setCustomTax] = useState("10");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateSalary> | null>(null);

  function calculate() {
    setError(null);
    const annualCtc = parseNumber(ctc);
    if (annualCtc === null) return setError("Please enter a valid annual CTC.");
    const basicN = basic.trim() ? parseNumber(basic) : annualCtc * 0.4;
    const allowN = allow.trim() ? parseNumber(allow) : annualCtc - (basicN ?? 0);
    const dedN = parseNumber(ded) ?? 0;
    const pfN = parseNumber(pf);
    const taxN = parseNumber(customTax) ?? 0;
    if (basicN === null) return setError("Please enter a valid basic salary.");
    if (allowN === null) return setError("Please enter valid allowances.");
    if (pfN === null) return setError("Please enter a valid PF percentage.");
    try {
      setResult(
        calculateSalary({
          annualCtc,
          basic: basicN,
          allowances: allowN,
          otherDeductions: dedN,
          pfPercentOfBasic: pfN,
          taxMode,
          customTaxPercent: taxN,
        }),
      );
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate salary.");
    }
  }

  return (
    <ToolPage toolId="salary">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="ctc" label="Annual CTC" value={ctc} onChange={setCtc} inputMode="decimal" suffix="₹" />
          <InputField
            id="basic"
            label="Annual basic salary"
            value={basic}
            onChange={setBasic}
            inputMode="decimal"
            suffix="₹"
            hint="Leave blank to use 40% of CTC."
          />
          <InputField
            id="allow"
            label="Annual allowances"
            value={allow}
            onChange={setAllow}
            inputMode="decimal"
            suffix="₹"
            hint="Leave blank to use CTC minus basic."
          />
          <InputField id="pf" label="Employee PF (% of basic)" value={pf} onChange={setPf} inputMode="decimal" suffix="%" />
          <InputField id="ded" label="Other annual deductions" value={ded} onChange={setDed} inputMode="decimal" suffix="₹" />
          <SelectField
            id="tax"
            label="Income tax estimate"
            value={taxMode}
            onChange={(v) => setTaxMode(v as TaxMode)}
            options={[
              { value: "none", label: "None" },
              { value: "custom", label: "Custom percentage of gross" },
              { value: "india-new-2025", label: "India new regime FY 2025–26 (simplified)" },
            ]}
          />
          {taxMode === "custom" ? (
            <InputField id="ctax" label="Custom tax percentage" value={customTax} onChange={setCustomTax} inputMode="decimal" suffix="%" />
          ) : null}
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setCtc("");
                setBasic("");
                setAllow("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.monthlyTakeHome)}
          details={[
            { label: "Monthly gross (est.)", value: formatINR(result.monthlyGross) },
            { label: "Annual gross (est.)", value: formatINR(result.annualGross) },
            { label: "Monthly deductions (est.)", value: formatINR(result.monthlyDeductions) },
            { label: "Estimated take-home / month", value: formatINR(result.monthlyTakeHome) },
            { label: "Estimated take-home / year", value: formatINR(result.annualTakeHome) },
          ]}
          copyText={`Estimated monthly take-home ${formatINR(result.monthlyTakeHome)}`}
        >
          <ul className="mt-6 list-disc space-y-1 pl-5 text-sm text-result-muted">
            {result.assumptions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </ResultCard>
      ) : null}
    </ToolPage>
  );
}
