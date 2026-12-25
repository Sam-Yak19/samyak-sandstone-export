import { company } from "@/config/company";
import { cn } from "@/lib/utils";

/** Minimal SJ monogram redrawn from the brand mark, with the company name and tagline. */
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" className="size-11 shrink-0" role="img" aria-label="SJ monogram">
        <rect
          x="0.75"
          y="0.75"
          width="62.5"
          height="62.5"
          rx="2"
          fill="none"
          className={onDark ? "stroke-charcoal-foreground/60" : "stroke-foreground"}
          strokeWidth="1.5"
        />
        <text
          x="19"
          y="44"
          textAnchor="middle"
          fontSize="34"
          fontFamily="Georgia, 'Times New Roman', serif"
          className={onDark ? "fill-charcoal-foreground" : "fill-foreground"}
        >
          S
        </text>
        <line x1="32" y1="12" x2="32" y2="52" className="stroke-primary" strokeWidth="1.5" />
        <text
          x="45"
          y="44"
          textAnchor="middle"
          fontSize="34"
          fontFamily="Georgia, 'Times New Roman', serif"
          className={onDark ? "fill-charcoal-foreground" : "fill-foreground"}
        >
          J
        </text>
      </svg>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-[0.8rem] font-bold uppercase tracking-[0.16em] sm:text-sm">
          {company.name}
        </span>
        <span
          className={cn(
            "block truncate text-[0.68rem] uppercase tracking-[0.18em]",
            onDark ? "text-charcoal-muted" : "text-muted-foreground",
          )}
        >
          {company.tagline}
        </span>
      </span>
    </span>
  );
}
