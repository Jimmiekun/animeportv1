import type { Metadata, Viewport } from "next";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { siteMeta } from "@/content/portfolio";
import { ExperienceVeil } from "@/components/shared/ExperienceVeil";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";

export const metadata: Metadata = {
  title: { default: siteMeta.title, template: "%s | Jason" },
  description: siteMeta.description,
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const NOSCRIPT_CSS =
  ".reveal{opacity:1!important}.mask-line>span{transform:none!important}.portrait-img{opacity:1!important;transform:none!important}.redact::after{transform:scaleX(0)!important}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <noscript>
          <style>{NOSCRIPT_CSS}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#content"
          className="sr-only-focusable fixed left-3 top-3 z-[110] bg-white px-4 py-2 text-sm font-semibold text-black"
        >
          Skip to content
        </a>
        <ExperienceVeil />
        {children}
        <ThemeSwitcher />
      </body>
    </html>
  );
}
