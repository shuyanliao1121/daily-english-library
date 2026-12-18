import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const baseContext=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'data/articles.js'),'utf8'),baseContext);
export const next=vm.runInContext('Math.max(...articles.map(a=>a.n))+1',baseContext);
export function fixture(version=2,n=next) {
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
export function sandbox(fn){
  const tmp=fs.mkdtempSync(path.join(root,'.import-test-'));
  try{for(const p of ['data','scripts','schema'])fs.cpSync(path.join(root,p),path.join(tmp,p),{recursive:true});fn(tmp);}finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
export function run(tmp,p,write=true){fs.writeFileSync(path.join(tmp,'pack.json'),JSON.stringify(p));return spawnSync(process.execPath,['scripts/import-daily.mjs','pack.json',...(write?['--write']:[])],{cwd:tmp,encoding:'utf8'});}
export function bytes(tmp){return ['articles','words','speaking','expressions'].map(p=>fs.readFileSync(path.join(tmp,`data/${p}.js`),'utf8'));}
