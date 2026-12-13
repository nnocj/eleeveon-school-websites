"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PublicThemeToggle } from "./PublicTheme";

export default function CorporateNavigation({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);

  return (
    <div ref={root} className="flex shrink-0 items-center gap-2 lg:gap-5">
      <nav
        id="eleeveon-corporate-navigation"
        aria-label="Main navigation"
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-50 max-h-[70dvh] flex-col gap-1 overflow-y-auto border-b border-zinc-200 bg-white p-3 text-sm text-zinc-700 shadow-lg dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-200 [&>a]:rounded-xl [&>a]:px-3 [&>a]:py-3 [&>a:hover]:bg-zinc-100 dark:[&>a:hover]:bg-white/10 lg:static lg:flex lg:max-h-none lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-5 lg:gap-y-2 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none dark:lg:bg-transparent lg:[&>a]:p-0 lg:[&>a:hover]:bg-transparent dark:lg:[&>a:hover]:bg-transparent`}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
      >
        {children}
      </nav>
      <PublicThemeToggle />
      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="eleeveon-corporate-navigation"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 dark:border-white/20 dark:bg-zinc-900 dark:text-white lg:hidden"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
    </div>
  );
}
