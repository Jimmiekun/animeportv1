import { cn, isPlaceholder, stripBrackets } from "@/lib/utils";

/** Renders real text normally and "[bracketed]" text as an obvious dashed placeholder. */
export function Ph({ value, className }: { value: string; className?: string }) {
  return isPlaceholder(value) ? (
    <span className={cn("ph", className)} title="Placeholder: edit in src/content/portfolio.ts">
      {stripBrackets(value)}
    </span>
  ) : (
    <span className={className}>{value}</span>
  );
}
