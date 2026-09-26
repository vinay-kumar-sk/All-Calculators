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
import { parseClock, timeDuration } from "@/lib/calc/dates";
import { formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/time-duration")({
  component: Page,
  head: () =>
    seo({
      title: "Time Duration Calculator",
      description: "Find the duration between two times, including spans that cross midnight.",
      path: "/calculators/time-duration",
    }),
});

function Page() {
  const [fmt, setFmt] = useState<"12" | "24">("12");
  const [sh, setSh] = useState("11");
  const [sm, setSm] = useState("00");
  const [ss, setSs] = useState("00");
  const [sp, setSp] = useState<"AM" | "PM">("PM");
  const [eh, setEh] = useState("2");
  const [em, setEm] = useState("00");
  const [es, setEs] = useState("00");
  const [ep, setEp] = useState<"AM" | "PM">("AM");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof timeDuration> | null>(null);

  function calculate() {
    setError(null);
    try {
      const h12 = fmt === "12";
      const start = parseClock(Math.trunc(parseNumber(sh) ?? NaN), Math.trunc(parseNumber(sm) ?? NaN), Math.trunc(parseNumber(ss) ?? 0), sp, h12);
      const end = parseClock(Math.trunc(parseNumber(eh) ?? NaN), Math.trunc(parseNumber(em) ?? NaN), Math.trunc(parseNumber(es) ?? 0), ep, h12);
      setResult(timeDuration(start, end));
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Please enter valid times.");
    }
  }

  return (
    <ToolPage toolId="time-duration">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs
            label="Clock format"
            value={fmt}
            onChange={setFmt}
            options={[
              { value: "12", label: "12-hour" },
              { value: "24", label: "24-hour" },
            ]}
          />
          <fieldset className="grid gap-3 sm:grid-cols-4">
            <legend className="mb-2 text-sm font-medium">Start time</legend>
            <InputField id="sh" label="Hour" value={sh} onChange={setSh} inputMode="numeric" />
            <InputField id="sm" label="Minutes" value={sm} onChange={setSm} inputMode="numeric" />
            <InputField id="ss" label="Seconds" value={ss} onChange={setSs} inputMode="numeric" />
            {fmt === "12" ? (
              <SelectField
                id="sp"
                label="AM/PM"
                value={sp}
                onChange={(v) => setSp(v as "AM" | "PM")}
                options={[
                  { value: "AM", label: "AM" },
                  { value: "PM", label: "PM" },
                ]}
              />
            ) : null}
          </fieldset>
          <fieldset className="grid gap-3 sm:grid-cols-4">
            <legend className="mb-2 text-sm font-medium">End time</legend>
            <InputField id="eh" label="Hour" value={eh} onChange={setEh} inputMode="numeric" />
            <InputField id="em" label="Minutes" value={em} onChange={setEm} inputMode="numeric" />
            <InputField id="es" label="Seconds" value={es} onChange={setEs} inputMode="numeric" />
            {fmt === "12" ? (
              <SelectField
                id="ep"
                label="AM/PM"
                value={ep}
                onChange={(v) => setEp(v as "AM" | "PM")}
                options={[
                  { value: "AM", label: "AM" },
                  { value: "PM", label: "PM" },
                ]}
              />
            ) : null}
          </fieldset>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={`${result.hours} h ${result.minutes} m ${result.seconds} s`}
          details={[
            { label: "Hours", value: formatNumber(result.hours, 0) },
            { label: "Minutes", value: formatNumber(result.minutes, 0) },
            { label: "Seconds", value: formatNumber(result.seconds, 0) },
            { label: "Total minutes", value: formatNumber(result.totalMinutes, 0) },
            { label: "Crossed midnight", value: result.crossedMidnight ? "Yes" : "No" },
          ]}
          copyText={`${result.hours} hours, ${result.minutes} minutes, ${result.seconds} seconds`}
        />
      ) : null}
    </ToolPage>
  );
}
