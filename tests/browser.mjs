// Real Edge/Chromium via CDP, no npm dependencies. Test-only article exists only
// in the HTTP fixture route; production data and import directories are untouched.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const edge=process.env.EDGE_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'del-v7-edge-'));
const artifact=process.env.DEL_ARTIFACT_DIR||path.join(root,'tests/artifacts');fs.mkdirSync(artifact,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const long='TEST ONLY cognitive load matters and attention is limited. A concrete plan helps us choose where to begin. '.repeat(12);
const reading={lumen:Array.from({length:8},(_,i)=>({id:'p'+i,text:long})),umbra:Array.from({length:8},(_,i)=>[{id:'p'+i,text:long.repeat(2)},...(i===3?[{id:'extra',text:'TEST ONLY deeper analysis. '+long,extension:true}]:[])]).flat()};
const fixture=`articles.push({n:Math.max(...articles.map(a=>a.n))+1,title:'TEST ONLY dual reading',cat:'Test',framework:'Test',idea:'TEST ONLY',reading:${JSON.stringify(reading)}});archivedArticles[articles.at(-1).n]='TEST ONLY original';archivedSummaries[articles.at(-1).n]='测试专用概要';`;
const server=http.createServer((req,res)=>{
 const route=new URL(req.url,'http://localhost').pathname;
 if(route==='/test-fixture.js'){res.setHeader('Content-Type','text/javascript');res.end(fixture);return;}
 const target=path.resolve(root,'.'+(route==='/'?'/index.html':route));
 if(!target.startsWith(root+path.sep)||!fs.existsSync(target)){res.statusCode=404;res.end();return;}
 let body=fs.readFileSync(target);
 if(route==='/'||route==='/index.html')body=body.toString().replace('<script defer src="./js/app.js">','<script defer src="/test-fixture.js"></script><script defer src="./js/app.js">');
 res.setHeader('Content-Type',target.endsWith('.js')?'text/javascript':target.endsWith('.css')?'text/css':'text/html');res.end(body);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url=`http://127.0.0.1:${server.address().port}/`;
const child=spawn(edge,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
let ws,id=0,useTouch=false;const pending=new Map(),errors=[],checks=[];
function call(method,params={}){return new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(new Error('CDP timeout '+method));},20000);pending.set(n,{resolve:v=>{clearTimeout(timer);resolve(v);},reject});ws.send(JSON.stringify({id:n,method,params}));});}
async function evaluate(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
async function waitFor(expression){for(let i=0;i<80;i++){if(await evaluate(expression))return;await sleep(75);}throw new Error('waitFor '+expression);}
async function click(selector){const rect=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});let r=e.getBoundingClientRect();if(r.y<0||r.bottom>innerHeight){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect();}return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);if(useTouch){await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[rect]});await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else{await call('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...rect});await call('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...rect});}}
async function key(name,shift=false){
 const info={Tab:['Tab','Tab',9],Enter:['Enter','Enter',13],Space:[' ','Space',32],Escape:['Escape','Escape',27]}[name];
 for(const type of ['keyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,key:info[0],code:info[1],windowsVirtualKeyCode:info[2],nativeVirtualKeyCode:info[2],modifiers:shift?8:0,...(type==='keyDown'&&['Enter','Space'].includes(name)?{text:name==='Enter'?'\r':' ',unmodifiedText:name==='Enter'?'\r':' '}:{})});
}
async function keyboardLookup(name){
 await evaluate(`(()=>{const modes=[...document.querySelectorAll('[data-action="mode"]')];const before=modes.at(-1)||document.querySelector('[data-action="lookup-query"]');before.focus({preventScroll:true});})()`);
 await key('Tab');
 await check(name+' Tab reaches first body word',"document.activeElement===document.querySelector('.articleBody .lookupToken')&&document.activeElement.tabIndex===0");
 await evaluate("window.__wordTrigger=document.activeElement;window.__readerScroll=document.querySelector('#reader').scrollTop;");
 await key('Enter');
 await check(name+' Enter opens lookup and focuses close',"!document.querySelector('#lookup').classList.contains('hidden')&&document.activeElement===document.querySelector('#lookup>button')");
 await key('Escape');
 await check(name+' Escape restores original word and keyboard focus indicator',"document.activeElement===__wordTrigger&&document.querySelector('#lookup').classList.contains('hidden')&&getComputedStyle(__wordTrigger).outlineStyle!=='none'");
 if(name.endsWith(' lumen'))fs.writeFileSync(path.join(artifact,name.split(' ')[0]+'-keyboard.png'),Buffer.from((await call('Page.captureScreenshot',{format:'png'})).data,'base64'));
 await key('Space');
 await check(name+' Space opens lookup without scrolling reader',"!document.querySelector('#lookup').classList.contains('hidden')&&Math.abs(document.querySelector('#reader').scrollTop-__readerScroll)<4");
 await key('Escape');await key('Tab');
 await check(name+' Tab continues to next word',"document.activeElement!==__wordTrigger&&document.activeElement.matches('.lookupToken')");
 await key('Tab',true);
 await check(name+' Shift Tab returns to original word',"document.activeElement===__wordTrigger");
 const knownIndex=await evaluate(`(()=>{const tokens=[...document.querySelectorAll('.articleBody .lookupToken')];window.__knownWord=tokens.find(b=>dictionary().some(w=>w.w.toLowerCase()===b.dataset.word.toLowerCase()));return tokens.indexOf(__knownWord);})()`);
 assert.ok(knownIndex>=0&&knownIndex<1000,'test body has a known vocabulary entry');
 for(let i=0;i<knownIndex;i++)await key('Tab');
 await key('Enter');
 await check(name+' keyboard lookup shows existing definition',"document.querySelector('#lookupContent').textContent.includes(dictionary().find(w=>w.w.toLowerCase()===__knownWord.dataset.word.toLowerCase()).zh)&&!document.querySelector('#lookup').classList.contains('hidden')");
 await key('Escape');

 // Restore the toolbar for the original pointer/touch checks that follow.
 await evaluate("document.querySelector('#closeReader').focus({preventScroll:true});");
}
async function type(selector,value){await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});e.value=${JSON.stringify(value)};e.dispatchEvent(new Event('input',{bubbles:true}));})()`);}
async function check(name,expression){const ok=await evaluate(expression);if(!ok)console.log('DIAGNOSTIC',await evaluate("JSON.stringify({position:typeof capturePosition==='function'?capturePosition():null,stored:typeof currentArticle!=='undefined'?progress[currentArticle]:null,before:window.__position,active:document.activeElement?.outerHTML,popupHidden:document.querySelector('#lookup')?.className})"));if(!ok)console.log('RUNTIME ERRORS',JSON.stringify(errors));assert.ok(ok,name);checks.push(name);console.log('PASS '+name);}
try{
 const active=path.join(profile,'DevToolsActivePort');
 for(let i=0;i<120&&!fs.existsSync(active);i++)await sleep(100);
 if(!fs.existsSync(active))throw new Error('Edge did not expose CDP');
 const port=fs.readFileSync(active,'utf8').split('\n')[0];const tabs=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p?.reject(new Error(JSON.stringify(m.error))):p?.resolve(m.result);}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params);};
 await call('Runtime.enable');await call('Page.enable');
 for(const [name,width,height,mobile] of [['desktop',1280,900,false],['mobile',390,844,true]]){
  useTouch=mobile;await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
  await call('Page.navigate',{url});await waitFor("typeof articles!=='undefined'&&document.querySelectorAll('#articleList .card').length===articles.length-15");
  await evaluate("localStorage.clear();localStorage.setItem('del-saved','{\"proxy\":true,\"old-word\":true}');localStorage.setItem('del-saved-articles','{\"2\":true,\"999\":true}');localStorage.setItem('del-word-states','{\"proxy\":\"known\"}');");
  await call('Page.reload');await waitFor("typeof articles!=='undefined'&&document.querySelectorAll('#articleList .card').length===articles.length-15");
  await evaluate("setTheme('light')");
  fs.writeFileSync(path.join(artifact,name+'-read.png'),Buffer.from((await call('Page.captureScreenshot',{format:'png'})).data,'base64'));
  await check(name+' no page overflow',"document.documentElement.scrollWidth<=innerWidth");
  await check(name+' 61 history readers and exact body/summary text',`(()=>{for(const a of articles.filter(a=>a.n<=61)){openArticle(a.n,{legacy:true});const r=document.querySelector('#readerContent');if(a.n===1){if(!r.textContent.includes('还没有找到'))return false;}else{const d=document.createElement('div');d.innerHTML=formatArticleBody(archivedArticles[a.n]);if(r.querySelector('.articleBody').textContent!==d.textContent)return false;if(!r.textContent.includes(archivedSummaries[a.n]))return false;}if(r.querySelector('[data-action="mode"]'))return false;closeArticle();}return true;})()`);
  await evaluate(`localStorage.setItem('del-saved-articles',JSON.stringify({'2':true,'13':true,'33':true,'41':true,'999':true}));savedArticles=readStore('del-saved-articles');renderArticles();`);
  await click('#articleSavedFilter');
  await check(name+' historical favorites collapse by canonical number',`[...document.querySelectorAll('#articleList [data-action="article"]')].map(el=>el.dataset.number).join(',')==='23,3,2'&&JSON.parse(localStorage.getItem('del-saved-articles'))['33']===true`);
  await click('#articleSavedFilter');
  for(const [alias,canonical,title] of [[41,23,'The Cost of Choice'],[53,3,'The Language of Price'],[58,47,'The Productivity Paradox'],[51,11,'The Price of Convenience'],[28,16,'The Invisible Payment'],[38,24,'The Illusion of Free'],[27,4,'The Attention Market'],[44,21,'Following the Crowd'],[50,37,'The Limits of Trust'],[39,22,'What It Means to Be Richer'],[57,31,'The Price of Money']]){
   await type('#articleSearch','#'+alias);
   await check(name+' historical search #'+alias,`document.querySelectorAll('#articleList .card').length===1&&document.querySelector('#articleList h3').textContent===${JSON.stringify(title)}`);
   await evaluate(`location.hash='#article-${alias}/extension-1'`);
   await waitFor(`currentEdition?.n===${canonical}&&readerMode==='umbra'`);
   await check(name+' alias extension anchor #'+alias,`location.hash==='#article-${alias}/extension-1'&&(()=>{const r=document.querySelector('[data-paragraph="extension-1"]').getBoundingClientRect();return r.top>=0&&r.top<innerHeight;})()`);
   await click(`a[href="#article-${alias}/legacy"]`);
   await waitFor(`currentArticle===${alias}&&!currentEdition`);
   await check(name+' original source link #'+alias,`document.querySelector('#readerContent h2').textContent===articles.find(a=>a.n===${alias}).title&&document.querySelector('#readerContent').textContent.includes(archivedSummaries[${alias}])`);
   await click('#closeReader');
  }
  await evaluate("location.hash='#article-41/legacy-2'");await waitFor("currentArticle===41&&!currentEdition");
  await check(name+' original anchor remains resolvable',`(()=>{const r=document.querySelector('[data-paragraph="legacy-2"]').getBoundingClientRect();return r.top>=0&&r.top<innerHeight;})()`);
  await click('#closeReader');
  await type('#articleSearch','Why Index Funds');await check(name+' article search',"document.querySelectorAll('#articleList .card').length===1");
  await click('#articleList [data-action="article"]');await check(name+' old article favorite',"document.querySelector('#saveArticle').textContent==='★ Saved'");await evaluate("document.querySelector('#reader').scrollTop=600;savePosition();window.__legacy=capturePosition();");await click('#closeReader');await click('#articleList [data-action="article"]');await sleep(100);await check(name+' legacy reading position',"capturePosition().id===__legacy.id&&Math.abs(capturePosition().offset-__legacy.offset)<4");await keyboardLookup(name+' legacy');await click('#closeReader');
  await type('#articleSearch','TEST ONLY dual');await click('#articleList [data-action="article"]');await waitFor("article()?.title==='TEST ONLY dual reading'");
  await check(name+' default Lumen',"readerMode==='lumen'&&!document.querySelector('[data-paragraph=extra]')");
  for(const mode of ['lumen','umbra','compare']){await evaluate(`setReaderMode('${mode}')`);await keyboardLookup(name+' '+mode);}
  await evaluate("setReaderMode('lumen')");
  await click('[data-action="lookup"][data-word="attention"]');await check(name+' click dictionary',"!document.querySelector('#lookup').classList.contains('hidden')&&document.querySelector('#lookupContent').textContent.includes('attention')");await click('#lookup>button');
  await type('#lookupQuery','cognitive load');await click('[data-action="lookup-query"]');await click('#lookupContent [data-action="word-save"]');await check(name+' word favorite',"JSON.parse(localStorage.getItem('del-saved'))['cognitive load']===true");await click('#lookup>button');
  // Put p3 at a known viewport offset, then click the sticky mode control.
  await evaluate("document.querySelector('[data-paragraph=p3]').scrollIntoView();window.__before=capturePosition();");
  await click('[data-mode="umbra"]');await check(name+' Umbra extension',"!!document.querySelector('[data-paragraph=extra]')");
  await evaluate("document.querySelector('[data-paragraph=p3]').scrollIntoView();window.__before=capturePosition();setReaderMode('compare');");
  await check(name+' paragraph anchor across switch',"capturePosition().id===__before.id&&Math.abs(capturePosition().offset-__before.offset)<4");
  await evaluate("document.querySelector('[data-paragraph=extra]').scrollIntoView();setReaderMode('lumen');");
  await check(name+' extension falls back to preceding core',"capturePosition().id==='p3'");
  await evaluate("setReaderMode('compare')");
  await check(name+' core alignment and extra row',"document.querySelectorAll('.parallelRow').length===9&&document.querySelector('[data-paragraph=extra]').textContent.includes('拓展')");
  await evaluate("document.querySelector('[data-paragraph=p5]').scrollIntoView();savePosition();window.__position=capturePosition();");
  await click('#closeReader');await click('#articleList [data-action="article"]');await sleep(100);
  await check(name+' position after reopen',"capturePosition().id===__position.id&&Math.abs(capturePosition().offset-__position.offset)<4&&readerMode==='compare'");
  await call('Page.reload');await waitFor("typeof articles!=='undefined'&&document.querySelectorAll('#articleList .card').length===articles.length-15");await check(name+' new word favorite survives reload',"JSON.parse(localStorage.getItem('del-saved'))['cognitive load']===true");await type('#articleSearch','TEST ONLY dual');await click('#articleList [data-action="article"]');await sleep(100);
  await check(name+' position and mode after reload',"readerMode==='compare'&&capturePosition().id==='p5'");
  await check(name+' reader no horizontal overflow',"document.querySelector('#reader').scrollWidth<=innerWidth");
  await evaluate("setTheme('dark')");
  const shot=await call('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(artifact,name+'.png'),Buffer.from(shot.data,'base64'));
  await click('#closeReader');await click('.nav[data-id="library"]');await type('#wordSearch','proxy');await check(name+' Library word search',"document.querySelectorAll('#wordList .card').length>0");
  await click('[data-panel="ideas"]');await type('#speakingSearch','__none__');await check(name+' Speaking search empty',"document.querySelectorAll('#speakingList .card').length===0");await type('#speakingSearch','');await click('#reveal-0');await check(name+' Speaking reveal',"!document.querySelector('#answer-0').classList.contains('hidden')");
  await click('[data-panel="expressions"]');await type('#expressionSearch','__none__');await check(name+' Expressions search',"document.querySelectorAll('#exprList .card').length===0");
  await check(name+' legacy keys preserved',"JSON.parse(localStorage.getItem('del-saved'))['old-word']===true&&JSON.parse(localStorage.getItem('del-saved-articles'))['999']===true&&localStorage.getItem('del-word-states')==='{\"proxy\":\"known\"}'");
 }
 assert.equal(errors.length,0,'browser runtime errors');
 fs.writeFileSync(path.join(artifact,'results.json'),JSON.stringify({browser:await call('Browser.getVersion'),checks,errors},null,2));
 console.log(`${checks.length} real browser checks passed.`);
}finally{
 if(ws){try{await call('Browser.close');}catch{}ws.close();}
 child.kill();server.close();await sleep(500);
 // Only delete the explicitly created temporary profile, never a real user profile.
 if(profile.startsWith(path.join(os.tmpdir(),'del-v7-edge-'))){try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});}catch(e){console.warn('Temporary profile cleanup: '+e.message);}}
}
