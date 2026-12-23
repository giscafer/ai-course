"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import { THEME_EVENT, THEME_KEY, type Theme } from "@/lib/theme";

let memoryTheme: Theme | null = null;

function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    if (value === "light" || value === "dark") return value;
  } catch {
    // Fall through to the in-memory value when storage is unavailable.
  }
  return memoryTheme;
}

function setStoredTheme(theme: Theme) {
  memoryTheme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // The in-memory value still lets the page switch for this visit.
  }
}

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getSnapshot(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_EVENT, onStoreChange);
  media.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_EVENT, onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === "dark";
  const nextTheme: Theme = isDark ? "light" : "dark";
  const nextLabel = isDark ? "浅色" : "深色";
  const Icon = isDark ? Sun : Moon;

  function toggleTheme() {
    setStoredTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-paper px-3 text-sm font-medium text-ink transition-colors hover:border-accent"
      aria-label={`切换到${nextLabel}主题`}
      title={`切换到${nextLabel}主题`}
    >
      <Icon size={18} aria-hidden="true" />
      <span className="hidden lg:inline">{nextLabel}</span>
    </button>
  );
}
