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
import { calculateArea, type Shape } from "@/lib/calc/geometry";
import { formatNumber, parseNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/calculators/area")({
  component: Page,
  head: () =>
    seo({
      title: "Area Calculator",
      description: "Find the area and perimeter of a square, rectangle, triangle or circle.",
      path: "/calculators/area",
    }),
});

function Page() {
  const [shape, setShape] = useState<Shape>("rectangle");
  const [unit, setUnit] = useState("m");
  const [side, setSide] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [base, setBase] = useState("");
  const [height, setHeight] = useState("");
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");
  const [s3, setS3] = useState("");
  const [radius, setRadius] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReturnType<typeof calculateArea> | null>(null);

  function n(v: string) {
    return parseNumber(v) ?? Number.NaN;
  }

  function calculate() {
    setError(null);
    try {
      setResult(
        calculateArea(
          shape,
          {
            side: n(side),
            length: n(length),
            width: n(width),
            base: n(base),
            height: n(height),
            side1: n(s1),
            side2: n(s2),
            side3: n(s3),
            radius: n(radius),
          },
          unit,
        ),
      );
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "Could not calculate area.");
    }
  }

  return (
    <ToolPage toolId="area">
      <CalculatorCard>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            calculate();
          }}
        >
          <ModeTabs
            label="Shape"
            value={shape}
            onChange={setShape}
            options={[
              { value: "square", label: "Square" },
              { value: "rectangle", label: "Rectangle" },
              { value: "triangle", label: "Triangle" },
              { value: "circle", label: "Circle" },
            ]}
          />
          <SelectField
            id="unit"
            label="Unit"
            value={unit}
            onChange={setUnit}
            options={[
              { value: "mm", label: "Millimetres" },
              { value: "cm", label: "Centimetres" },
              { value: "m", label: "Metres" },
              { value: "ft", label: "Feet" },
              { value: "in", label: "Inches" },
            ]}
          />
          {shape === "square" ? <InputField id="side" label="Side" value={side} onChange={setSide} inputMode="decimal" /> : null}
          {shape === "rectangle" ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <InputField id="len" label="Length" value={length} onChange={setLength} inputMode="decimal" />
              <InputField id="wid" label="Width" value={width} onChange={setWidth} inputMode="decimal" />
            </div>
          ) : null}
          {shape === "triangle" ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <InputField id="base" label="Base" value={base} onChange={setBase} inputMode="decimal" />
                <InputField id="ht" label="Height" value={height} onChange={setHeight} inputMode="decimal" />
              </div>
              <p className="text-sm text-muted-foreground">Optional sides for perimeter:</p>
              <div className="grid gap-5 sm:grid-cols-3">
                <InputField id="s1" label="Side a" value={s1} onChange={setS1} inputMode="decimal" />
                <InputField id="s2" label="Side b" value={s2} onChange={setS2} inputMode="decimal" />
                <InputField id="s3" label="Side c" value={s3} onChange={setS3} inputMode="decimal" />
              </div>
            </>
          ) : null}
          {shape === "circle" ? <InputField id="rad" label="Radius" value={radius} onChange={setRadius} inputMode="decimal" /> : null}
          {error ? <ErrorBanner message={error} /> : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg">
              Calculate
            </Button>
            <ResetButton
              onClick={() => {
                setSide("");
                setLength("");
                setWidth("");
                setBase("");
                setHeight("");
                setRadius("");
                setResult(null);
                setError(null);
              }}
            />
          </div>
        </form>
      </CalculatorCard>
      {result ? (
        <ResultCard
          primary={`${formatNumber(result.area, 4)} ${result.unit}²`}
          details={[
            {
              label: result.shape === "circle" ? "Circumference" : "Perimeter",
              value: result.perimeter == null ? "—" : `${formatNumber(result.perimeter, 4)} ${result.unit}`,
            },
          ]}
          copyText={`Area ${formatNumber(result.area, 4)} ${result.unit}²`}
        />
      ) : null}
    </ToolPage>
  );
}
