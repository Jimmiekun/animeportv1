import type { CSSProperties, ReactNode } from "react";
import type { CharacterTheme } from "@/content/themes";
import { cn } from "@/lib/utils";
import { DocumentTheme } from "./DocumentTheme";

export function themeVars(theme: CharacterTheme): CSSProperties {
  const p = theme.palette;
  return {
    "--bg": p.bg,
    "--panel": p.panel,
    "--fg": p.fg,
    "--muted": p.muted,
    "--accent": p.accent,
    "--strong": p.strong,
    "--on-strong": p.onStrong,
    "--line": p.line,
    "--font-display-stack": theme.fonts.display,
    "--font-body-stack": theme.fonts.body,
    colorScheme: theme.scheme,
  } as CSSProperties;
}

interface Props {
  theme: CharacterTheme;
  className?: string;
  children: ReactNode;
  /** Set the <html> background too (page-level scopes only, not gateway slivers). */
  page?: boolean;
}

/** Applies a character's palette + fonts to everything inside it. */
export function ThemeScope({ theme, className, children, page = false }: Props) {
  return (
    <div data-theme={theme.id} style={themeVars(theme)} className={cn("bg-bg text-fg font-sans", className)}>
      {page ? <DocumentTheme color={theme.palette.bg} scheme={theme.scheme} /> : null}
      {children}
    </div>
  );
}
