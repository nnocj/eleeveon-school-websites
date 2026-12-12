import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
import { loadRegistry } from "@/lib/eleeveon/services";
export const metadata = {title:"Downloads | Eleeveon"};
export const dynamic = "force-dynamic";
export default async function Page(){
 const registry = await loadRegistry();
 return <Corporate><Section><h1 className="text-5xl font-semibold">Downloads</h1>
 <p className="mt-5 max-w-3xl text-lg">Official native installers will be listed here after release packages and signatures are verified. Developer builds are not public downloads.</p>
 <div className="mt-8 rounded-2xl border border-zinc-200 p-6 dark:border-white/15"><h2 className="text-xl font-semibold">Eleeveon Hub, Worlds, Studio and Engine SDK</h2><p className="mt-3">Public installation packages are not yet listed.</p></div>
 <div className="mt-6"><Action href="https://schools.eleeveon.com">Open Schools on the web</Action></div>
 <p className="mt-8 text-sm text-zinc-500">{registry.state==="available" ? `Central product registry connected (${registry.products.length} visible products).` : "Central product registry is not currently available to this website."}</p>
 <p className="mt-2 text-sm text-zinc-500">Registry visibility alone does not authorize a software download.</p>
 </Section></Corporate>;
}
