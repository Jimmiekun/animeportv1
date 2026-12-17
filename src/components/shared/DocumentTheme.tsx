"use client";

import { useEffect } from "react";

/** Keeps overscroll / rubber-band areas the same colour as the active experience. */
export function DocumentTheme({ color, scheme }: { color: string; scheme: "dark" | "light" }) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.backgroundColor = color;
    root.style.colorScheme = scheme;
    return () => {
      root.style.backgroundColor = "";
      root.style.colorScheme = "";
    };
  }, [color, scheme]);
  return null;
}
