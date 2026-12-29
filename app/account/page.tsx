import {Corporate,Section,Action} from "@/app/components/eleeveon/Corporate";
import {T} from "@/app/components/eleeveon/PublicRegion";
import {cookies,headers} from "next/headers";
import {accountConfig,readPreview,SESSION_COOKIE} from "@/lib/eleeveon/account-server";
export const metadata={title:"Eleeveon Account | Eleeveon",robots:{index:false,follow:true}};
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{status?:string}>}){
 const cfg=accountConfig(),jar=await cookies(),host=(await headers()).get("host");
 const enabled=!!cfg&&host?.toLowerCase()===new URL(cfg.origin).host.toLowerCase();
 const session=enabled?readPreview(jar.get(SESSION_COOKIE)?.value):null;
 const status=(await searchParams).status;
 return <Corporate><Section><div className="mx-auto max-w-2xl">
   {enabled&&status==="signin-failed"&&<p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-300"><T id="signInFailed"/></p>}
   {enabled&&status==="signed-out"&&<p role="status" className="mb-4 text-sm"><T id="signedOut"/></p>}
   {session&&<article className="mb-7 rounded-2xl border border-zinc-200 p-6 dark:border-white/15">
     <h1 className="text-2xl font-semibold"><T id="account"/></h1>
     <p className="mt-3 break-words font-medium">{session.profile?.name||session.profile?.email||"Eleeveon"}</p>
     {session.profile?.email&&<p className="break-all text-sm text-zinc-500" dir="ltr">{session.profile.email}</p>}
     <p className="mt-3 break-all text-sm text-zinc-500"><T id="accountId"/>: {session.accountId}</p>
     <form action="/account/auth/logout" method="post" className="mt-5"><button type="submit" className="rounded-full border border-zinc-200 px-5 py-2 text-sm font-semibold dark:border-white/20"><T id="signout"/></button></form>
   </article>}
   <h2 className="text-3xl font-semibold"><T id="schoolAccount"/></h2>
   <p className="mt-4 leading-7 text-zinc-600 dark:text-zinc-300"><T id="schoolAccountDetail"/></p>
   <div className="mt-6"><Action href="https://schools.eleeveon.com/login"><T id="signin"/></Action></div>
 </div></Section></Corporate>;
}
