import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
import { loadPublicDownloads } from "@/lib/eleeveon/downloads";
export const metadata={title:"Release information | Eleeveon"};
export const dynamic="force-dynamic";
export const runtime="nodejs";
export default async function Page(){const result=await loadPublicDownloads();return <Corporate><Section><h1 className="text-5xl font-semibold">Release information</h1>
 <p className="mt-6 max-w-3xl text-lg leading-8">Versions and supported platforms from the verified public release catalog.</p>
 {result.state==="verified"&&result.releases.length>0?<div className="mt-8 space-y-3">{result.releases.map(r=><article key={r.filename} className="rounded-xl border p-5 dark:border-white/15"><h2 className="font-semibold">{r.name} {r.version}</h2><p className="text-sm mt-2">{r.platform} · {r.architecture} · {r.format}</p></article>)}</div>:<p className="mt-8">No verified public releases are currently available.</p>}
 <div className="mt-8"><Action href="/downloads">Downloads</Action></div></Section></Corporate>;}
