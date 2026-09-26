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
import { UNIT_GROUPS, convertUnit, type UnitKind } from "@/lib/calc/units";
import { formatPrecise, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/unit-converter")({
  component: Page,
  head: () =>
    seo({
      title: "Unit Converter",
      description: "Convert length, weight, temperature, area, volume, time and data units.",
      path: "/calculators/unit-converter",
    }),
});

const KINDS = (Object.keys(UNIT_GROUPS) as UnitKind[]).map((k) => ({
  value: k,
  label: UNIT_GROUPS[k].label,
}));

function Page() {
  const [kind, setKind] = useState<UnitKind>("length");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("km");
  const [to, setTo] = useState("mi");
  const [error, setError] = useState<string | null>(null);
  const [out, setOut] = useState<string | null>(null);

  function onKind(k: UnitKind) {
    setKind(k);
    const units = UNIT_GROUPS[k].units;
    setFrom(units[0].id);
    setTo(units[1]?.id ?? units[0].id);
    setOut(null);
    setError(null);
  }

  function calculate() {
    setError(null);
    const n = parseNumber(value);
    if (n === null) return setError("Please enter a valid number.");
    try {
      const r = convertUnit(kind, n, from, to);
      setOut(formatPrecise(r, 8));
    } catch (e) {
      setOut(null);
      setError(e instanceof Error ? e.message : "Could not convert.");
    }
  }

  const unitOpts = UNIT_GROUPS[kind].units.map((u) => ({ value: u.id, label: u.label }));
  const fromLabel = UNIT_GROUPS[kind].units.find((u) => u.id === from)?.label ?? from;
  const toLabel = UNIT_GROUPS[kind].units.find((u) => u.id === to)?.label ?? to;

  return (
    <ToolPage toolId="unit-converter">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs label="Measurement" value={kind} onChange={onKind} options={KINDS} />
          <InputField id="uv" label="Value" value={value} onChange={setValue} inputMode="decimal" />
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField id="from" label="From" value={from} onChange={setFrom} options={unitOpts} />
            <SelectField id="to" label="To" value={to} onChange={setTo} options={unitOpts} />
          </div>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setValue("1");
                setOut(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {out ? (
        <ResultCard
          primary={`${out} ${to}`}
          details={[
            { label: "From", value: `${value} ${fromLabel}` },
            { label: "To", value: toLabel },
          ]}
          copyText={`${value} ${from} = ${out} ${to}`}
        />
      ) : null}
    </ToolPage>
  );
}
