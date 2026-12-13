import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
import { cookies, headers } from "next/headers";
import { accountConfig, readPreview, SESSION_COOKIE } from "@/lib/eleeveon/account-server";
export const metadata = {title:"Eleeveon Account | Eleeveon",robots:{index:false,follow:true}};
export const dynamic = "force-dynamic";
const names={"eleeveon.worlds":"Eleeveon Worlds","eleeveon.studio":"Eleeveon Studio","eleeveon.engine":"Eleeveon Engine SDK"};
const labels={"granted":"Entitlement recorded","revoked":"Revoked","not-granted":"Not acquired"};
const button="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950";
export default async function Page({searchParams}:{searchParams:Promise<{status?:string}>}){
  const cfg=accountConfig(), jar=await cookies(), host=(await headers()).get("host");
  const enabled=!!cfg && host?.toLowerCase()===new URL(cfg.origin).host.toLowerCase();
  const session=enabled?readPreview(jar.get(SESSION_COOKIE)?.value):null;
  const status=(await searchParams).status;
  return <Corporate><Section><div className="mx-auto max-w-2xl">
    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">ELEEVEON ACCOUNTS</p>
    <h1 className="mt-4 text-5xl font-semibold tracking-tight">{session?"Your Eleeveon account":"One account. More possibilities."}</h1>
    <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">A central identity for Eleeveon Hub, Studio, Worlds and Engine. Your existing Schools account remains separate for now.</p>
    <div className="mt-8 rounded-3xl border border-zinc-200 p-7 dark:border-white/15">
      {enabled && status==="signin-failed" && <p role="alert" className="mb-5 text-sm text-red-600 dark:text-red-300">Sign-in could not be completed. Start again.</p>}
      {enabled && status==="signed-out" && <p role="status" className="mb-5 text-sm">Signed out of this website. Your identity-provider browser session may still be active.</p>}
      {session ? <><div className="flex items-center gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-blue-700 text-xl font-semibold text-white">{(session.profile?.name||session.profile?.email||"EA").trim().split(/\s+/).slice(0,2).map(v=>Array.from(v)[0]||"").join("").toUpperCase()}</span><div className="min-w-0"><h2 className="break-words text-2xl font-semibold">{session.profile?.name||"Eleeveon Account"}</h2>{session.profile?.email&&<p className="break-all text-sm text-zinc-500">{session.profile.email}{session.profile.emailVerified?" · Verified":" · Not verified"}</p>}<p className="text-xs text-zinc-500">Signed in — developer preview</p></div></div><p className="mt-3 break-all text-sm text-zinc-500">Account ID: {session.accountId}</p><p className="mt-3 text-sm">This short-lived preview confirms identity only; it does not grant products or licences.</p>
      <div className="mt-7 border-t border-zinc-200 pt-6 dark:border-white/15">
        <h2 className="text-xl font-semibold">Your product library</h2>
        {session.library ? <>
          <p className="mt-2 text-xs text-zinc-500">Read-only snapshot at sign-in. Sign out and back in to refresh. A recorded entitlement is not a device activation.</p>
          <ul className="mt-4 divide-y divide-zinc-200 dark:divide-white/10">{session.library.products.map(p=><li key={p.productId} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"><span>{names[p.productId]}</span><span>{labels[p.status]}</span></li>)}</ul>
          <p className="mt-4 text-sm">Active installations: {session.library.activeDevices} · Revoked installations: {session.library.revokedDevices}</p>
          <p className="mt-3 text-sm">Use Eleeveon Hub to acquire or renew eligible preview licences and manage registered installations.</p>
        </> : <p className="mt-3 text-sm">Product library information is not available in this session.</p>}
        <p className="mt-4 text-sm text-zinc-500">Paid purchases are not enabled. No payment or permanent licence is issued from this page.</p>
        <div className="mt-4"><Action href="/hub">Explore Eleeveon Hub</Action></div>
      </div><form action="/account/auth/logout" method="post" className="mt-6"><button className={button}>Sign out of website</button></form></>
       : enabled ? <><h2 className="text-2xl font-semibold">Continue to your account</h2><p className="mt-3 text-sm">Sign in or create an account using the options provided by Eleeveon Accounts.</p><div className="mt-6 space-y-3">
          {cfg?.googleEnabled && <form action="/account/auth/google" method="post"><button type="submit" className="flex min-h-12 w-full items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-white/20 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800">Continue with Google</button></form>}
          <form action="/account/auth/start" method="post"><button type="submit" className={button+" w-full"}>Continue to Eleeveon sign-in</button></form>
          {cfg?.googleEnabled && <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">New to Eleeveon? Google can create a central account during your first successful sign-in, subject to the identity provider's registration policy. This does not create or link a Schools account.</p>}
        </div></>
       : <><h2 className="text-2xl font-semibold">Central accounts are being prepared</h2><p className="mt-3 text-sm">Registration and sign-in will be available once the identity provider is configured and tested.</p></>}
    </div>
    <div className="mt-8"><Action href="https://schools.eleeveon.com">Open existing Schools account</Action></div>
  </div></Section></Corporate>;
}
