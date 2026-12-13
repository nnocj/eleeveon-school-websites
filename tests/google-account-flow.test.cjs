// Isolated route tests; mocks Next.js response and upstream network, not live Google.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),ts=require('typescript');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'eleeveon-google-test-'));
process.on('exit',()=>fs.rmSync(tmp,{recursive:true,force:true}));
fs.mkdirSync(path.join(tmp,'node_modules','next'),{recursive:true});
fs.mkdirSync(path.join(tmp,'node_modules','server-only'),{recursive:true});
fs.writeFileSync(path.join(tmp,'node_modules','server-only','index.js'),'');
fs.writeFileSync(path.join(tmp,'node_modules','next','server.js'),`
class NextResponse {
  constructor(body,opts={}) {this.body=body;this.status=opts.status||200;this.headers=new Headers();this.values={};this.cookies={set:(name,value,opts)=>{this.values[name]={value,opts}}};}
  static redirect(url,status){const r=new NextResponse(null,{status});r.headers.set('location',String(url));return r;}
}
module.exports={NextResponse};`);
for(const name of ['account-crypto','account-library','account-server']){
 const src=fs.readFileSync(path.join(__dirname,'../lib/eleeveon',name+'.ts'),'utf8');
 fs.writeFileSync(path.join(tmp,name+'.js'),ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText);
}
const a=require(path.join(tmp,'account-server.js')),c=require(path.join(tmp,'account-crypto.js'));
const origin='https://eleeveon.com',issuer='https://accounts.eleeveon.com/realms/eleeveon',api='https://api.eleeveon.com',key='a'.repeat(64);
Object.assign(process.env,{ELEEVEON_WEB_ACCOUNTS_ENABLED:'true',ELEEVEON_GOOGLE_ACCOUNTS_ENABLED:'true',ELEEVEON_OIDC_ISSUER:issuer,ELEEVEON_ACCOUNT_ORIGIN:origin,ELEEVEON_SERVICES_API_URL:api,ELEEVEON_OIDC_WEB_CLIENT_SECRET:'test-only-secret-not-real',ELEEVEON_WEB_SESSION_KEY:key});
function req(url=origin+'/account/auth/google',host='eleeveon.com',from=origin,values={}){
 return {nextUrl:new URL(url),headers:new Headers({host,origin:from}),cookies:{get:n=>values[n]===undefined?undefined:{value:values[n]}}};
}
let n=0;function check(fn){fn();n++;}
async function main(){
 const r=a.begin(req(),'google'), u=new URL(r.headers.get('location')), cookie=r.values[a.FLOW_COOKIE], f=c.unseal(cookie.value,key);
 check(()=>assert.equal(r.status,303));
 check(()=>assert.equal(u.origin+u.pathname,issuer+'/protocol/openid-connect/auth'));
 check(()=>assert.equal(u.searchParams.get('kc_idp_hint'),'google'));
 check(()=>assert.equal(u.searchParams.get('redirect_uri'),origin+'/account/auth/callback'));
 check(()=>assert.equal(u.searchParams.get('client_id'),'eleeveon-website'));
 check(()=>assert.equal(u.searchParams.get('scope'),'openid profile email'));
 check(()=>assert.equal(u.searchParams.get('response_type'),'code'));
 check(()=>assert.equal(u.searchParams.get('code_challenge_method'),'S256'));
 check(()=>assert.equal(u.searchParams.get('code_challenge'),c.challenge(f.verifier)));
 check(()=>assert.equal(u.searchParams.get('state'),f.state));
 check(()=>assert.equal(c.validFlow(f,f.state),true));
 check(()=>assert.deepEqual(cookie.opts,{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:600}));
 check(()=>assert.equal(r.headers.get('cache-control'),'no-store'));
 check(()=>assert.equal(r.headers.get('referrer-policy'),'no-referrer'));
 check(()=>assert.equal(u.searchParams.has('client_secret'),false));
 check(()=>assert.equal(new URL(a.begin(req(origin+'/account/auth/start?kc_idp_hint=evil')).headers.get('location')).searchParams.has('kc_idp_hint'),false));
 check(()=>assert.equal(a.begin(req(),'evil').status,400));
 check(()=>assert.equal(a.begin(req(origin+'/account/auth/google','school.eleeveon.com'),'google').status,403));
 check(()=>assert.equal(a.begin(req(origin+'/account/auth/google','eleeveon.com','https://evil.example'),'google').status,403));
 process.env.ELEEVEON_GOOGLE_ACCOUNTS_ENABLED='false';
 check(()=>assert.equal(a.begin(req(),'google').status,503));
 check(()=>assert.equal(a.begin(req()).status,303));
 process.env.ELEEVEON_WEB_ACCOUNTS_ENABLED='false';
 check(()=>assert.equal(a.begin(req(),'google').status,503));
 process.env.ELEEVEON_WEB_ACCOUNTS_ENABLED='true';process.env.ELEEVEON_GOOGLE_ACCOUNTS_ENABLED='true';
 const values={[a.FLOW_COOKIE]:cookie.value};
 const good=origin+'/account/auth/callback?state='+encodeURIComponent(f.state)+'&code=test-code';
 let calls=[];
 const oldFetch=global.fetch;
 try {
  global.fetch=async(url,opts)=>{calls.push({url,opts});return new Response(JSON.stringify(calls.length===1?{access_token:'test-access-token'}:{schemaVersion:1,accountId:'50c1ae43-01b4-4a2e-a8b7-37ba751c2b09',expiresAt:Math.floor(Date.now()/1000)+120}),{status:200});};
  const bad=await a.complete(req(good.replace(f.state,'wrong'),'eleeveon.com',origin,values));
  check(()=>assert.equal(new URL(bad.headers.get('location')).searchParams.get('status'),'signin-failed'));
  check(()=>assert.equal(calls.length,0));
  const done=await a.complete(req(good,'eleeveon.com',origin,values));
  check(()=>assert.equal(calls.length,2));
  check(()=>assert.equal(calls[0].url,issuer+'/protocol/openid-connect/token'));
  check(()=>assert.equal(calls[0].opts.body.get('code_verifier'),f.verifier));
  check(()=>assert.equal(calls[1].url,api+'/v1/account/web-session'));
  check(()=>assert.equal(calls[1].opts.headers.Authorization,'Bearer test-access-token'));
  check(()=>assert.equal(done.values[a.FLOW_COOKIE].opts.maxAge,0));
  const session=c.unseal(done.values[a.SESSION_COOKIE].value,key);
  check(()=>assert.equal(session.accountId,'50c1ae43-01b4-4a2e-a8b7-37ba751c2b09'));
  check(()=>assert.equal(Object.hasOwn(session,'access_token'),false));
  check(()=>assert.equal(done.values[a.SESSION_COOKIE].opts.secure,true));
  calls=[];
  const cancelled=await a.complete(req(origin+'/account/auth/callback?error=access_denied&state='+f.state,'eleeveon.com',origin,values));
  check(()=>assert.equal(calls.length,0));
  check(()=>assert.equal(new URL(cancelled.headers.get('location')).searchParams.get('status'),'signin-failed'));
 }finally{global.fetch=oldFetch;}
 console.log(`${n} Google broker / account flow assertions passed (mocked upstream).`);
}
main().catch(err=>{console.error(err);process.exitCode=1;});
