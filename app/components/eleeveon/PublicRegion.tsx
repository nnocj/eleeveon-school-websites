"use client";
import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from "react";
import {COUNTRY_CODES, LANGUAGES, LOCALES, countryName, isCountry, isLocale, preferredLocale, suggestedCountry, type Country,type Locale} from "./region";
import {MESSAGES,type MessageKey} from "./publicMessages";
import {CountryFlag} from "./CountryFlag";
const COUNTRY_KEY="eleeveon:regional-country:v1";
const LANGUAGE_KEY="eleeveon-public-language-v1";
type RegionState={country:Country;locale:Locale};
function localized(key:MessageKey,locale:Locale){return MESSAGES[key][locale];}
const Context=createContext<RegionState & {selectCountry:(country:Country)=>void;selectLocale:(locale:Locale)=>void;t:(key:MessageKey)=>string}>({country:"GH",locale:"en",selectCountry:()=>{},selectLocale:()=>{},t:key=>localized(key,"en")});
export function usePublicRegion(){return useContext(Context);}
export function PublicRegion({children}:{children:ReactNode}){
  const [state,setState]=useState<RegionState>({country:"GH",locale:"en"});
  useEffect(()=>{
    let country=suggestedCountry(navigator.languages?.length?navigator.languages:[navigator.language],Intl.DateTimeFormat().resolvedOptions().timeZone);
    let locale:unknown;
    try{const saved=localStorage.getItem(COUNTRY_KEY);if(isCountry(saved))country=saved;locale=localStorage.getItem(LANGUAGE_KEY);}catch{}
    setState({country,locale:isLocale(locale)?locale:preferredLocale(country)});
  },[]);
  useEffect(()=>{
    const html=document.documentElement;
    const previous=html.lang;
    html.lang=state.locale;
    return()=>{html.lang=previous;};
  },[state.locale]);
  function selectCountry(country:Country){
    if(!isCountry(country))return;
    setState({country,locale:preferredLocale(country)});
    try{localStorage.setItem(COUNTRY_KEY,country);localStorage.removeItem(LANGUAGE_KEY);}catch{}
  }
  function selectLocale(locale:Locale){
    if(!isLocale(locale))return;
    setState(s=>({...s,locale}));
    try{localStorage.setItem(LANGUAGE_KEY,locale);}catch{}
  }
  return <Context.Provider value={{...state,selectCountry,selectLocale,t:key=>localized(key,state.locale)}}>
    <div lang={state.locale} dir={state.locale==="ar"?"rtl":"ltr"}>{children}</div>
  </Context.Provider>;
}
export function T({id}:{id:MessageKey}){return <>{usePublicRegion().t(id)}</>;}
export function WorkspaceLanguageNotice(){
  const {locale,t}=usePublicRegion();
  return locale==="en"?null:<p className="mt-4 max-w-xl text-xs leading-5 text-zinc-500 dark:text-zinc-400">{t("workspaceLanguage")}</p>;
}
export function CountrySelector(){
  const {country,locale,selectCountry,selectLocale,t}=usePublicRegion();
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!open)return;
    const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false);};
    document.addEventListener("pointerdown",outside);
    return()=>document.removeEventListener("pointerdown",outside);
  },[open]);
  return <div ref={root} className="relative flex shrink-0 items-center min-[641px]:gap-2" onBlur={e=>{if(e.relatedTarget instanceof Node&&!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}
      onKeyDown={e=>{if(e.key==="Escape")setOpen(false);}}>
    <label title={countryName(country,locale)} className="relative flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 px-2.5 hover:bg-zinc-100 focus-within:ring-2 focus-within:ring-blue-500 dark:border-white/20 dark:hover:bg-white/10 sm:px-3">
      <CountryFlag country={country}/>
      <span dir="ltr" aria-hidden="true" className="hidden text-xs font-semibold min-[400px]:inline">{country}</span>
      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m2 4 4 4 4-4"/></svg>
      <select aria-label={t("country")} value={country} className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        onFocus={()=>setOpen(true)} onPointerDown={()=>setOpen(true)} onChange={e=>{if(isCountry(e.target.value))selectCountry(e.target.value);setOpen(true);}}>
        {COUNTRY_CODES.map(code=><option key={code} value={code}>{countryName(code,locale)} ({code})</option>)}
      </select>
    </label>
    <div className={`${open?"block":"hidden"} absolute end-0 top-full z-[80] mt-2 w-48 rounded-xl border border-zinc-200 bg-white p-3 text-sm shadow-lg dark:border-white/15 dark:bg-zinc-950 min-[641px]:static min-[641px]:block min-[641px]:mt-0 min-[641px]:w-auto min-[641px]:border-0 min-[641px]:bg-transparent min-[641px]:p-0 min-[641px]:shadow-none min-[641px]:dark:bg-transparent`}>
      <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 min-[641px]:sr-only" htmlFor="corporate-language">{t("language")}</label>
      <select id="corporate-language" className="mt-2 w-full rounded-md border border-zinc-200 bg-white p-2 text-sm dark:border-white/20 dark:bg-zinc-900 min-[641px]:mt-0 min-[641px]:h-10 min-[641px]:w-auto min-[641px]:rounded-full min-[641px]:py-0 min-[641px]:ps-3 min-[641px]:pe-2" value={locale} onChange={e=>{if(isLocale(e.target.value))selectLocale(e.target.value);setOpen(false);}}>
        {LANGUAGES.map(l=><option key={l} value={l} lang={l}>{LOCALES[l]}</option>)}
      </select>
    </div>
  </div>;
}
