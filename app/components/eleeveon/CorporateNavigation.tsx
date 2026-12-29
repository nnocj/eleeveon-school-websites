"use client";
import Link from "next/link";
import {useEffect,useId,useRef,useState,type ReactNode} from "react";
import {CountrySelector,T,usePublicRegion} from "./PublicRegion";
import BrandImage from "./BrandImage";
import type {MessageKey} from "./publicMessages";
type SectionLink={label:string;href:string};
const links:[MessageKey,string][]=[["schools","/schools"],["about","/about"],["support","/support"]];
export default function CorporateNavigation({children,sectionLinks=[]}:{children?:ReactNode;sectionLinks?:SectionLink[]}){
  const {t}=usePublicRegion();
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const panel=useRef<HTMLElement>(null);
  const id=useId();
  useEffect(()=>{
    if(!open)return;
    panel.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false);};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);trigger.current?.focus();}};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);};
  },[open]);
  return <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3">
    <nav aria-label={t("menu")} className="hidden items-center gap-5 text-sm font-medium lg:flex">
      {links.map(([label,href])=><Link key={href} href={href} className="hover:underline"><T id={label}/></Link>)}
    </nav>
    <div ref={root} className="lg:hidden">
      <button ref={trigger} type="button" aria-label={t("menu")} title={t("menu")} aria-expanded={open} aria-controls={id} onClick={()=>setOpen(v=>!v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-white/20 dark:hover:bg-white/10">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      {open&&<nav ref={panel} id={id} aria-label={t("menu")} className="absolute inset-x-3 top-full z-[70] mt-2 space-y-1 rounded-2xl border border-zinc-200 bg-white p-3 shadow-xl dark:border-white/15 dark:bg-zinc-950">
        {links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} className="flex min-h-10 items-center gap-3 rounded-xl p-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-white/10">{label==="schools"&&<BrandImage src="/branding/products/schools.png" alt="" width={28} height={28} className="rounded-md"/>}<T id={label}/></Link>)}
        {sectionLinks.map(({label,href})=><a key={href} href={href} onClick={()=>setOpen(false)} className="block rounded-lg p-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/10">{label}</a>)}
      </nav>}
    </div>
    <CountrySelector/>
    {children||<Link href="https://schools.eleeveon.com/login" aria-label={t("signin")} title={t("signin")} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-zinc-950 px-2.5 text-xs font-semibold text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-blue-500 dark:bg-white dark:text-zinc-950 sm:px-4 sm:text-sm">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/></svg>
      <span className="hidden min-[375px]:inline"><T id="signin"/></span>
    </Link>}
  </div>;
}
