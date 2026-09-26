import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { ErrorBanner } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { Button } from "@/components/ui/button";
import { evaluateExpression, type AngleMode } from "@/lib/calc/scientific";
import { formatPrecise } from "@/lib/format";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calculators/scientific")({
  component: Page,
  head: () =>
    seo({
      title: "Scientific Calculator",
      description: "Scientific calculator with trig, logs, powers, factorial, keyboard support and history.",
      path: "/calculators/scientific",
    }),
});

const KEYS: { label: string; insert?: string; action?: string; wide?: boolean; tone?: "muted" | "accent" | "eq" }[] = [
  { label: "C", action: "clear", tone: "muted" },
  { label: "⌫", action: "del", tone: "muted" },
  { label: "(", insert: "(" },
  { label: ")", insert: ")" },
  { label: "%", insert: "%" },
  { label: "sin", insert: "sin(" },
  { label: "cos", insert: "cos(" },
  { label: "tan", insert: "tan(" },
  { label: "asin", insert: "asin(" },
  { label: "acos", insert: "acos(" },
  { label: "atan", insert: "atan(" },
  { label: "log", insert: "log(" },
  { label: "ln", insert: "ln(" },
  { label: "√", insert: "sqrt(" },
  { label: "x²", insert: "^2" },
  { label: "x^y", insert: "^" },
  { label: "1/x", insert: "^(−1)", action: "recip" },
  { label: "n!", insert: "!" },
  { label: "π", insert: "π" },
  { label: "e", insert: "e" },
  { label: "7", insert: "7" },
  { label: "8", insert: "8" },
  { label: "9", insert: "9" },
  { label: "÷", insert: "/", tone: "accent" },
  { label: "4", insert: "4" },
  { label: "5", insert: "5" },
  { label: "6", insert: "6" },
  { label: "×", insert: "*", tone: "accent" },
  { label: "1", insert: "1" },
  { label: "2", insert: "2" },
  { label: "3", insert: "3" },
  { label: "−", insert: "-", tone: "accent" },
  { label: "0", insert: "0" },
  { label: ".", insert: "." },
  { label: "=", action: "eq", tone: "eq" },
  { label: "+", insert: "+", tone: "accent" },
];

function Page() {
  const [expr, setExpr] = useState("");
  const [mode, setMode] = useState<AngleMode>("deg");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<{ expr: string; result: string }[]>([]);

  const evaluate = useCallback(
    (raw: string) => {
      setError(null);
      try {
        const value = evaluateExpression(raw, mode);
        const formatted = formatPrecise(value, 10);
        setResult(formatted);
        setHistory((h) => [{ expr: raw, result: formatted }, ...h].slice(0, 12));
      } catch (e) {
        setResult(null);
        setError(e instanceof Error ? e.message : "Invalid expression.");
      }
    },
    [mode],
  );

  function press(key: (typeof KEYS)[number]) {
    if (key.action === "clear") {
      setExpr("");
      setResult(null);
      setError(null);
      return;
    }
    if (key.action === "del") {
      setExpr((s) => s.slice(0, -1));
      return;
    }
    if (key.action === "eq") {
      evaluate(expr);
      return;
    }
    if (key.action === "recip") {
      setExpr((s) => (s ? `(${s})^(-1)` : "^(-1)"));
      return;
    }
    setExpr((s) => s + (key.insert ?? ""));
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "Enter") {
        e.preventDefault();
        evaluate(expr);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        setExpr((s) => s.slice(0, -1));
      } else if (e.key === "Escape") {
        setExpr("");
        setResult(null);
        setError(null);
      } else if (/^[0-9.+\-*/^()%]$/.test(e.key)) {
        e.preventDefault();
        setExpr((s) => s + e.key);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [evaluate, expr]);

  return (
    <ToolPage toolId="scientific">
      <CalculatorCard>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2" role="group" aria-label="Angle mode">
              {(["deg", "rad"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "inline-flex h-11 min-h-11 items-center rounded-full px-4 text-sm font-medium uppercase",
                    mode === m ? "bg-primary text-primary-foreground" : "bg-muted",
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
            <ResetButton
              onClick={() => {
                setExpr("");
                setResult(null);
                setError(null);
                setHistory([]);
              }}
            />
          </div>
          <label className="sr-only" htmlFor="sci-expr">
            Expression
          </label>
          <input
            id="sci-expr"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="h-14 w-full rounded-lg border border-border bg-muted px-4 font-mono text-lg tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="0"
            autoComplete="off"
            spellCheck={false}
          />
          <p className="min-h-8 font-display text-2xl tabular-nums text-primary" aria-live="polite">
            {result ?? ""}
          </p>
          {error ? <ErrorBanner message={error} /> : null}
          <div className="grid grid-cols-4 gap-2">
            {KEYS.map((k) => (
              <button
                key={k.label}
                type="button"
                onClick={() => press(k)}
                className={cn(
                  "inline-flex h-12 min-h-12 items-center justify-center rounded-md text-sm font-medium",
                  k.tone === "eq" && "bg-primary text-primary-foreground",
                  k.tone === "accent" && "bg-result text-result-fg",
                  k.tone === "muted" && "bg-muted text-foreground",
                  !k.tone && "bg-card text-foreground shadow-[var(--shadow-border)]",
                )}
              >
                {k.label}
              </button>
            ))}
          </div>
          <Button size="lg" onClick={() => evaluate(expr)}>
            Calculate
          </Button>
          {history.length > 0 ? (
            <div>
              <h2 className="text-sm font-medium">History</h2>
              <ul className="mt-2 max-h-48 overflow-auto rounded-lg bg-muted p-2 text-sm">
                {history.map((h, i) => (
                  <li key={`${h.expr}-${i}`}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-left hover:bg-card"
                      onClick={() => setExpr(h.result)}
                    >
                      <span className="truncate font-mono text-muted-foreground">{h.expr}</span>
                      <span className="shrink-0 font-mono tabular-nums">{h.result}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </CalculatorCard>
    </ToolPage>
  );
}
