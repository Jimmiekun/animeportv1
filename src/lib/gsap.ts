/**
 * GSAP is loaded lazily and only by components that need it
 * (pinned project track, hero portrait scroll fade). It is never in the initial bundle.
 */
type GsapModule = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let cached: Promise<GsapModule> | null = null;

export function loadGsap(): Promise<GsapModule> {
  if (!cached) {
    cached = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger);
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
    });
  }
  return cached;
}
