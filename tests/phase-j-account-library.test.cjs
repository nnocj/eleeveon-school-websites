const fs=require('node:fs'),path=require('node:path'),ts=require('typescript'),assert=require('node:assert/strict'),test=require('node:test'),os=require('node:os');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'phase-j-library-'));
process.on('exit',()=>fs.rmSync(tmp,{recursive:true,force:true}));
for(const name of ['account-library','account-crypto']){
 const src=fs.readFileSync(path.join(__dirname,'../lib/eleeveon',name+'.ts'),'utf8');
 fs.writeFileSync(path.join(tmp,name+'.js'),ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText);
}
const l=require(path.join(tmp,'account-library.js')), c=require(path.join(tmp,'account-crypto.js'));
const good={schemaVersion:1,products:l.PRODUCT_IDS.map(productId=>({productId,status:'not-granted'})),activeDevices:2,revokedDevices:1,commerce:'unavailable'};
test('accepts exact bounded snapshot',()=>assert.equal(l.validLibrary(good),true));
test('rejects fabricated commercial state',()=>assert.equal(l.validLibrary({...good,commerce:'paid'}),false));
test('rejects extra identity data',()=>assert.equal(l.validLibrary({...good,email:'a@b.com'}),false));
test('rejects wrong product, duplicate or missing product',()=>{
 for(const products of [good.products.slice(1),[good.products[0],good.products[0],good.products[2]],good.products.map(p=>({...p,productId:'unknown'}))])assert.equal(l.validLibrary({...good,products}),false);
});
test('rejects negative or fractional device counts',()=>{for(const activeDevices of [-1,1.2,Infinity])assert.equal(l.validLibrary({...good,activeDevices}),false);});
test('signed session fits cookie and rejects tampering',()=>{
 const key='a'.repeat(64),s={accountId:'00000000-0000-4000-8000-000000000001',exp:1200,library:good};
 const token=c.seal(s,key);assert.ok(token.length<1000);assert.deepEqual(c.unseal(token,key),s);assert.equal(c.unseal(token,'b'.repeat(64)),null);
});
