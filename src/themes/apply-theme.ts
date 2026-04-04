import {
  BASE_COLORS,
  PRIMARY_COLORS,
  type ThemeConfig,
} from "./theme-data";

/**
 * Apply a theme by setting CSS custom properties on `<html>`.
 * Works without React — safe to call from any JS context.
 */
export function applyTheme(config: ThemeConfig): void {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const mode = config.mode;

  // Resolve data
  const base = BASE_COLORS.find((b) => b.name === config.baseColor);
  const primary = PRIMARY_COLORS.find((p) => p.name === config.primaryColor);
  if (!base) return;

  // Merge: base vars (mode-specific) + primary overlay (always light so
  // the accent color stays consistent across light and dark modes)
  const vars: Record<string, string> = {
    ...base.cssVars[mode],
    ...(primary ? primary.cssVars.light : {}),
  };

  // Set radius
  vars["radius"] = `${config.radius}rem`;

  // Apply all CSS custom properties
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(`--${key}`, value);
  }

  // Toggle dark class
  root.classList.toggle("dark", mode === "dark");
}
