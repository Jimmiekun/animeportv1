"use client";

import { useEffect, useRef, type FocusEvent, type ReactNode } from "react";
import { useMediaQuery, useReducedMotion } from "@/hooks/useMediaQuery";
import { loadGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  id?: string;
  header: ReactNode;
  children: ReactNode; // cards; each card root must carry data-card
  label: string;
  className?: string;
}

/**
 * Horizontal exploration.
 *  - Wide screens (>=1024x700, motion allowed): the section pins and vertical scroll drives the track (GSAP ScrollTrigger).
 *  - Everything else (phones, tablets, reduced motion): a native scroll-snap row. Swipe, trackpad or arrow keys.
 * The DOM is identical in both modes, so switching never remounts the cards.
 */
export function HorizontalTrack({ id, header, children, label, className }: Props) {
  const wide = useMediaQuery("(min-width: 1024px) and (min-height: 700px)");
  const reduced = useReducedMotion();
  const pinned = wide && !reduced;

  const outer = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const trigger = useRef<{ start: number; end: number } | null>(null);

  useEffect(() => {
    const outerEl = outer.current;
    const viewportEl = viewport.current;
    const trackEl = track.current;
    if (!pinned || !outerEl || !viewportEl || !trackEl) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const distance = () => Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
      const ctx = gsap.context(() => {
        gsap.to(trackEl, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: outerEl,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              trigger.current = { start: self.start, end: self.end };
            },
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      }, outerEl);
      revert = () => {
        ctx.revert();
        trigger.current = null;
        if (bar.current) bar.current.style.transform = "scaleX(0)";
      };
      // fonts and images change widths after first paint
      void document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [pinned]);

  // Keyboard: tabbing to an off-screen card must scroll the page so the track moves with it.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const viewportEl = viewport.current;
    const trackEl = track.current;
    if (!pinned || !viewportEl || !trackEl || !trigger.current) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!card) return;
    const distance = Math.max(1, trackEl.scrollWidth - viewportEl.clientWidth);
    const firstLeft = (trackEl.firstElementChild as HTMLElement | null)?.offsetLeft ?? 0;
    const progress = Math.min(1, Math.max(0, (card.offsetLeft - firstLeft) / distance));
    const { start, end } = trigger.current;
    window.scrollTo({ top: start + progress * (end - start), behavior: "instant" as ScrollBehavior });
    requestAnimationFrame(() => {
      viewportEl.scrollLeft = 0; // the browser may have tried to scroll the clipped box itself
    });
  };

  return (
    <section ref={outer} id={id} aria-label={label} className={cn("relative", className)}>
      <div ref={pin} className={cn("flex flex-col", pinned && "h-svh justify-center overflow-hidden")}>
        {header}
        <div
          ref={viewport}
          onFocusCapture={onFocus}
          {...(pinned ? {} : { tabIndex: 0, role: "region", "aria-label": `${label}, scrollable` })}
          className={cn(
            "thin-scroll",
            pinned ? "overflow-hidden" : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-5",
          )}
        >
          <div
            ref={track}
            className={cn(
              "flex w-max gap-5 px-5 sm:px-10 lg:gap-8 lg:px-[6vw]",
              pinned ? "will-change-transform" : "[&>*]:snap-start",
            )}
          >
            {children}
          </div>
        </div>
        <div className={cn("mx-5 mt-8 h-px bg-line sm:mx-10 lg:mx-[6vw]", pinned ? "block" : "hidden")} aria-hidden="true">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      </div>
    </section>
  );
}
