"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
type Profile={name?:string;email?:string};
export default function AccountNav(){
  const [session,setSession]=useState<{signedIn:boolean;profile?:Profile;expiresAt?:number}|null>(null);
  useEffect(()=>{
    let mounted=true; const controller=new AbortController();
    const load=async()=>{try{
      const response=await fetch("/account/profile",{cache:"no-store",credentials:"same-origin",signal:controller.signal});
      if(!response.ok)throw Error();
      const data=await response.json();
      if(mounted)setSession(data.signedIn===true&&typeof data.expiresAt==="number"&&data.expiresAt>Date.now()/1000?data:null);
    }catch{if(mounted)setSession(null);}};
    void load();const timer=window.setInterval(load,30000);
    window.addEventListener("focus",load);
    return()=>{mounted=false;controller.abort();clearInterval(timer);window.removeEventListener("focus",load);};
  },[]);
  const label=session?.profile?.name||session?.profile?.email||"Eleeveon Account";
  const initials=Array.from(label.trim().split(/\s+/).slice(0,2).map(v=>Array.from(v)[0]||"").join("")).join("").toUpperCase();
  return <Link href="/account" aria-label={session?.signedIn?"Your Eleeveon account":"Sign in to Eleeveon"} title={session?.signedIn?label:"Eleeveon Account"} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-blue-500 dark:border-white/20 dark:hover:bg-white/10">
    {session?.signedIn?<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-700 text-xs font-semibold text-white">{initials}</span>:<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1"/></svg>}
  </Link>;
}
