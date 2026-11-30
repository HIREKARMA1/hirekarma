import type { ResourceCardVariant } from "@/types/resources-page";
import { cn } from "@/lib/utils/cn";

interface ResourceCardVisualProps {
  tag: string;
  image: string;
  variant: ResourceCardVariant;
  accentColor: string;
}

const variantBackground: Record<ResourceCardVariant, string> = {
  default: "from-blue-950/80 via-blue-800/25 to-transparent",
  alt: "from-emerald-950/80 via-emerald-800/25 to-transparent",
  warm: "from-orange-950/80 via-orange-800/25 to-transparent",
  sky: "from-cyan-950/80 via-cyan-800/25 to-transparent",
  deep: "from-rose-950/80 via-rose-800/25 to-transparent",
  gold: "from-amber-950/80 via-amber-800/25 to-transparent",
};

export function ResourceCardVisual({
  tag,
  image,
  variant,
  accentColor,
}: ResourceCardVisualProps) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/9] overflow-hidden bg-slate-200 dark:bg-slate-800"
      style={{ backgroundImage: `url(${JSON.stringify(image)})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div
        className={cn(
          "absolute inset-0 bg-linear-to-t",
          variantBackground[variant]
        )}
      />
      {tag ? (
        <span
          className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold shadow-sm"
          style={{ color: accentColor }}
        >
          {tag}
        </span>
      ) : null}
    </div>
  );
}
