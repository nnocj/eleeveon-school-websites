import Link from "next/link";
import {redirect} from "next/navigation";
import BrandImage from "./BrandImage";
import type {ReactNode} from "react";
import {PublicThemeBoundary,PublicBrandThemeToggle} from "./PublicTheme";
import CorporateNavigation from "./CorporateNavigation";
import {PublicRegion,T,WorkspaceLanguageNotice} from "./PublicRegion";
import type {MessageKey} from "./publicMessages";

const nav:[MessageKey,string][]=[["schools","/schools"],["about","/about"],["support","/support"]];
export function Corporate({children}:{children:ReactNode}){
  return <PublicRegion><PublicThemeBoundary className="flex min-h-screen flex-col bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
    <header className="relative z-50 border-b border-zinc-200 dark:border-white/10">
      <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-1 px-3 py-2 sm:gap-3 sm:px-8 lg:py-5">
        <div className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-3">
          <PublicBrandThemeToggle>
            <BrandImage src="/branding/eleeveon-parent-logo.png" alt="" width={40} height={40} className="h-8 w-8 shrink-0 rounded-lg bg-white dark:bg-black sm:h-10 sm:w-10"/>
          </PublicBrandThemeToggle>
          <Link href="/" className="text-base font-semibold sm:text-lg">Eleeveon</Link>
        </div>
        <CorporateNavigation/>
      </div>
    </header>
    <main className="flex-1">{children}</main>
    <footer className="border-t border-zinc-200 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">{nav.map(([name,href])=><Link key={href} href={href} className="hover:underline"><T id={name}/></Link>)}</div>
        <p className="mt-6 text-xs text-zinc-500">© {new Date().getFullYear()} Eleeveon. <T id="copyright"/></p>
      </div>
    </footer>
  </PublicThemeBoundary></PublicRegion>;
}
export function Section({children}:{children:ReactNode}){
  return <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">{children}</section>;
}
export function Action({href,children}:{href:string;children:ReactNode}){
  const className="inline-flex items-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-white dark:text-zinc-950";
  return /^(https:\/\/|mailto:)/.test(href)?<a href={href} className={className}>{children}</a>:<Link href={href} className={className}>{children}</Link>;
}
export function ProductGrid(){
  const features:[MessageKey,MessageKey][]=[["academics","academicsDetail"],["finance","financeDetail"],["documents","documentsDetail"]];
  return <div className="grid gap-4 md:grid-cols-3">
    {features.map(([title,description])=><article key={title} className="rounded-2xl border border-zinc-200 p-6 dark:border-white/15">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{title==="academics"?<><path d="m3 8 9-5 9 5-9 5-9-5ZM6 10v6c4 3 8 3 12 0v-6M21 8v7"/></>:title==="finance"?<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3m4 0h3"/></>:<><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>}</svg>
      </div>
      <h2 className="text-lg font-semibold tracking-tight"><T id={title}/></h2>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300"><T id={description}/></p>
    </article>)}
  </div>;
}
export function SchoolHero(){
  return <section className="border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-24 md:grid-cols-[1.35fr_0.65fr]">
      <div className="min-w-0">
        <h1 className="break-words text-4xl font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl"><bdi>Eleeveon Schools</bdi></h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:text-xl"><T id="productDescription"/></p>
        <div className="mt-7 flex flex-wrap items-center gap-4"><Action href="https://schools.eleeveon.com/"><T id="open"/></Action><Link className="text-sm font-medium hover:underline" href="/about"><T id="about"/></Link></div>
        <WorkspaceLanguageNotice/>
      </div>
      <div className="flex min-h-32 items-center justify-center rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950 md:min-h-60">
        <BrandImage src="/branding/products/schools.png" alt="" width={192} height={192} className="h-24 w-24 rounded-2xl object-contain md:h-44 md:w-44" priority/>
      </div>
    </div>
  </section>;
}
export function ProductPage({slug}:{slug:string}){
  if(slug!=="schools")redirect("/schools");
  return <Corporate><SchoolHero/><Section><ProductGrid/><p className="mt-7 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300"><T id="detail"/></p></Section></Corporate>;
}
