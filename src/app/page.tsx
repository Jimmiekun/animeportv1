import type { Metadata } from "next";
import { profile } from "@/content/portfolio";
import { characterIds, themes } from "@/content/themes";
import { DocumentTheme } from "@/components/shared/DocumentTheme";
import { GatewayPanel } from "@/components/shared/GatewayPanel";

export const metadata: Metadata = { title: "Choose a perspective" };

/* Gateway: four slivers that widen on hover/focus. Stacked rows on small screens. */
export default function Gateway() {
  return (
    <main id="content" className="flex min-h-svh flex-col bg-[#050505] text-[#ece4e1] lg:h-svh">
      <DocumentTheme color="#050505" scheme="dark" />
      <header className="flex items-baseline justify-between gap-6 px-5 py-4 sm:px-8">
        <p className="font-semibold">{profile.name}</p>
        <h1 className="text-sm text-neutral-400">Pick a perspective</h1>
      </header>
      <ul className="flex flex-1 flex-col lg:flex-row">
        {characterIds.map((id) => (
          <GatewayPanel key={id} theme={themes[id]} />
        ))}
      </ul>
    </main>
  );
}
