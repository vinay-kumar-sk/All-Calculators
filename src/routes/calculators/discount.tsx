import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateDiscount } from "@/lib/calc/finance";
import { formatINR, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/discount")({
  component: Page,
  head: () =>
    seo({
      title: "Discount Calculator",
      description: "Calculate discount amount, final price and percentage saved.",
      path: "/calculators/discount",
    }),
});

function Page() {
  const [price, setPrice] = useState("");
  const [pct, setPct] = useState("20");
  const [extra, setExtra] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateDiscount> | null>(null);

  function calculate() {
    setError(null);
    const p = parseNumber(price);
    const d = parseNumber(pct);
    const e = extra.trim() === "" ? 0 : parseNumber(extra);
    if (p === null) return setError("Please enter a valid original price.");
    if (d === null) return setError("Please enter a valid discount percentage.");
    if (e === null) return setError("Please enter a valid additional discount.");
    try {
      setResult(calculateDiscount(p, d, e));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Could not calculate.");
    }
  }

  return (
    <ToolPage toolId="discount">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(ev) => {
            ev.preventDefault();
            calculate();
          }}
        >
          <InputField id="price" label="Original price" value={price} onChange={setPrice} inputMode="decimal" suffix="₹" />
          <InputField id="disc" label="Discount percentage" value={pct} onChange={setPct} inputMode="decimal" suffix="%" />
          <InputField
            id="extra"
            label="Additional discount (optional)"
            value={extra}
            onChange={setExtra}
            inputMode="decimal"
            suffix="%"
            hint="Applied after the first discount."
          />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setPrice("");
                setPct("20");
                setExtra("");
                setError(null);
                setResult(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatINR(result.finalPrice)}
          details={[
            { label: "Original price", value: formatINR(result.original) },
            { label: "First discount", value: formatINR(result.firstDiscount) },
            { label: "Extra discount", value: formatINR(result.extraDiscount) },
            { label: "You save", value: `${formatINR(result.totalSaved)} (${formatPercent(result.percentSaved)})` },
          ]}
          copyText={`Final price ${formatINR(result.finalPrice)}. Saved ${formatINR(result.totalSaved)} (${formatPercent(result.percentSaved)}).`}
        />
      ) : null}
    </ToolPage>
  );
}
