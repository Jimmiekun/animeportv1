"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { loadGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
  /** Fade the portrait out as its parent section scrolls away (GSAP ScrollTrigger). */
  scrollFade?: boolean;
  children?: React.ReactNode; // overlays (gradients etc.)
}

/**
 * Positioned portrait with a fade-in on load and an optional scroll-linked fade-out.
 * The outer element belongs to GSAP; the <Image> fade-in is plain CSS, so they never fight.
 */
export function PortraitStage({ src, alt, sizes, className, objectPosition = "50% 30%", priority, scrollFade, children }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();

  // Cached images can finish loading before hydration, so check `complete` as well as onLoad.
  useEffect(() => {
    const img = wrap.current?.querySelector("img");
    if (img?.complete) setReady(true);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!scrollFade || reduced || !el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.to(el, {
          opacity: 0.12,
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      }, el);
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [scrollFade, reduced]);

  return (
    <div ref={wrap} data-ready={ready} className={cn("overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setReady(true)}
        className="portrait-img object-cover"
        style={{ objectPosition }}
      />
      {children}
    </div>
  );
}
