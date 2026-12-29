import type {Metadata} from "next";
import BrandImage from "@/app/components/eleeveon/BrandImage";
import {Corporate,Section,Action} from "@/app/components/eleeveon/Corporate";
import {T} from "@/app/components/eleeveon/PublicRegion";
import type {MessageKey} from "@/app/components/eleeveon/publicMessages";
export const metadata:Metadata={
 title:"About Eleeveon",
 description:"Learn about Eleeveon, our mission and principles.",
 alternates:{canonical:"https://eleeveon.com/about"},
};
const principles:[MessageKey,MessageKey][]=[["quality","qualityDetail"],["accessible","accessibleDetail"],["purposeful","purposefulDetail"]];
export default function About(){
 return <Corporate>
  <section className="border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:py-24">
      <div><h1 className="text-4xl font-semibold tracking-tight sm:text-6xl"><T id="about"/></h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300"><T id="aboutIntro"/></p>
        <div className="mt-7"><Action href="/schools"><T id="explore"/></Action></div>
      </div>
      <div className="flex min-h-40 items-center justify-center rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <BrandImage src="/branding/eleeveon-parent-logo.png" alt="" width={192} height={192} className="h-28 w-28 rounded-2xl lg:h-44 lg:w-44" priority/>
      </div>
    </div>
  </section>
  <Section>
    <div className="grid gap-4 md:grid-cols-2">
      {([["vision","visionDetail"],["mission","missionDetail"]] as const).map(([title,description])=><article key={title} className="rounded-2xl border border-zinc-200 p-6 dark:border-white/10 sm:p-8">
        <h2 className="text-2xl font-semibold"><T id={title}/></h2><p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300"><T id={description}/></p>
      </article>)}
    </div>
    <h2 className="mb-5 mt-10 text-2xl font-semibold"><T id="principles"/></h2>
    <div className="grid gap-4 md:grid-cols-3">{principles.map(([title,detail])=><article key={title} className="rounded-2xl border border-zinc-200 p-6 dark:border-white/10"><h3 className="text-lg font-semibold"><T id={title}/></h3><p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300"><T id={detail}/></p></article>)}</div>
  </Section>
 </Corporate>;
}
