export type PublicRelease = {id:string;name:string;division:string;version:string;platform:"windows"|"android";architecture:"x86_64"|"arm64";format:"sealed-flat-zip"|"independent-sdk-zip"|"apk";filename:string;bytes:number;sha256:string;url:string};
export function fetchCatalog(base:string,key:string):Promise<PublicRelease[]>;
