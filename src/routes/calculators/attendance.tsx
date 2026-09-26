import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { InputField } from "@/components/input-field";
import { ResultCard, ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { calculateAttendance } from "@/lib/calc/education";
import { formatNumber, formatPercent, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/attendance")({
  component: Page,
  head: () =>
    seo({
      title: "Attendance Calculator",
      description: "Find attendance percentage and how many more classes you need for a target.",
      path: "/calculators/attendance",
    }),
});

function Page() {
  const [total, setTotal] = useState("");
  const [attended, setAttended] = useState("");
  const [target, setTarget] = useState("75");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateAttendance> | null>(null);

  function calculate() {
    setError(null);
    const t = parseNumber(total);
    const a = parseNumber(attended);
    const g = target.trim() === "" ? undefined : parseNumber(target);
    if (t === null) return setError("Please enter a valid total number of classes.");
    if (a === null) return setError("Please enter a valid number of classes attended.");
    if (target.trim() && g === null) return setError("Please enter a valid target percentage.");
    try {
      setResult(calculateAttendance(Math.round(t), Math.round(a), g ?? undefined));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate attendance.");
    }
  }

  return (
    <ToolPage toolId="attendance">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <InputField id="tot" label="Total classes" value={total} onChange={setTotal} inputMode="numeric" />
          <InputField id="att" label="Classes attended" value={attended} onChange={setAttended} inputMode="numeric" />
          <InputField id="tgt" label="Target attendance percentage" value={target} onChange={setTarget} inputMode="decimal" suffix="%" />
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setTotal("");
                setAttended("");
                setTarget("75");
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
            { label: "Attended", value: formatNumber(result.attended, 0) },
            { label: "Missed", value: formatNumber(result.missed, 0) },
            { label: "Needed for target", value: result.impossible ? "Not possible" : formatNumber(result.needed ?? 0, 0) },
            { label: "Note", value: result.message || "—" },
          ]}
          copyText={`Attendance ${formatPercent(result.percentage)}. ${result.message}`}
        />
      ) : null}
    </ToolPage>
  );
}
