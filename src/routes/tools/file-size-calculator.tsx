import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ToolPage } from "@/components/tool-page";
import { CalculatorCard } from "@/components/calculator-card";
import { ResultCard } from "@/components/result-card";
import { ResetButton } from "@/components/reset-button";
import { formatNumber } from "@/lib/format";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tools/file-size-calculator")({
  component: Page,
  head: () =>
    seo({
      title: "File Size Calculator",
      description: "See file sizes in bytes, KB, MB and GB. Files stay on your device and are not uploaded.",
      path: "/tools/file-size-calculator",
    }),
});

function formatBytes(bytes: number): { bytes: string; kb: string; mb: string; gb: string } {
  return {
    bytes: formatNumber(bytes, 0),
    kb: formatNumber(bytes / 1024, 2),
    mb: formatNumber(bytes / 1024 ** 2, 4),
    gb: formatNumber(bytes / 1024 ** 3, 6),
  };
}

function Page() {
  const [files, setFiles] = useState<File[]>([]);
  const [drag, setDrag] = useState(false);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
  }

  const total = useMemo(() => files.reduce((s, f) => s + f.size, 0), [files]);
  const sized = formatBytes(total);

  return (
    <ToolPage toolId="file-size">
      <CalculatorCard>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            addFiles(e.dataTransfer.files);
          }}
          className={cn(
            "flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/50 px-4 py-8 text-center",
            drag && "border-primary bg-result",
          )}
        >
          <p className="font-medium">Drop files here</p>
          <p className="mt-1 text-sm text-muted-foreground">or choose them from your device</p>
          <label className="mt-4 inline-flex h-11 min-h-11 cursor-pointer items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
            Select files
            <input
              type="file"
              multiple
              className="sr-only"
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Your files are processed locally in your browser and are not uploaded by ToolBox.
        </p>
        {files.length > 0 ? (
          <ul className="mt-6 divide-y divide-border rounded-lg border border-border">
            {files.map((f, i) => {
              const s = formatBytes(f.size);
              return (
                <li key={`${f.name}-${i}`} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium">{f.name}</p>
                    <p className="text-sm text-muted-foreground">{f.type || "Unknown type"}</p>
                  </div>
                  <p className="text-sm tabular-nums text-muted-foreground">
                    {s.bytes} B · {s.kb} KB · {s.mb} MB
                  </p>
                </li>
              );
            })}
          </ul>
        ) : null}
        <div className="mt-5">
          <ResetButton onClick={() => setFiles([])} />
        </div>
      </CalculatorCard>
      <ResultCard
        title="Total selected size"
        primary={`${sized.mb} MB`}
        details={[
          { label: "Files", value: String(files.length) },
          { label: "Bytes", value: sized.bytes },
          { label: "KB", value: sized.kb },
          { label: "MB", value: sized.mb },
          { label: "GB", value: sized.gb },
        ]}
        copyText={`${files.length} files, ${sized.bytes} bytes (${sized.mb} MB)`}
      />
    </ToolPage>
  );
}
