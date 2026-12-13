import { createHmac, randomBytes, timingSafeEqual, createHash } from "node:crypto";

export function randomToken() { return randomBytes(32).toString("base64url"); }
export function challenge(verifier: string) { return createHash("sha256").update(verifier).digest("base64url"); }
export function seal(value: object, key: string) {
  const data = Buffer.from(JSON.stringify(value)).toString("base64url");
  return data + "." + createHmac("sha256", key).update(data).digest("base64url");
}
export function unseal(value: string | undefined, key: string): unknown {
  if (!value || value.length > 4096 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(value)) return null;
  const [data, mac] = value.split(".");
  const expected = createHmac("sha256", key).update(data).digest();
  const actual = Buffer.from(mac, "base64url");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try { return JSON.parse(Buffer.from(data, "base64url").toString("utf8")); } catch { return null; }
}
export function validFlow(value: unknown, state: string | null, now = Math.floor(Date.now()/1000)): value is {state:string;verifier:string;exp:number} {
  if (!value || typeof value !== "object" || !state) return false;
  const v = value as Record<string, unknown>;
  return typeof v.state === "string" && /^[A-Za-z0-9_-]{43}$/.test(v.state) && v.state === state &&
    typeof v.verifier === "string" && /^[A-Za-z0-9_-]{43}$/.test(v.verifier) &&
    typeof v.exp === "number" && Number.isSafeInteger(v.exp) && v.exp > now && v.exp <= now+600;
}
export function validSession(value: unknown, now = Math.floor(Date.now()/1000)): value is {accountId:string;exp:number} {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return typeof v.accountId === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v.accountId) &&
    typeof v.exp === "number" && Number.isSafeInteger(v.exp) && v.exp > now && v.exp <= now+300;
}

export type AccountProfile = {name?:string;email?:string;emailVerified?:boolean};
export function displayProfile(value:unknown):AccountProfile|null {
  if(!value || typeof value!=="object" || Array.isArray(value))return null;
  const v=value as Record<string,unknown>;
  const safe=(x:unknown,max:number):x is string=>typeof x==="string" && !!x.trim() &&
    Buffer.byteLength(x,"utf8")<=max && !/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(x);
  const result:AccountProfile={};
  if(safe(v.name,120)) result.name=v.name.trim();
  if(safe(v.email,254)){result.email=v.email.trim();result.emailVerified=v.emailVerified===true;}
  return result.name||result.email?result:null;
}
