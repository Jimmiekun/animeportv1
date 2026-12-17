"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

interface Props {
  as?: ElementType;
  className?: string;
  delay?: number; // ms
  children: ReactNode;
}

/** Subtle fade-in when scrolled into view. Use sparingly. */
export function Reveal({ as: Tag = "div", className, delay = 0, children }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref} data-in={inView} className={cn("reveal", className)} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
