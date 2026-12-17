/**
 * Theme configuration for every character experience.
 * Colors here are applied as CSS variables by <ThemeScope>, so Tailwind utilities
 * (bg-bg, text-fg, text-accent, bg-strong, border-line ...) follow the active theme.
 */

export type CharacterId = "ayanokoji" | "megumi" | "aizen" | "maki";

export interface Palette {
  bg: string; // page background
  panel: string; // raised surface
  fg: string; // primary text
  muted: string; // secondary text (kept >= 4.5:1 on bg)
  accent: string; // text-safe accent
  strong: string; // fills / blocks
  onStrong: string; // text on top of `strong`
  line: string; // hairlines
}

export interface CharacterTheme {
  id: CharacterId;
  name: string;
  layoutName: string; // short description of the layout idea
  blurb: string; // one-liner shown on the gateway
  status: "ready" | "coming";
  scheme: "dark" | "light";
  palette: Palette;
  fonts: { display: string; body: string };
}

const BODY = '"Instrument Sans Variable", "Segoe UI", system-ui, sans-serif';

export const themes: Record<CharacterId, CharacterTheme> = {
  ayanokoji: {
    id: "ayanokoji",
    name: "Ayanokoji",
    layoutName: "Classified dossier",
    blurb: "Cold, quiet and precise. Crimson on black.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#080304",
      panel: "#14080a",
      fg: "#ece4e1",
      muted: "#ab9c9c",
      accent: "#ec3b4d",
      strong: "#b3122a",
      onStrong: "#ffffff",
      line: "rgba(236, 228, 225, 0.16)",
    },
    fonts: {
      display: '"Big Shoulders Display Variable", "Arial Narrow", Impact, sans-serif',
      body: BODY,
    },
  },
  megumi: {
    id: "megumi",
    name: "Megumi",
    layoutName: "Shadow panels",
    blurb: "Layered panels rising out of midnight blue.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#050813",
      panel: "#0c1226",
      fg: "#dfe6f5",
      muted: "#93a0bf",
      accent: "#7aa2ff",
      strong: "#2446a8",
      onStrong: "#ffffff",
      line: "rgba(223, 230, 245, 0.14)",
    },
    fonts: { display: '"Segoe UI", system-ui, sans-serif', body: BODY },
  },
  aizen: {
    id: "aizen",
    name: "Aizen",
    layoutName: "Quiet editorial",
    blurb: "White space, soft blue and slow type.",
    status: "ready",
    scheme: "light",
    palette: {
      bg: "#f3f6fb",
      panel: "#e4ebf6",
      fg: "#0e1b33",
      muted: "#556583",
      accent: "#1d5bcb",
      strong: "#1d5bcb",
      onStrong: "#ffffff",
      line: "rgba(14, 27, 51, 0.16)",
    },
    fonts: { display: 'Georgia, "Times New Roman", serif', body: BODY },
  },
  maki: {
    id: "maki",
    name: "Maki",
    layoutName: "Raw grid",
    blurb: "Hard angles and heavy type in forest green.",
    status: "ready",
    scheme: "dark",
    palette: {
      bg: "#050b07",
      panel: "#0d1811",
      fg: "#e4efe6",
      muted: "#93aa98",
      accent: "#52c27a",
      strong: "#1d7a44",
      onStrong: "#ffffff",
      line: "rgba(228, 239, 230, 0.16)",
    },
    fonts: { display: 'Impact, "Arial Narrow", sans-serif', body: BODY },
  },
};

export const characterIds = Object.keys(themes) as CharacterId[];

export function getTheme(id: string): CharacterTheme | undefined {
  return (themes as Record<string, CharacterTheme | undefined>)[id];
}
