"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface Props {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number; // ms before the first line
  stagger?: number; // ms between lines
  /** Start immediately instead of waiting for scroll (use for the hero). */
  immediate?: boolean;
}

/** Heading whose lines rise out of a clipping mask. */
export function MaskedHeading({ lines, as: Tag = "h2", className, delay = 0, stagger = 110, immediate = false }: Props) {
  const { ref, inView } = useInView<HTMLHeadingElement>(immediate ? "0px" : undefined);
  return (
    <Tag ref={ref} data-in={inView} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span style={{ "--d": `${delay + i * stagger}ms` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Heading whose letters are filled with an image (text masking). */
export function ImageText({
  text,
  src,
  as: Tag = "h2",
  className,
  position = "30% 42%",
  tint = "linear-gradient(180deg, rgba(120,10,25,.38), rgba(8,3,4,.18))",
}: {
  text: string;
  src: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  position?: string;
  tint?: string;
}) {
  return (
    <Tag
      className={cn("image-text inline-block", className)}
      style={{ backgroundImage: `${tint}, url(${src})`, "--bg-pos": position } as CSSProperties}
    >
      {text}
    </Tag>
  );
}
