import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
import { loadPublicDownloads } from "@/lib/eleeveon/downloads";
export const metadata={title:"Downloads | Eleeveon"};
export const dynamic="force-dynamic";
export const runtime="nodejs";
export default async function Page(){
 const result=await loadPublicDownloads();
 return <Corporate><Section><h1 className="text-5xl font-semibold">Downloads</h1>
 <p className="mt-5 max-w-3xl text-lg">Official Eleeveon packages for supported devices. Each listed release is authorized by a signed publisher catalog.</p>
 {result.state==="verified"&&result.releases.length>0?<div className="mt-8 grid gap-4 md:grid-cols-2">
 {result.releases.map(r=><article key={`${r.id}-${r.version}-${r.platform}-${r.architecture}`} className="rounded-2xl border border-zinc-200 p-6 dark:border-white/15">
 <h2 className="text-xl font-semibold">{r.name}</h2>
 <p className="mt-2 text-sm">Version {r.version} · {r.platform==="windows"?"Windows x64":"Android ARM64"} · {(r.bytes/1048576).toFixed(1)} MiB</p>
 <p className="mt-2 text-sm text-zinc-500">{r.format==="apk"?"Android release APK":r.format==="independent-sdk-zip"?"Independent UCRT64 SDK archive":"ZIP package — extract and follow included instructions"}</p>
 <div className="mt-5"><Action href={r.url}>Download {r.format==="apk"?"APK":"ZIP"}</Action></div>
 <details className="mt-4 text-sm"><summary>SHA-256 checksum</summary><code className="mt-2 block break-all">{r.sha256}</code></details>
 </article>)}</div>:<div className="mt-8 rounded-2xl border border-zinc-200 p-6 dark:border-white/15">
 <h2 className="text-xl font-semibold">Native packages</h2><p className="mt-3">{result.state==="unavailable"?"Official downloads are temporarily unavailable. Please try again later.":"No public native packages are currently listed."}</p></div>}
 <div className="mt-6"><Action href="https://schools.eleeveon.com">Open Schools on the web</Action></div>
 <p className="mt-8 text-sm text-zinc-500">A publisher catalog signature authenticates the release metadata. Verify the downloaded file checksum before installation. ZIP archives are not standalone Windows installers.</p>
 </Section></Corporate>;
}
