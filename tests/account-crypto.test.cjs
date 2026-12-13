
const fs=require('fs'),path=require('path'),ts=require('typescript'),assert=require('node:assert/strict'),os=require('node:os');
const src=path.join(__dirname,'../lib/eleeveon/account-crypto.ts');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'eleeveon-account-test-'));
const dest=path.join(tmp,'crypto.cjs');fs.writeFileSync(dest,ts.transpileModule(fs.readFileSync(src,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText);
process.on('exit',()=>fs.rmSync(tmp,{recursive:true,force:true}));
const c=require(dest),key='a'.repeat(64), now=1000;
let n=0;function check(fn){fn();n++}
check(()=>assert.equal(c.challenge('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk'),'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM'));
const f={state:c.randomToken(),verifier:c.randomToken(),exp:now+600};
check(()=>assert.deepEqual(c.unseal(c.seal(f,key),key),f));
check(()=>assert.equal(c.unseal(c.seal(f,key), 'b'.repeat(64)),null));
check(()=>assert.equal(c.unseal(c.seal(f,key)+'x',key),null));
check(()=>assert.equal(c.validFlow(f,f.state,now),true));
check(()=>assert.equal(c.validFlow(f,'wrong',now),false));
check(()=>assert.equal(c.validFlow(f,f.state,now+600),false));
check(()=>assert.equal(c.validFlow({...f,exp:now+601},f.state,now),false));
const s={accountId:'50c1ae43-01b4-4a2e-a8b7-37ba751c2b09',exp:now+300};
check(()=>assert.equal(c.validSession(s,now),true));
check(()=>assert.equal(c.validSession(s,now+300),false));
check(()=>assert.equal(c.validSession({...s,accountId:'someone@example.org'},now),false));
check(()=>assert.equal(c.validSession({...s,exp:now+301},now),false));
console.log(`${n} crypto/flow assertions passed.`);
