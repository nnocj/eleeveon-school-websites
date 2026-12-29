"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import {usePublicRegion} from "./PublicRegion";

type Mode = "light" | "dark";
type Preference = Mode | "system";
const CHANGE_EVENT = "eleeveon-public-theme-change";
const KEY = "eleeveon-public-theme";
const ThemeContext = createContext<{mode: Mode | null; preference: Preference; setPreference: (value: Preference) => void; toggle: () => void} | null>(null);

export function PublicThemeBoundary({children, className, as = "div"}:
  {children: ReactNode; className?: string; as?: "div" | "main"}) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [preference, setPreferenceState] = useState<Preference>("system");
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const load = () => {
      let stored: string | null = null;
      try { stored = localStorage.getItem(KEY); } catch {}
      const next = stored === "light" || stored === "dark" ? stored : "system";
      setPreferenceState(next);
      setMode(next === "system" ? (media.matches ? "dark" : "light") : next);
    };
    load();
    const onStorage = (event: StorageEvent) => { if (event.key === KEY || event.key === null) load(); };
    window.addEventListener("storage", onStorage);
    media.addEventListener("change", load);
    window.addEventListener(CHANGE_EVENT, load);
    return () => { window.removeEventListener("storage", onStorage); media.removeEventListener("change", load); window.removeEventListener(CHANGE_EVENT, load); };
  }, []);
  const setPreference = (next: Preference) => {
    // Synchronize explicit selection with other public theme boundaries, while
    // keeping the selected mode usable if browser storage is blocked.
    let stored = false;
    try { localStorage.setItem(KEY, next); stored = true; } catch {}
    if (stored) window.dispatchEvent(new Event(CHANGE_EVENT));
    setPreferenceState(next);
    setMode(next === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : next);
  };
  const toggle = () => setPreference(mode === "dark" ? "light" : "dark");
  const Tag = as;
  return <ThemeContext.Provider value={{mode, preference, setPreference, toggle}}>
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

export function PublicThemeSelector() {
  const theme = useContext(ThemeContext);
  if (!theme) return null;
  return <div className="px-1">
    <p className="pb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">Appearance</p>
    <div className="grid grid-cols-3 gap-1" role="group" aria-label="Appearance">
      {(["light", "dark", "system"] as const).map(value => <button key={value} type="button"
        aria-pressed={theme.preference === value} disabled={!theme.mode}
        onClick={() => theme.setPreference(value)}
        className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border p-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-blue-500 ${theme.preference === value ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300" : "border-zinc-200 hover:bg-zinc-100 dark:border-white/15 dark:hover:bg-white/10"}`}>
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {value === "light" ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></> : value === "dark" ? <path d="M20.3 15.5A9 9 0 0 1 8.5 3.7 9 9 0 1 0 20.3 15.5Z"/> : <path d="M3 4h18v13H3zM12 17v4M8 21h8"/>}
        </svg>
        {value[0].toUpperCase() + value.slice(1)}
      </button>)}
    </div>
  </div>;
}

export function PublicBrandThemeToggle({children}:{children:ReactNode}) {
  const theme = useContext(ThemeContext);
  const {t}=usePublicRegion();
  const label=t(theme?.mode==="dark"?"light":"dark");
  return <button type="button" aria-label={label} title={label} disabled={!theme?.mode}
    onClick={theme?.toggle} className="inline-flex shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">{children}</button>;
}
