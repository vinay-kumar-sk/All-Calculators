import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { ModeTabs } from "@/components/mode-tabs";
import { calculateGst } from "@/lib/calc/finance";
import { formatINR, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/gst")({
  component: Page,
  head: () =>
    seo({
      title: "GST Calculator",
      description: "Add or remove Indian GST and split CGST and SGST for common intra-state use.",
      path: "/calculators/gst",
    }),
});

const RATES = ["0", "5", "12", "18", "28", "custom"];

function Page() {
  const [amount, setAmount] = useState("");
  const [rateKey, setRateKey] = useState("18");
  const [custom, setCustom] = useState("");
  const [inclusive, setInclusive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateGst> | null>(null);

  function calculate() {
    setError(null);
    const a = parseNumber(amount);
    if (a === null) return setError("Please enter a valid amount.");
    const rate = rateKey === "custom" ? parseNumber(custom) : Number(rateKey);
    if (rate === null || Number.isNaN(rate)) return setError("Please enter a valid GST percentage.");
    try {
      setResult(calculateGst(a, rate, inclusive));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate GST.");
    }
  }

  return (
    <ToolPage toolId="gst">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="amt" label="Amount" value={amount} onChange={setAmount} inputMode="decimal" suffix="₹" />
          <fieldset>
            <legend className="mb-2 text-sm font-medium">GST rate</legend>
            <div className="flex flex-wrap gap-2">
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRateKey(r)}
                  className={`inline-flex h-11 min-h-11 items-center rounded-full px-4 text-sm font-medium ${rateKey === r ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  {r === "custom" ? "Custom" : `${r}%`}
                </button>
              ))}
            </div>
          </fieldset>
          {rateKey === "custom" ? (
            <InputField id="crate" label="Custom GST percentage" value={custom} onChange={setCustom} inputMode="decimal" suffix="%" />
          ) : null}
          <ModeTabs
            label="Amount type"
            value={inclusive ? "inc" : "exc"}
            onChange={(v) => setInclusive(v === "inc")}
            options={[
              { value: "exc", label: "Exclude GST (add tax)" },
              { value: "inc", label: "Include GST (remove tax)" },
            ]}
          />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setAmount("");
                setCustom("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.total)}
          details={[
            { label: "Taxable amount", value: formatINR(result.base) },
            { label: "GST", value: `${formatINR(result.gst)} (${formatPercent(result.rate)})` },
            { label: "CGST", value: formatINR(result.cgst) },
            { label: "SGST", value: formatINR(result.sgst) },
            { label: "Total", value: formatINR(result.total) },
          ]}
          copyText={`Base ${formatINR(result.base)}, GST ${formatINR(result.gst)}, Total ${formatINR(result.total)}`}
        />
      ) : null}
    </ToolPage>
  );
}
