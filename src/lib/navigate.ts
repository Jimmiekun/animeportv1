export const VEIL_ID = "experience-veil";
const VEIL_MS = 260;

interface Pusher {
  push: (href: string) => void;
}

/**
 * Fade the screen to the destination's background colour, then navigate.
 * The new page fades in (see app/template.tsx). Skipped when reduced motion is requested.
 */
export function goToExperience(router: Pusher, href: string, color: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const veil = document.getElementById(VEIL_ID);
  if (reduce || !veil) {
    router.push(href);
    return;
  }
  veil.style.backgroundColor = color;
  veil.style.opacity = "1";
  window.setTimeout(() => router.push(href), VEIL_MS);
}

export function clearVeil() {
  const veil = document.getElementById(VEIL_ID);
  if (veil) veil.style.opacity = "0";
}
