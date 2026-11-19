export const THEME_EVENT = "theme-change";

/** Reads the stored preference. The site is light by default; dark is opt-in. */
export function readPreferredTheme(): boolean {
  if (typeof window === "undefined") return true;
  const saved = window.localStorage.getItem("theme");
  if (saved === "dark") return false;
  return true;
}

/** True when the document is currently in light mode. */
export function isLightTheme(): boolean {
  if (typeof document === "undefined") return true;
  const root = document.documentElement;
  return !(root.getAttribute("data-theme") === "dark" || root.classList.contains("dark"));
}

/** Applies the theme to the document and keeps local storage in sync. */
export function applyTheme(light: boolean, persist = true) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("light", light);
  document.documentElement.classList.toggle("dark", !light);
  document.body.classList.toggle("light", light);
  document.body.classList.toggle("dark", !light);
  document.documentElement.setAttribute("data-theme", light ? "light" : "dark");
  if (persist) {
    window.localStorage.setItem("theme", light ? "light" : "dark");
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}
