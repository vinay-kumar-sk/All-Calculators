import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="outline" onClick={onClick}>
      <RotateCcw />
      Reset
    </Button>
  );
}
