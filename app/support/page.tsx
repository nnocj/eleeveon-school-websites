import {Corporate,Section,Action} from "@/app/components/eleeveon/Corporate";
import {T} from "@/app/components/eleeveon/PublicRegion";
export const metadata={title:"Support | Eleeveon",description:"Contact Eleeveon for school software support."};
export default function Page(){
 return <Corporate><Section>
  <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl"><T id="support"/></h1>
  <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300"><T id="supportDetail"/></p>
  <div className="mt-7 flex flex-wrap items-center gap-4"><Action href="mailto:schools@eleeveon.com"><T id="email"/></Action><a href="mailto:schools@eleeveon.com" dir="ltr" className="text-sm underline">schools@eleeveon.com</a></div>
  <div className="mt-6"><Action href="https://schools.eleeveon.com/"><T id="open"/></Action></div>
 </Section></Corporate>;
}
