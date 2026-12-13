import Link from "next/link";
import BrandImage from "./BrandImage";
import type { ReactNode } from "react";
import AccountNav from "./AccountNav";
import { PublicThemeBoundary } from "./PublicTheme";
import CorporateNavigation from "./CorporateNavigation";
import { products } from "@/lib/eleeveon/products";

const nav = [["Products","/products"],["Hub","/hub"],["Downloads","/downloads"],["Developers","/developers"],["About","/about"],["Account","/account"]];
export function Corporate({children}: {children: ReactNode}) {
  return <PublicThemeBoundary className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100">
    <header className="relative z-50 border-b border-zinc-200 dark:border-white/10">
      <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-8 lg:flex-wrap lg:gap-5 lg:py-5">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 text-base font-semibold sm:gap-3 sm:text-lg">
          <BrandImage src="/branding/eleeveon-parent-logo.png" alt="" width={40} height={40} className="h-8 w-8 shrink-0 rounded-lg bg-white dark:bg-black sm:h-10 sm:w-10"/>
          Eleeveon
        </Link>
        <CorporateNavigation>
          {nav.filter(([,href])=>href!=="/account").map(([name,href])=><Link key={href} href={href} className="hover:underline">{name}</Link>)}<AccountNav/>
        </CorporateNavigation>
      </div>
    </header>
    <main>{children}</main>
    <footer className="border-t border-zinc-200 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap gap-5 text-sm">{[...nav,["Schools","/schools"],["School Websites","/schools/websites"],["Support","/support"]].map(([name,href])=><Link key={href} href={href} className="hover:underline">{name}</Link>)}</div>
        <p className="mt-6 text-sm text-zinc-500">© {new Date().getFullYear()} Eleeveon. Create. Learn. Explore. Build.</p>
      </div>
    </footer>
  </PublicThemeBoundary>;
}
export function Section({children}: {children: ReactNode}) {
  return <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">{children}</section>;
}
export function ProductGrid() {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {products.filter(p=>!p.slug.includes("/")).map(p=><Link key={p.slug} href={`/${p.slug}`} className="group rounded-3xl border border-zinc-200 p-7 transition hover:border-blue-500 dark:border-white/15">
      <BrandImage src={`/branding/products/${p.slug}.png`} alt="" width={64} height={64} className="mb-5 rounded-xl"/>
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{p.category} · {p.status}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">{p.name}</h2>
      <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{p.description}</p>
      <p className="mt-6 text-sm font-semibold text-blue-600 dark:text-blue-400">Explore product →</p>
    </Link>)}
  </div>;
}
export function Action({href,children}: {href:string; children:ReactNode}) {
  const className = "inline-flex items-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-950";
  return href.startsWith("https://") ? <a href={href} className={className}>{children}</a> : <Link href={href} className={className}>{children}</Link>;
}
export function ProductPage({slug}: {slug:string}) {
  const p = products.find(item=>item.slug===slug);
  if (!p) return null;
  return <Corporate><Section>
    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{p.category} / {p.status}</p>
    <BrandImage src={`/branding/products/${slug.split("/").pop()}.png`} alt="" width={96} height={96} className="mt-5 rounded-2xl"/><h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">{p.name}</h1>
    <p className="mt-6 max-w-3xl text-xl leading-9 text-zinc-600 dark:text-zinc-300">{p.description}</p>
    <div className="mt-8 rounded-2xl border border-zinc-200 p-5 dark:border-white/15"><p className="font-medium">{p.detail}</p></div>
    <div className="mt-8 flex flex-wrap items-center gap-4">
    {slug==="schools" ? <><Action href="https://schools.eleeveon.com">Open Eleeveon Schools</Action><Link href="/schools/websites" className="underline">School Websites</Link></> :
     slug==="worlds" ? <><Action href="/worlds/zevotu">Explore Zevotu</Action><Link href="/worlds/earth" className="underline">Earth</Link></> :
     <Action href="/downloads">View download availability</Action>}
    {slug==="engine" && <Link href="/developers" className="underline">Developer resources</Link>}
    </div>
  </Section></Corporate>;
}
