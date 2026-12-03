import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {validateReading} from '../scripts/validate-reading.mjs';
import {root,next,fixture,sandbox,run,bytes} from './import-harness.mjs';
test('old v1 and new v2 preview, sequential append, duplicate protection, original bytes preserved',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp); assert.equal(run(tmp,fixture(1),false).status,0);assert.deepEqual(bytes(tmp),before);
    assert.equal(run(tmp,fixture(1)).status,0); const first=bytes(tmp);
    for(let i=0;i<4;i++)assert.ok(first[i].startsWith(before[i]));
    assert.notEqual(run(tmp,fixture(1)).status,0);assert.deepEqual(bytes(tmp),first);
    const v2=fixture(2,next+1); assert.equal(run(tmp,v2).status,0);
    const c=vm.createContext({});vm.runInContext(bytes(tmp)[0],c);
    assert.equal(vm.runInContext('articles.at(-1).reading.umbra[1].extension',c),true);
    assert.equal(vm.runInContext(`archivedArticles[${next+1}]`,c),v2.article.body);
  });
});
test('invalid alignment, extension collision, IDs, missing body, source and sequence cannot modify files',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp);
    const changes=[p=>p.article.reading.umbra.reverse(),p=>p.article.reading.umbra[1].id='p1',p=>p.article.reading.lumen[0].id='<bad>',p=>delete p.article.body,p=>p.words[0].source=1,p=>p.articleNumber=p.article.n=next+2,p=>p.words[0].paragraphIds=['missing'],p=>delete p.article.reading];
    // All semantic validation failures are checked before data writes.
    for(const mutate of changes){const p=fixture();mutate(p);const r=run(tmp,p);assert.notEqual(r.status,0,r.stdout);assert.deepEqual(bytes(tmp),before);}
  });
});
test('paragraph validator accepts extensions and rejects dropped or duplicate cores',()=>{
  const r=fixture().article.reading;assert.equal(validateReading(r).size,3);
  assert.throws(()=>validateReading({...r,umbra:r.umbra.slice(1)}),/core/);
  assert.throws(()=>validateReading({...r,lumen:[...r.lumen,r.lumen[0]]}),/unique/);
});
test('write failures roll back every data byte and release lock; existing locks refuse writes',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp),lock=path.join(tmp,'data/.import.lock');
    fs.writeFileSync(lock,'test lock');assert.notEqual(run(tmp,fixture()).status,0);assert.deepEqual(bytes(tmp),before);fs.unlinkSync(lock);
    const script=path.join(tmp,'scripts/import-daily.mjs');
    fs.writeFileSync(script,fs.readFileSync(script,'utf8').replace('for(const p of files)fs.writeFileSync(path.join(root,p),candidate[p]);',"for(const [i,p] of files.entries()){if(i===2)throw new Error('TEST ONLY disk failure');fs.writeFileSync(path.join(root,p),candidate[p]);}"));
    const r=run(tmp,fixture());assert.notEqual(r.status,0);assert.match(r.stderr,/rolled back/);assert.deepEqual(bytes(tmp),before);assert.equal(fs.existsSync(lock),false);
  });
});
test('preview and write reject duplicates within a pack before modifying data',()=>{
  sandbox(tmp=>{
    const before=bytes(tmp),p=fixture();p.speaking.push(p.speaking[0]);
    for(const write of [false,true]){assert.notEqual(run(tmp,p,write).status,0);assert.deepEqual(bytes(tmp),before);}
  });
});
