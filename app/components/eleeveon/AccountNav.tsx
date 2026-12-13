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
  return <Link href="/account" aria-label={session?.signedIn?"Your Eleeveon account":"Sign in to Eleeveon"} className="flex items-center gap-2 hover:underline">
    {session?.signedIn?<><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-700 text-xs font-semibold text-white">{initials}</span><span className="max-w-40 truncate">{label}</span></>:"Account"}
  </Link>;
}
