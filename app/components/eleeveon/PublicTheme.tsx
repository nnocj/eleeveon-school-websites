"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Mode = "light" | "dark";
const KEY = "eleeveon-public-theme";
const ThemeContext = createContext<{mode: Mode | null; toggle: () => void} | null>(null);

export function PublicThemeBoundary({children, className, as = "div"}:
  {children: ReactNode; className?: string; as?: "div" | "main"}) {
  const [mode, setMode] = useState<Mode | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const load = () => {
      let stored: string | null = null;
      try { stored = localStorage.getItem(KEY); } catch {}
      setMode(stored === "light" || stored === "dark" ? stored : media.matches ? "dark" : "light");
    };
    load();
    const onStorage = (event: StorageEvent) => { if (event.key === KEY || event.key === null) load(); };
    window.addEventListener("storage", onStorage);
    media.addEventListener("change", load);
    return () => { window.removeEventListener("storage", onStorage); media.removeEventListener("change", load); };
  }, []);
  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, next); } catch {}
    setMode(next);
  };
  const Tag = as;
  return <ThemeContext.Provider value={{mode, toggle}}>
    <Tag className={className} data-eleeveon-public-theme={mode ?? undefined}
      style={mode ? {colorScheme: mode} : undefined}>{children}</Tag>
  </ThemeContext.Provider>;
}

export function PublicThemeToggle() {
  const theme = useContext(ThemeContext);
  if (!theme) return null;
  const label = theme.mode === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return <button type="button" disabled={!theme.mode} onClick={theme.toggle} aria-label={label} title={label}
    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 dark:border-white/20 dark:bg-zinc-900 dark:text-white">
    {theme.mode === "dark"
      ? <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>
      : <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.3 15.5A9 9 0 0 1 8.5 3.7 9 9 0 1 0 20.3 15.5Z"/></svg>}
  </button>;
}
