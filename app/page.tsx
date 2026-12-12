import type { Metadata } from "next";
import { Action, Corporate, ProductGrid, Section } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {
  title: "Eleeveon — Create. Learn. Explore. Build.",
  alternates: {canonical: "https://eleeveon.com/"},
  description: "Explore Eleeveon software, learning platforms, interactive worlds and developer technology.",
};
export default function Home() {
  return <Corporate>
    <section className="border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="text-sm font-semibold tracking-widest text-blue-600 dark:text-blue-400">THE ELEEVEON ECOSYSTEM</p>
        <h1 className="mt-6 max-w-5xl text-5xl font-semibold tracking-[-0.055em] sm:text-7xl lg:text-8xl">Create. Learn.<br/>Explore. Build.</h1>
        <p className="mt-7 max-w-2xl text-xl leading-9 text-zinc-600 dark:text-zinc-300">Technology that expands what people can do, create and become.</p>
        <div className="mt-8 flex flex-wrap gap-4"><Action href="/products">Explore products</Action><Action href="/hub">Discover Hub</Action></div>
        <div className="mt-12 flex gap-2" aria-hidden="true"><span className="h-2 w-20 rounded-full bg-[#d9a72d]"/><span className="h-2 w-20 rounded-full bg-[#3474dd]"/><span className="h-2 w-20 rounded-full bg-[#189c76]"/></div>
      </div>
    </section>
    <Section><h2 className="mb-8 text-4xl font-semibold tracking-tight">Explore Eleeveon</h2><ProductGrid/></Section>
  </Corporate>;
}
