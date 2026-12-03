import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import {validatePackStructure} from '../scripts/validate-pack.mjs';
import {root,next,fixture,sandbox,run,bytes} from './import-harness.mjs';

// Compile the published file independently, as an editor/external consumer would.
const schema=JSON.parse(fs.readFileSync(path.join(root,'schema/daily-import-v1.schema.json'),'utf8'));
const accepts=new Ajv2020({strict:true,allErrors:true}).compile(schema);
function checkStructure(pack,expected,label){
  assert.equal(accepts(pack),expected,'published schema: '+label);
  const original=JSON.stringify(pack);
  if(expected)assert.doesNotThrow(()=>validatePackStructure(pack),label);
  else assert.throws(()=>validatePackStructure(pack),/Schema validation failed/,label);
  assert.equal(JSON.stringify(pack),original,'validator mutated pack: '+label);
}
function versions(fn){for(const v of [1,2])sandbox(tmp=>fn(v,tmp));}
test('Schema and CLI accept valid v1/v2 packs, optional fields and compatible metadata',()=>{
  versions((v,tmp)=>{
    const cases=[
      ['base',()=>{}],
      ['empty optional collections',p=>{p.words=[];p.expressions=[];p.article.themes=[];p.speaking[0].expressions=[];}],
      ['additional metadata',p=>{p.editorialNote='TEST ONLY';p.article.editorialNote='TEST ONLY';p.words[0].editorialNote='TEST ONLY';}],
      ['dual reading in either version',p=>{p.article.reading=fixture(2).article.reading;}],
      ['expression meaning',p=>{p.expressions[0].meaningZh='测试释义';}]
    ];
    const before=bytes(tmp);
    for(const [name,mutate] of cases){const p=fixture(v);mutate(p);checkStructure(p,true,name);const result=run(tmp,p,false);assert.equal(result.status,0,result.stderr);assert.deepEqual(bytes(tmp),before);}
  });
});
test('Schema and CLI consistently reject missing fields, null objects, wrong types and bounds',()=>{
  versions((v,tmp)=>{
    const cases=[
      ['null pack',()=>null],['array pack',()=>[]],['unsupported version',p=>{p.version=3;}],
      ['null article',p=>{p.article=null;}],['array article',p=>{p.article=[];}],
      ['zero number',p=>{p.articleNumber=p.article.n=0;}],['fractional number',p=>{p.articleNumber=p.article.n=1.5;}],
      ['numeric source string',p=>{p.words[0].source=String(next);}],['negative Speaking source',p=>{p.speaking[0].source=-1;}],
      ['themes is string',p=>{p.article.themes='Test';}],['blank theme',p=>{p.article.themes=[' \t'];}],
      ['blank body',p=>{p.article.body=' \n';}],['summary is number',p=>{p.article.summaryZh=42;}],
      ['words is object',p=>{p.words={};}],['null word',p=>{p.words=[null];}],['invalid word type',p=>{p.words[0].type='other';}],
      ['empty Speaking',p=>{p.speaking=[];}],['null Speaking',p=>{p.speaking=[null];}],['blank response',p=>{p.speaking[0].response='\t';}],
      ['invalid expressions collection',p=>{p.expressions=null;}],['null expression',p=>{p.expressions=[null];}],['empty optional meaning',p=>{p.expressions[0].meaningZh='';}],
      ['null optional reading',p=>{p.article.reading=null;}],['array reading',p=>{p.article.reading=[];}]
    ];
    // Exercise every required structural field, including nested records.
    for(const key of schema.required)cases.push(['missing '+key,p=>{delete p[key];}]);
    for(const key of schema.properties.article.required)cases.push(['missing article.'+key,p=>{delete p.article[key];}]);
    for(const collection of ['words','speaking','expressions'])for(const key of schema.properties[collection].items.required)cases.push(['missing '+collection+'.'+key,p=>{delete p[collection][0][key];}]);
    const before=bytes(tmp);
    for(const [name,mutate] of cases){let p=fixture(v);const changed=mutate(p);if(changed!==undefined)p=changed;checkStructure(p,false,name);const result=run(tmp,p,false);assert.notEqual(result.status,0,name);assert.match(result.stderr,/Schema validation failed/,name);assert.deepEqual(bytes(tmp),before);}
  });
});
test('dual paragraph structure and optional vocabulary references obey the same Schema in v1/v2',()=>{
  versions((v,tmp)=>{
    const cases=[
      p=>{p.article.reading.lumen=[];},p=>{p.article.reading.umbra=[];},
      p=>{p.article.reading.lumen=[null];},p=>{p.article.reading.umbra[0].id='<bad>';},
      p=>{delete p.article.reading.lumen[0].text;},p=>{p.article.reading.umbra[0].text=' ';},
      p=>{p.article.reading.lumen[0].extension=false;},p=>{p.article.reading.lumen[0].extension=true;},
      p=>{p.article.reading.umbra[1].extension='true';},p=>{p.words[0].paragraphIds='p1';},
      p=>{p.words[0].paragraphIds=[1];},p=>{p.words[0].paragraphIds=['p1','p1'];},p=>{p.words[0].paragraphIds=['<bad>'];}
    ];
    const before=bytes(tmp);
    for(const mutate of cases){const p=fixture(2);p.version=v;mutate(p);checkStructure(p,false,'dual structure');const r=run(tmp,p,false);assert.notEqual(r.status,0);assert.match(r.stderr,/Schema validation failed/);assert.deepEqual(bytes(tmp),before);}
    const p=fixture(2);p.version=v;p.article.reading.umbra[0].extension=false;checkStructure(p,true,'explicit Umbra core');assert.equal(run(tmp,p,false).status,0);
  });
});
test('v2 requires reading; v1 may omit it but supplied dual data is fully validated',()=>{
  const p=fixture(1);checkStructure(p,true,'legacy v1');p.version=2;checkStructure(p,false,'v2 reading required');
  for(const version of [1,2]){const q=fixture(2);q.version=version;delete q.article.reading.umbra;checkStructure(q,false,'missing Umbra');}
});
test('semantic defects intentionally pass Schema and are rejected by CLI before any write',()=>{
  versions((version,tmp)=>{
    const changes=[
      p=>{p.article.n++;},p=>{p.articleNumber=p.article.n=next+1;for(const key of ['words','speaking','expressions'])for(const x of p[key])x.source=next+1;},
      p=>{p.words[0].source=1;},p=>{p.speaking[0].source=1;},p=>{p.expressions[0].source=1;},
      p=>{p.article.reading.umbra.reverse();},p=>{p.article.reading.lumen.push(p.article.reading.lumen[0]);},
      p=>{p.article.reading.umbra[1].id='p1';},p=>{p.words[0].paragraphIds=['missing'];},
      p=>{p.speaking.push(p.speaking[0]);}
    ];
    const before=bytes(tmp);
    for(const mutate of changes){const p=fixture(2);p.version=version;mutate(p);checkStructure(p,true,'semantic only');for(const write of [false,true]){const r=run(tmp,p,write);assert.notEqual(r.status,0);assert.doesNotMatch(r.stderr,/Schema validation failed/);assert.deepEqual(bytes(tmp),before);assert.equal(fs.existsSync(path.join(tmp,'data/.import.lock')),false);}}
  });
});
test('all existing import packs continue to pass the published Schema',()=>{
  for(const name of fs.readdirSync(path.join(root,'imports')).filter(x=>/^daily-.*\.json$/.test(x)))checkStructure(JSON.parse(fs.readFileSync(path.join(root,'imports',name),'utf8')),true,name);
});
