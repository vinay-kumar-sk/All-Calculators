import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  active,
  onToggle,
  name,
}: {
  active: boolean;
  onToggle: () => void;
  name: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
      className={cn(
        "inline-flex size-11 min-h-11 min-w-11 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground",
        active && "text-primary",
      )}
    >
      <Heart className={cn("size-5", active && "fill-primary")} />
    </button>
  );
}
