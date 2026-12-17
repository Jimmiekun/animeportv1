"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import type { CharacterTheme } from "@/content/themes";
import { goToExperience } from "@/lib/navigate";
import { cn } from "@/lib/utils";
import { ThemeScope } from "./ThemeScope";

const GATEWAY_IMAGES: Record<string, { src: string; position: string; blend?: boolean }> = {
  ayanokoji: { src: "/images/ayanokoji/gaze-portrait-900.webp", position: "50% 22%" },
  megumi: { src: "/images/megumi/shadow-portrait-900.webp", position: "56% 34%" },
  aizen: { src: "/images/aizen/portrait-900.webp", position: "50% 18%", blend: true },
  maki: { src: "/images/maki/portrait-900.webp", position: "46% 22%" },
};

const BACKDROPS: Record<string, string> = {
  megumi:
    "linear-gradient(115deg, transparent 0 40%, color-mix(in srgb, var(--strong) 38%, transparent) 40% 62%, transparent 62%), linear-gradient(115deg, transparent 0 58%, color-mix(in srgb, var(--accent) 14%, transparent) 58% 80%, transparent 80%)",
  aizen: "radial-gradient(circle at 80% 18%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 56%), linear-gradient(var(--bg), var(--panel))",
  maki: "repeating-linear-gradient(135deg, transparent 0 22px, color-mix(in srgb, var(--accent) 16%, transparent) 22px 24px), linear-gradient(200deg, color-mix(in srgb, var(--strong) 42%, transparent), transparent 60%)",
};

export function GatewayPanel({ theme }: { theme: CharacterTheme }) {
  const router = useRouter();
  const href = `/${theme.id}`;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    goToExperience(router, href, theme.palette.bg);
  };

  return (
    <li className="group relative flex-1 transition-[flex-grow] duration-700 ease-cine lg:focus-within:grow-[2.3] lg:hover:grow-[2.3]">
      <ThemeScope theme={theme} className="h-full">
        <Link
          href={href}
          onClick={onClick}
          className="relative flex h-full min-h-[23svh] flex-col justify-end overflow-hidden p-5 outline-offset-[-4px] sm:p-8 lg:min-h-0"
        >
          {GATEWAY_IMAGES[theme.id] ? (
            <>
              <Image
                src={GATEWAY_IMAGES[theme.id].src}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={cn(
                  "object-cover opacity-70 transition-opacity duration-700 group-hover:opacity-100",
                  GATEWAY_IMAGES[theme.id].blend && "mix-blend-multiply",
                )}
                style={{ objectPosition: GATEWAY_IMAGES[theme.id].position }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/30 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0" style={{ background: BACKDROPS[theme.id] }} aria-hidden="true" />
          )}
          <div className="relative z-10">
            <p className="text-sm text-muted">{theme.layoutName}</p>
            <span className="block font-display text-5xl font-black uppercase leading-none lg:text-6xl">{theme.name}</span>
            <p className="mt-2 max-w-[28ch] text-muted">{theme.blurb}</p>
            <p className="mt-3 text-sm font-semibold text-accent">{theme.status === "ready" ? "Open" : "Coming soon"}</p>
          </div>
        </Link>
      </ThemeScope>
    </li>
  );
}
