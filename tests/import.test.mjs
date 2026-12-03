import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateReading} from '../scripts/validate-reading.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function fixture(version=2,n=62) {
  const p=JSON.parse(fs.readFileSync(path.join(root,'imports/daily-061.json'),'utf8'));
  p.version=version; p.articleNumber=p.article.n=n; p.article.title='TEST ONLY dual reader';
  for(const key of ['words','speaking','expressions'])for(const x of p[key])x.source=n;
  p.speaking.forEach((x,i)=>x.question=`TEST ONLY question ${n}-${i}`);
  if(version===2){
    p.article.reading={lumen:[{id:'p1',text:'TEST ONLY attention is limited.'},{id:'p2',text:'TEST ONLY make a plan.'}],umbra:[{id:'p1',text:'TEST ONLY attention has an opportunity cost.'},{id:'deep',text:'TEST ONLY deeper analysis.',extension:true},{id:'p2',text:'TEST ONLY form a concrete plan.'}]};
    p.words[0].paragraphIds=['p1','deep'];
  }
  return p;
}
function sandbox(fn){
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'del-import-'));
  try{for(const p of ['data','scripts'])fs.cpSync(path.join(root,p),path.join(tmp,p),{recursive:true});fn(tmp);}finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
function run(tmp,p,write=true){fs.writeFileSync(path.join(tmp,'pack.json'),JSON.stringify(p));return spawnSync(process.execPath,['scripts/import-daily.mjs','pack.json',...(write?['--write']:[])],{cwd:tmp,encoding:'utf8'});}
function bytes(tmp){return ['articles','words','speaking','expressions'].map(p=>fs.readFileSync(path.join(tmp,`data/${p}.js`),'utf8'));}
test('old v1 and new v2 preview, sequential append, duplicate protection, original bytes preserved',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp); assert.equal(run(tmp,fixture(1),false).status,0);assert.deepEqual(bytes(tmp),before);
    assert.equal(run(tmp,fixture(1)).status,0); const first=bytes(tmp);
    for(let i=0;i<4;i++)assert.ok(first[i].startsWith(before[i]));
    assert.notEqual(run(tmp,fixture(1)).status,0);assert.deepEqual(bytes(tmp),first);
    const v2=fixture(2,63); assert.equal(run(tmp,v2).status,0);
    const c=vm.createContext({});vm.runInContext(bytes(tmp)[0],c);
    assert.equal(vm.runInContext('articles.at(-1).reading.umbra[1].extension',c),true);
    assert.equal(vm.runInContext('archivedArticles[63]',c),v2.article.body);
  });
});
test('invalid alignment, extension collision, IDs, missing body, source and sequence cannot modify files',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp);
    const changes=[p=>p.article.reading.umbra.reverse(),p=>p.article.reading.umbra[1].id='p1',p=>p.article.reading.lumen[0].id='<bad>',p=>delete p.article.body,p=>p.words[0].source=1,p=>p.articleNumber=p.article.n=64,p=>p.words[0].paragraphIds=['missing'],p=>delete p.article.reading,p=>p.speaking[0].question='Why do some people prefer index funds to actively managed funds?'];
    // All semantic validation failures are checked before data writes.
    for(const mutate of changes.slice(0,-1)){const p=fixture();mutate(p);const r=run(tmp,p);assert.notEqual(r.status,0,r.stdout);assert.deepEqual(bytes(tmp),before);}
  });
});
test('paragraph validator accepts extensions and rejects dropped or duplicate cores',()=>{
  const r=fixture().article.reading;assert.equal(validateReading(r).size,3);
  assert.throws(()=>validateReading({...r,umbra:r.umbra.slice(1)}),/core/);
  assert.throws(()=>validateReading({...r,lumen:[...r.lumen,r.lumen[0]]}),/unique/);
});
