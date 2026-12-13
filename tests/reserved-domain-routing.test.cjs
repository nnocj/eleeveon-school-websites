const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function load(file, deps={}) {
  const code=fs.readFileSync(path.resolve(root,file),'utf8');
  const compiled=ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,experimentalDecorators:true},reportDiagnostics:true});
  assert.equal(compiled.diagnostics.filter(d=>d.category===ts.DiagnosticCategory.Error).length,0,file);
  const module={exports:{}};
  vm.runInNewContext(compiled.outputText,{module,exports:module.exports,require:(n)=>{if(n in deps)return deps[n];throw Error('unexpected module '+n)},URL,process:{env:{}}});
  return module.exports;
}
const policy=load('lib/eleeveon/reserved-hosts.ts');
const expected=['www','api','schools','learn','downloads','account','accounts','hub','studio','engine','worlds','zevotu','earth','rewire','websites','products','applications','developers','docs','support','status','admin','auth','mail','smtp','imap','pop','ftp','cdn','assets','static','media','services','billing','shop','store','releases','updates','dashboard','login','about','contact'];
test('all 42 protected names blocked, including case and whitespace',()=>{
  assert.deepEqual(Array.from(policy.RESERVED_SUBDOMAINS),expected);
  for(const n of expected)for(const v of [n,n.toUpperCase(),' '+n+' '])assert.equal(policy.isSchoolSlug(v),false,v);
});
test('school labels and DNS boundaries',()=>{
  for(const n of ['joeracle','united-star','a','1','a'.repeat(63),'API-academy'])assert.equal(policy.isSchoolSlug(n),true,n);
  for(const n of ['',null,42,'a'.repeat(64),'-school','school-','school.example','api.eleeveon.com','a_b','a/b','école'])assert.equal(policy.isSchoolSlug(n),false,String(n));
});
test('custom domains cannot claim any Eleeveon-owned hostname',()=>{
  for(const n of ['eleeveon.com','API.ELEEVEON.COM.','some-school.eleeveon.com','nested.school.eleeveon.com'])assert.ok(policy.websiteDomainError('joeracle',n));
  for(const n of ['','example.edu.gh','not-eleeveon.com','eleeveon.com.example.org'])assert.equal(policy.websiteDomainError('joeracle',n),null);
});
class NextResponse {
  constructor(body,options){this.kind='response';this.status=options.status;}
  static next(){return {kind:'next'}}
  static redirect(url,status){return {kind:'redirect',url:String(url),status}}
  static rewrite(url){return {kind:'rewrite',url:String(url)}}
}
const {proxy}=load('proxy.ts',{'next/server':{NextResponse},'./lib/eleeveon/reserved-hosts':policy});
function request(host,p='/') {
 const url=new URL('https://'+host+p);url.clone=()=>new URL(url);
 return proxy({headers:{get:()=>host},nextUrl:url});
}
test('corporate root, www and deployment preview retained',()=>{
 for(const host of ['eleeveon.com','www.eleeveon.com','eleeveon-school-websites.vercel.app','localhost:3000'])assert.equal(request(host,'/about').kind,'next');
});
test('legacy websites redirect preserves query',()=>{
 const result=request('websites.eleeveon.com','/?students=200');
 assert.equal(result.status,308);assert.equal(result.url,'https://eleeveon.com/schools/websites?students=200');
});
test('reserved service domains and nested names cannot render a school',()=>{
 for(const host of ['api.eleeveon.com','ACCOUNTS.eleeveon.com','downloads.eleeveon.com.','foo.bar.eleeveon.com'])assert.equal(request(host).status,404,host);
});
test('school route and query retained; assets bypass rewrite',()=>{
 assert.equal(request('joeracle.eleeveon.com','/news?x=1').url,'https://joeracle.eleeveon.com/sites/joeracle/news?x=1');
 assert.equal(request('joeracle.eleeveon.com').url,'https://joeracle.eleeveon.com/sites/joeracle');
 for(const p of ['/_next/static/foo.js','/api/public','/favicon.ico','/sites/joeracle/news'])assert.equal(request('joeracle.eleeveon.com',p).kind,'next');
});
