import Link from "next/link";
import type { CharacterTheme } from "@/content/themes";
import { MaskedHeading } from "@/components/shared/MaskedHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ThemeScope } from "@/components/shared/ThemeScope";

/** Hint of each experience's future composition, using only CSS. */
const SHAPES: Record<string, string> = {
  megumi:
    "linear-gradient(115deg, transparent 0 38%, color-mix(in srgb, var(--strong) 35%, transparent) 38% 60%, transparent 60%), linear-gradient(115deg, transparent 0 56%, color-mix(in srgb, var(--accent) 14%, transparent) 56% 80%, transparent 80%)",
  aizen:
    "radial-gradient(circle at 78% 24%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 52%), linear-gradient(var(--bg), var(--panel))",
  maki: "repeating-linear-gradient(135deg, transparent 0 26px, color-mix(in srgb, var(--accent) 14%, transparent) 26px 28px), linear-gradient(200deg, color-mix(in srgb, var(--strong) 40%, transparent), transparent 60%)",
};

/** Placeholder route for experiences that arrive in a later phase. */
export function ComingSoonLayout({ theme }: { theme: CharacterTheme }) {
  return (
    <ThemeScope theme={theme} page className="relative isolate min-h-svh">
      <div className="absolute inset-0 -z-10" style={{ background: SHAPES[theme.id] }} aria-hidden="true" />
      <main id="content" className="mx-auto flex min-h-svh max-w-[1200px] flex-col justify-center gap-6 px-5 py-28 sm:px-10">
        <p className="text-sm text-muted">{theme.layoutName}</p>
        <MaskedHeading
          as="h1"
          lines={[theme.name]}
          immediate
          className="font-display text-[clamp(4.5rem,20vw,15rem)] font-black uppercase leading-[0.9]"
        />
        <Reveal delay={300} className="max-w-[46ch] text-lg leading-relaxed text-muted">
          {theme.blurb} This experience is still being built. Its layout, portrait and project track arrive in the next update.
        </Reveal>
        <Reveal delay={450} className="flex flex-wrap gap-3">
          <Link href="/ayanokoji" className="bg-strong px-6 py-3 font-semibold text-on-strong transition-opacity hover:opacity-90">
            See the finished experience
          </Link>
          <Link href="/" className="border border-line px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent">
            All perspectives
          </Link>
        </Reveal>
      </main>
    </ThemeScope>
  );
}
