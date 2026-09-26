import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { ResultCard } from "@/components/result-card";
import { CopyButton } from "@/components/copy-button";
import { ResetButton } from "@/components/reset-button";
import { Label } from "@/components/ui/label";
import { analyzeText, formatReadingTime } from "@/lib/calc/text";
import { formatNumber } from "@/lib/format";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/tools/word-counter")({
  component: Page,
  head: () =>
    seo({
      title: "Word Counter",
      description: "Count words, characters, sentences, paragraphs and reading time. Processed locally in your browser.",
      path: "/tools/word-counter",
    }),
});

function Page() {
  const [text, setText] = useState("");
  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <ToolPage toolId="word-counter">
      <CalculatorCard>
        <div className="flex flex-col gap-4">
          <Label htmlFor="text">Text</Label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            placeholder="Paste or type your text here. Nothing is uploaded."
            className="w-full rounded-lg border border-border bg-card px-3 py-3 text-base leading-relaxed shadow-[var(--shadow-border)] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <CopyButton text={text} label="Copy text" />
            <ResetButton onClick={() => setText("")} />
          </div>
        </div>
      </CalculatorCard>
      <ResultCard
        title="Analysis"
        primary={`${formatNumber(stats.words, 0)} words`}
        details={[
          { label: "Characters", value: formatNumber(stats.characters, 0) },
          { label: "Characters (no spaces)", value: formatNumber(stats.charactersNoSpaces, 0) },
          { label: "Sentences", value: formatNumber(stats.sentences, 0) },
          { label: "Paragraphs", value: formatNumber(stats.paragraphs, 0) },
          { label: "Lines", value: formatNumber(stats.lines, 0) },
          { label: "Reading time", value: formatReadingTime(stats.readingMinutes) },
        ]}
        copyText={`${stats.words} words, ${stats.characters} characters, ${stats.sentences} sentences, ${formatReadingTime(stats.readingMinutes)} reading time`}
      />
    </ToolPage>
  );
}
