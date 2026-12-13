import type { Metadata } from "next";
import Link from "next/link";
import BrandImage from "@/app/components/eleeveon/BrandImage";
import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";

export const metadata: Metadata = {
  title: "About Eleeveon",
  description: "Discover Eleeveon's purpose, vision, principles and technology portfolio.",
  alternates: { canonical: "https://eleeveon.com/about" },
};

const principles = [
  ["Purposeful innovation", "Start with meaningful problems and build technology that makes a useful difference."],
  ["Human development", "Support learning, creativity and the ability to develop new skills."],
  ["Engineering excellence", "Value reliability, maintainability, security and careful engineering."],
  ["Accessible experiences", "Design for different devices, connectivity conditions and levels of experience."],
  ["Creative exploration", "Make room for imagination, experimentation and original ideas."],
  ["Long-term thinking", "Build reusable foundations that can grow with people, organizations and new products."],
] as const;

const areas = [
  ["Learning and organizations", "Eleeveon Schools, Learn and Rewire aim to support school operations, learning and practical understanding.", "/schools"],
  ["Interactive worlds", "Eleeveon Worlds is a family of interactive experiences, beginning with Zevotu in development.", "/worlds"],
  ["Creation and engineering", "Eleeveon Studio and Engine are being developed as tools and reusable foundations for interactive applications.", "/engine"],
  ["Connected software", "Eleeveon Hub is being prepared to make discovery, installation and management of compatible native products easier.", "/hub"],
] as const;

export default function About() {
  return <Corporate>
    <section className="border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">About Eleeveon</p>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Expanding what is possible through technology.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">Eleeveon develops software, learning platforms, interactive worlds and creation technologies for people and organizations. Our ambition is to create globally relevant products that expand what people can do, create and become.</p>
          <div className="mt-8"><Action href="/products">Explore our products</Action></div>
        </div>
        <div className="flex min-h-64 items-center justify-center rounded-[2rem] border border-zinc-200 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <BrandImage src="/branding/eleeveon-parent-logo.png" alt="Eleeveon brand mark" width={256} height={256} className="h-auto max-w-full rounded-2xl" priority/>
        </div>
      </div>
    </section>
    <Section>
      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-3xl border border-zinc-200 p-8 dark:border-white/10">
          <div className="h-1.5 w-12 rounded-full bg-[#ffb51b]"/>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight">Our vision</h2>
          <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-300">To build globally relevant technologies that expand human capabilities and open new possibilities across industries.</p>
        </article>
        <article className="rounded-3xl border border-zinc-200 p-8 dark:border-white/10">
          <div className="h-1.5 w-12 rounded-full bg-[#078c70]"/>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight">Our mission</h2>
          <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-300">To develop thoughtful, accessible and innovative technology that solves meaningful problems and enables people to learn, create, explore and build.</p>
        </article>
      </div>
    </Section>
    <section className="border-y border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
      <Section>
        <h2 className="text-4xl font-semibold tracking-tight">What drives us</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(([title,description],i)=><article key={title} className="rounded-3xl border border-zinc-200 bg-white p-7 dark:border-white/10 dark:bg-zinc-950">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{String(i+1).padStart(2,"0")}</span>
            <h3 className="mt-4 text-xl font-semibold">{title}</h3>
            <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{description}</p>
          </article>)}
        </div>
      </Section>
    </section>
    <Section>
      <div className="max-w-3xl">
        <h2 className="text-4xl font-semibold tracking-tight">One brand, many possibilities</h2>
        <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-300">Our product portfolio spans several areas of technology. We are building shared foundations where they are useful, while keeping each product focused on the people it serves.</p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {areas.map(([title,description,href])=><article key={title} className="rounded-3xl border border-zinc-200 p-7 dark:border-white/10">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{description}</p>
          <Link href={href} className="mt-5 inline-block text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400">Explore this area →</Link>
        </article>)}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Action href="/products">View the portfolio</Action>
        <Link href="/developers" className="underline">Developer resources</Link>
        <Link href="/support" className="underline">Support</Link>
      </div>
    </Section>
  </Corporate>;
}
