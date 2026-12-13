export const PRODUCT_IDS = ["eleeveon.worlds","eleeveon.studio","eleeveon.engine"] as const;
type ProductId = typeof PRODUCT_IDS[number];
type State = "granted"|"revoked"|"not-granted";
export type LibrarySnapshot = {schemaVersion:1;products:{productId:ProductId;status:State}[];activeDevices:number;revokedDevices:number;commerce:"unavailable"};
export function validLibrary(value:unknown): value is LibrarySnapshot {
  if(!value||typeof value!=="object"||Array.isArray(value))return false;
  const v=value as Record<string,unknown>;
  if(Object.keys(v).sort().join(",")!=="activeDevices,commerce,products,revokedDevices,schemaVersion"||v.schemaVersion!==1||v.commerce!=="unavailable"||!Array.isArray(v.products)||v.products.length!==PRODUCT_IDS.length)return false;
  if(![v.activeDevices,v.revokedDevices].every(n=>typeof n==="number"&&Number.isSafeInteger(n)&&n>=0&&n<=2147483647))return false;
  return v.products.every((p,i)=>p&&typeof p==="object"&&Object.keys(p).sort().join(",")==="productId,status"&&p.productId===PRODUCT_IDS[i]&&["granted","revoked","not-granted"].includes(p.status));
}
