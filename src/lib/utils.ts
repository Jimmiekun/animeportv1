export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** "[Like this]" marks content the owner still has to supply. */
export function isPlaceholder(text: string): boolean {
  const t = text.trim();
  return t.startsWith("[") && t.endsWith("]");
}

/** Strip the placeholder brackets for display. */
export function stripBrackets(text: string): string {
  return isPlaceholder(text) ? text.trim().slice(1, -1) : text;
}
