import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateMarks } from "@/lib/calc/education";
import { formatNumber, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/marks-percentage")({
  component: Page,
  head: () =>
    seo({
      title: "Marks Percentage Calculator",
      description: "Add subject marks and convert them to an overall percentage.",
      path: "/calculators/marks-percentage",
    }),
});

type Row = { name: string; obtained: string; maximum: string };

function Page() {
  const [rows, setRows] = useState<Row[]>([
    { name: "Subject 1", obtained: "", maximum: "100" },
    { name: "Subject 2", obtained: "", maximum: "100" },
  ]);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateMarks> | null>(null);

  function calculate() {
    setError(null);
    try {
      setResult(
        calculateMarks(
          rows.map((r) => ({
            name: r.name,
            obtained: parseNumber(r.obtained) ?? Number.NaN,
            maximum: parseNumber(r.maximum) ?? Number.NaN,
          })),
        ),
      );
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate percentage.");
    }
  }

  return (
    <ToolPage toolId="marks-percentage">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <div className="flex flex-col gap-4">
            {rows.map((row, i) => (
              <div key={i} className="grid gap-3 rounded-lg bg-muted/60 p-3 sm:grid-cols-[1fr_6rem_6rem_auto]">
                <div>
                  <Label htmlFor={`mn-${i}`} className="sr-only">
                    Subject
                  </Label>
                  <Input
                    id={`mn-${i}`}
                    value={row.name}
                    onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                  />
                </div>
                <div>
                  <Label htmlFor={`mo-${i}`} className="sr-only">
                    Obtained
                  </Label>
                  <Input
                    id={`mo-${i}`}
                    inputMode="decimal"
                    placeholder="Obtained"
                    value={row.obtained}
                    onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, obtained: e.target.value } : x)))}
                  />
                </div>
                <div>
                  <Label htmlFor={`mm-${i}`} className="sr-only">
                    Maximum
                  </Label>
                  <Input
                    id={`mm-${i}`}
                    inputMode="decimal"
                    placeholder="Max"
                    value={row.maximum}
                    onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, maximum: e.target.value } : x)))}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Remove subject"
                  onClick={() => setRows((r) => (r.length === 1 ? r : r.filter((_, j) => j !== i)))}
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
          </div>
          <Button
            variant="secondary"
            onClick={() => setRows((r) => [...r, { name: `Subject ${r.length + 1}`, obtained: "", maximum: "100" }])}
          >
            <Plus />
            Add subject
          </Button>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setRows([
                  { name: "Subject 1", obtained: "", maximum: "100" },
                  { name: "Subject 2", obtained: "", maximum: "100" },
                ]);
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={formatPercent(result.percentage)}
          details={[
            { label: "Total marks", value: `${formatNumber(result.totalObtained, 2)} / ${formatNumber(result.totalMax, 2)}` },
            ...result.subjects.map((s) => ({
              label: s.name,
              value: `${formatNumber(s.obtained, 2)}/${formatNumber(s.maximum, 2)} (${formatPercent(s.percentage)})`,
            })),
          ]}
          copyText={`Percentage ${formatPercent(result.percentage)} (${formatNumber(result.totalObtained, 2)}/${formatNumber(result.totalMax, 2)})`}
        />
      ) : null}
    </ToolPage>
  );
}
