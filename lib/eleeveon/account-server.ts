import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { randomToken, challenge, seal, unseal, validFlow, validSession, displayProfile } from "./account-crypto";

import {validLibrary} from "./account-library";

export const FLOW_COOKIE = "__Host-eleeveon-account-flow";
export const SESSION_COOKIE = "__Host-eleeveon-account-preview";
const CLIENT = "eleeveon-website";
function https(raw: string | undefined, originOnly = false): string {
  if (!raw || /[\s\\]/.test(raw) || raw.endsWith("/")) throw new Error("Invalid URL");
  const u = new URL(raw);
  if (u.protocol !== "https:" || u.username || u.password || u.search || u.hash ||
      (originOnly && u.origin !== raw)) throw new Error("Invalid URL");
  return raw;
}
export function accountConfig() {
  if (process.env.ELEEVEON_WEB_ACCOUNTS_ENABLED !== "true") return null;
  try {
    const issuer = https(process.env.ELEEVEON_OIDC_ISSUER);
    const origin = https(process.env.ELEEVEON_ACCOUNT_ORIGIN, true);
    const api = https(process.env.ELEEVEON_SERVICES_API_URL);
    const secret = process.env.ELEEVEON_OIDC_WEB_CLIENT_SECRET;
    const key = process.env.ELEEVEON_WEB_SESSION_KEY;
    if (!secret || secret.length < 16 || !key || !/^[0-9a-f]{64}$/i.test(key)) return null;
    return {issuer, origin, api, secret, key, callback: origin+"/account/auth/callback",
      googleEnabled: process.env.ELEEVEON_GOOGLE_ACCOUNTS_ENABLED === "true"};
  } catch { return null; }
}
type Config = NonNullable<ReturnType<typeof accountConfig>>;
const options = {httpOnly:true, secure:true, sameSite:"lax" as const, path:"/"};
export function hostOK(req: NextRequest, cfg: Config) {
  return req.headers.get("host")?.toLowerCase() === new URL(cfg.origin).host.toLowerCase();
}
export function postOK(req: NextRequest, cfg: Config) {
  return hostOK(req,cfg) && req.headers.get("origin") === cfg.origin;
}
function hardened(r: NextResponse) {
  r.headers.set("Cache-Control","no-store");
  r.headers.set("Referrer-Policy","no-referrer");
  return r;
}
function home(cfg:Config, status?:string) {
  const target = new URL("/account",cfg.origin);
  if (status) target.searchParams.set("status",status);
  return hardened(NextResponse.redirect(target,303));
}
function clearFlow(r:NextResponse){ r.cookies.set(FLOW_COOKIE,"",{...options,maxAge:0}); return r; }
export function unavailable() { return hardened(new NextResponse("Account access unavailable",{status:503})); }
export function begin(req:NextRequest, provider:"default"|"google" = "default") {
  const cfg = accountConfig();
  if (!cfg) return unavailable();
  if (!postOK(req,cfg)) return hardened(new NextResponse("Forbidden",{status:403}));
  if (provider !== "default" && provider !== "google") return hardened(new NextResponse("Invalid provider",{status:400}));
  if (provider === "google" && !cfg.googleEnabled) return unavailable();
  const flow = {state:randomToken(),verifier:randomToken(),exp:Math.floor(Date.now()/1000)+600};
  const url = new URL(cfg.issuer+"/protocol/openid-connect/auth");
  url.search = new URLSearchParams({client_id:CLIENT,redirect_uri:cfg.callback,response_type:"code",
    scope:"openid profile email",state:flow.state,code_challenge:challenge(flow.verifier),code_challenge_method:"S256"}).toString();
  // Fixed broker alias; never accept an identity-provider URL or hint from the browser.
  if (provider === "google") {
    url.searchParams.set("kc_idp_hint","google");
    url.searchParams.set("prompt","login");
  }
  const r = hardened(NextResponse.redirect(url,303));
  r.cookies.set(FLOW_COOKIE,seal(flow,cfg.key),{...options,maxAge:600});
  return r;
}
async function jsonObject(response:Response):Promise<Record<string,unknown>> {
  if (!response.ok || !response.body) throw new Error("Upstream failed");
  const reader=response.body.getReader(), chunks:Uint8Array[]=[];
  let total=0;
  try {
    while(true) { const {done,value}=await reader.read(); if(done) break; total+=value.length;
      if(total>65536) {await reader.cancel();throw new Error("Oversize");} chunks.push(value); }
  } finally {reader.releaseLock();}
  const obj:unknown=JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!obj || typeof obj!=="object" || Array.isArray(obj)) throw new Error("Invalid response");
  return obj as Record<string,unknown>;
}
export async function complete(req:NextRequest) {
  const cfg=accountConfig();
  if(!cfg) return unavailable();
  if(!hostOK(req,cfg)) return hardened(new NextResponse("Forbidden",{status:403}));
  const q=req.nextUrl.searchParams, state=q.get("state"), code=q.get("code");
  const flow=unseal(req.cookies.get(FLOW_COOKIE)?.value,cfg.key);
  if(!validFlow(flow,state)||q.getAll("state").length!==1||q.getAll("code").length!==1||
      q.has("error")||!code||code.length>4096||(q.has("iss")&&q.get("iss")!==cfg.issuer))
    return clearFlow(home(cfg,"signin-failed"));
  try {
    const token=await jsonObject(await fetch(cfg.issuer+"/protocol/openid-connect/token",{
      method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000),
      headers:{"Content-Type":"application/x-www-form-urlencoded","Accept":"application/json"},
      body:new URLSearchParams({grant_type:"authorization_code",client_id:CLIENT,client_secret:cfg.secret,
        code,redirect_uri:cfg.callback,code_verifier:flow.verifier})
    }));
    const access=token.access_token;
    if(typeof access!=="string"||access.length>16000||!/^[A-Za-z0-9._~+/=-]+$/.test(access)) throw new Error("Invalid token");
    const account=await jsonObject(await fetch(cfg.api+"/v1/account/web-session",{
      method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(15000),
      headers:{Authorization:"Bearer "+access,Accept:"application/json"}
    }));
    const now=Math.floor(Date.now()/1000);
    if(account.schemaVersion!==1||typeof account.expiresAt!=="number"||!Number.isSafeInteger(account.expiresAt)) throw new Error("Invalid expiry");
    const profile=displayProfile(account.profile);
    const session={...(profile?{profile}:{}),accountId:account.accountId,exp:Math.min(account.expiresAt,now+300),
      ...(validLibrary(account.library)?{library:account.library}: {})};
    if(!validSession(session,now)) throw new Error("Invalid account");
    const r=clearFlow(home(cfg));
    r.cookies.set(SESSION_COOKIE,seal(session,cfg.key),{...options,maxAge:session.exp-now});
    return r;
  } catch { return clearFlow(home(cfg,"signin-failed")); }
}
export function end(req:NextRequest) {
  const cfg=accountConfig();
  if(!cfg) return unavailable();
  if(!postOK(req,cfg)) return hardened(new NextResponse("Forbidden",{status:403}));
  const logoutUrl = new URL(
    cfg.issuer + "/protocol/openid-connect/logout"
  );

  logoutUrl.searchParams.set("client_id", CLIENT);
  logoutUrl.searchParams.set(
    "post_logout_redirect_uri",
    cfg.origin + "/account"
  );

  const r = clearFlow(
    hardened(NextResponse.redirect(logoutUrl, 303))
  );
  r.cookies.set(SESSION_COOKIE,"",{...options,maxAge:0});
  return r;
}
export function readPreview(value:string|undefined) {
  const cfg=accountConfig();
  if(!cfg) return null;
  const session=unseal(value,cfg.key);
  if(!validSession(session)) return null;
  const snapshot=session as typeof session & {library?:unknown;profile?:unknown};
  return {accountId:session.accountId,exp:session.exp,profile:displayProfile(snapshot.profile),library:validLibrary(snapshot.library)?snapshot.library:null};
}
