import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
import * as baseFixture from './fixture-62.mjs';
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'data/articles.js'),'utf8'),ctx);
export const nextNumber=vm.runInContext('Math.max(...articles.map(a=>a.n))+1',ctx);
export const fixture={...baseFixture,article:{...baseFixture.article,n:nextNumber},word:{...baseFixture.word,src:'#'+nextNumber},speaking:{...baseFixture.speaking,src:'#'+nextNumber}};
const updates={
 'data/articles.js':`\n// TEST ONLY — Article 62\narticles.push(${JSON.stringify(fixture.article)});\narchivedArticles[${nextNumber}]=${JSON.stringify(fixture.body)};\narchivedSummaries[${nextNumber}]=${JSON.stringify(fixture.summary)};\n`,
 'data/words.js':`\n// TEST ONLY — Article 62\nwords.push(${JSON.stringify(fixture.word)});\n`,
 'data/speaking.js':`\n// TEST ONLY — Article 62\nspeakingCards.push(${JSON.stringify(fixture.speaking)});\n`
};
export function createIncrementalCopy(destination){
 fs.mkdirSync(destination,{recursive:true});
 for(const p of ['index.html','css','js','data','editorial'])fs.cpSync(path.join(root,p),path.join(destination,p),{recursive:true});
 for(const [p,text] of Object.entries(updates))fs.appendFileSync(path.join(destination,p),text);
 return destination;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 if(!process.argv[2])throw new Error('Provide a new destination outside the project');
 const target=path.resolve(process.argv[2]);
 if(fs.existsSync(target)||target.startsWith(root+path.sep))throw new Error('Destination must be a new directory outside the project');
 createIncrementalCopy(target);console.log('Created test copy: '+target);
}
