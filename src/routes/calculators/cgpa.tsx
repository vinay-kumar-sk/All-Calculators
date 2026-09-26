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
import { ModeTabs } from "@/components/mode-tabs";
import { calculateCgpa } from "@/lib/calc/education";
import { formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/cgpa")({
  component: Page,
  head: () =>
    seo({
      title: "CGPA Calculator",
      description: "Calculate CGPA from semester SGPA using a simple average or credit-weighted method.",
      path: "/calculators/cgpa",
    }),
});

type Row = { name: string; sgpa: string; credits: string };

function Page() {
  const [rows, setRows] = useState<Row[]>([
    { name: "Semester 1", sgpa: "", credits: "" },
    { name: "Semester 2", sgpa: "", credits: "" },
  ]);
  const [method, setMethod] = useState<"simple" | "weighted">("weighted");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateCgpa> | null>(null);

  function calculate() {
    setError(null);
    try {
      const parsed = rows.map((r) => ({
        name: r.name,
        sgpa: parseNumber(r.sgpa) ?? Number.NaN,
        credits: parseNumber(r.credits) ?? 0,
      }));
      setResult(calculateCgpa(parsed, method));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate CGPA.");
    }
  }

  return (
    <ToolPage toolId="cgpa">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs
            label="Method"
            value={method}
            onChange={setMethod}
            options={[
              { value: "weighted", label: "Credit-weighted" },
              { value: "simple", label: "Simple average" },
            ]}
          />
          <p className="text-sm text-muted-foreground">
            {method === "weighted"
              ? "Using credit-weighted CGPA: sum(SGPA × credits) ÷ sum(credits)."
              : "Using a simple average of SGPA values. Credits are ignored."}
          </p>
          <div className="flex flex-col gap-4">
            {rows.map((row, i) => (
              <div key={i} className="grid gap-3 rounded-lg bg-muted/60 p-3 sm:grid-cols-[1fr_5rem_5rem_auto]">
                <div>
                  <Label htmlFor={`n-${i}`} className="sr-only">
                    Semester name
                  </Label>
                  <Input id={`n-${i}`} value={row.name} onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} placeholder="Semester" />
                </div>
                <div>
                  <Label htmlFor={`s-${i}`} className="sr-only">
                    SGPA
                  </Label>
                  <Input id={`s-${i}`} inputMode="decimal" value={row.sgpa} onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, sgpa: e.target.value } : x)))} placeholder="SGPA" />
                </div>
                <div>
                  <Label htmlFor={`c-${i}`} className="sr-only">
                    Credits
                  </Label>
                  <Input id={`c-${i}`} inputMode="decimal" value={row.credits} onChange={(e) => setRows((r) => r.map((x, j) => (j === i ? { ...x, credits: e.target.value } : x)))} placeholder="Credits" />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Remove semester"
                  onClick={() => setRows((r) => (r.length === 1 ? r : r.filter((_, j) => j !== i)))}
                >
                  <Trash2 />
                </Button>
              </div>
            ))}
          </div>
          <Button
            variant="secondary"
            onClick={() => setRows((r) => [...r, { name: `Semester ${r.length + 1}`, sgpa: "", credits: "" }])}
          >
            <Plus />
            Add semester
          </Button>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setRows([
                  { name: "Semester 1", sgpa: "", credits: "" },
                  { name: "Semester 2", sgpa: "", credits: "" },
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
          primary={formatNumber(result.cgpa, 2)}
          details={[
            { label: "Method", value: result.method === "weighted" ? "Credit-weighted" : "Simple average" },
            { label: "Semesters", value: String(result.semesters) },
            { label: "Total credits", value: formatNumber(result.totalCredits, 2) },
          ]}
          copyText={`CGPA ${formatNumber(result.cgpa, 2)} (${result.method === "weighted" ? "credit-weighted" : "simple average"})`}
        />
      ) : null}
    </ToolPage>
  );
}
