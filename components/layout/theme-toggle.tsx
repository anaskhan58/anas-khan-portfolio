"use client";

import { Moon, Sun } from "lucide-react";

export const THEME_STORAGE_KEY = "theme";

/**
 * Inline script run before first paint so the stored theme applies without a
 * flash. Dark is the default (the server renders class="dark").
 */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}`;

/**
 * Toggles the theme by flipping the class on <html>. The current theme is
 * read from the DOM, so no React state is needed and the icon is chosen in CSS.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? "dark" : "light");
    } catch {
      /* storage unavailable (private mode): theme still changes for this page */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle colour theme"
      data-testid="theme-toggle"
      className="text-muted hover:bg-surface-2 hover:text-fg inline-flex size-10 items-center justify-center rounded-lg transition-colors"
    >
      <Sun className="hidden size-[18px] dark:block" aria-hidden="true" />
      <Moon className="block size-[18px] dark:hidden" aria-hidden="true" />
    </button>
  );
}
