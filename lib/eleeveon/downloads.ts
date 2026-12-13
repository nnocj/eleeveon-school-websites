import { fetchCatalog, type PublicRelease } from "./release-catalog.cjs";
type State = {state:"disabled"|"unavailable"|"verified";releases:PublicRelease[]};
export async function loadPublicDownloads():Promise<State>{
 if(process.env.ELEEVEON_PUBLIC_DOWNLOADS_ENABLED!=="true")return {state:"disabled",releases:[]};
 const origin=process.env.ELEEVEON_DOWNLOAD_ORIGIN;
 const key=process.env.ELEEVEON_RELEASE_PUBLIC_KEY_SPKI;
 if(!origin||!key)return {state:"unavailable",releases:[]};
 try{return {state:"verified",releases:await fetchCatalog(origin,key)}}
 catch{return {state:"unavailable",releases:[]}}
}
