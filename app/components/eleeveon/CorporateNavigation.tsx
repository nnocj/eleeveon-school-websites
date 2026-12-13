"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import BrandImage from "./BrandImage";
import { PublicThemeSelector } from "./PublicTheme";
import { products } from "@/lib/eleeveon/products";

const productOrder = ["schools", "learn", "hub", "worlds", "studio", "engine", "worlds/zevotu", "worlds/earth", "rewire"];
const shortcuts = [
  ["All products", "/products", "grid"],
  ["Downloads", "/downloads", "download"],
  ["Developers", "/developers", "code"],
  ["About", "/about", "info"],
  ["School Websites", "/schools/websites", "globe"],
  ["Support", "/support", "help"],
] as const;

function ShortcutIcon({ name }: { name: string }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {name === "grid" ? <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/> :
     name === "download" ? <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/> :
     name === "code" ? <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/> :
     name === "globe" ? <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></> :
     name === "info" ? <><circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/></> :
     <><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8c-.7.4-1 1-1 2.2m0 3v.1"/></>}
  </svg>;
}

type SectionLink = { label: string; href: string };
export default function CorporateNavigation({ children, sectionLinks = [] }: { children?: ReactNode; sectionLinks?: SectionLink[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const close = () => setOpen(false);
  const tileClass = "flex min-w-0 flex-col items-center justify-start gap-2 rounded-xl p-2 text-center text-xs font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-blue-500 dark:hover:bg-white/10";
  return (
    <div className="flex shrink-0 items-center gap-2">
      <div ref={root} className="lg:relative">
        <button ref={trigger} type="button" onClick={() => setOpen(v => !v)}
          aria-label={open ? "Close Eleeveon product launcher" : "Open Eleeveon product launcher"}
          title="Eleeveon products" aria-expanded={open} aria-controls={panelId}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-white/20 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            {[5,12,19].flatMap(y => [5,12,19].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8"/>))}
          </svg>
        </button>
        {open && <nav ref={panel} id={panelId} aria-label="Eleeveon product launcher"
          className="absolute inset-x-3 top-full z-[70] mt-2 max-h-[min(76dvh,640px)] overflow-y-auto overscroll-contain rounded-2xl border border-zinc-200 bg-white p-3 text-zinc-800 shadow-xl dark:border-white/15 dark:bg-zinc-950 dark:text-zinc-100 lg:inset-x-auto lg:right-0 lg:w-[360px]">
          <p className="px-2 pb-2 text-sm font-semibold">Eleeveon products</p>
          <div className="grid grid-cols-3 gap-1">
            {productOrder.map(slug => {
              const product = products.find(p => p.slug === slug);
              if (!product) return null;
              const icon = slug.split("/").pop();
              const label = slug === "rewire" ? "Rewire" : product.name.replace(/^Eleeveon /, "");
              return <Link key={slug} href={slug === "schools" ? "https://schools.eleeveon.com/" : `/${slug}`} onClick={close} className={tileClass} title={product.name}>
                <BrandImage src={`/branding/products/${icon}.png`} alt="" width={44} height={44} className="h-11 w-11 rounded-lg object-contain"/>
                <span>{label}</span>
              </Link>;
            })}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 border-t border-zinc-200 pt-3 dark:border-white/10">
            {shortcuts.map(([label, href, icon]) => <Link href={href} key={href} onClick={close} className={tileClass}><ShortcutIcon name={icon}/><span>{label}</span></Link>)}
          </div>
          {sectionLinks.length > 0 && <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-white/10">
            <p className="px-2 pb-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">On this page</p>
            <div className="grid grid-cols-2 gap-1">
              {sectionLinks.map(({label,href}) => <a key={href} href={href} onClick={close} className="rounded-lg p-2 text-xs hover:bg-zinc-100 focus-visible:outline-2 dark:hover:bg-white/10">{label}</a>)}
            </div>
          </div>}
          <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-white/10"><PublicThemeSelector /></div>
        </nav>}
      </div>
      {children}
    </div>
  );
}
