import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {root,createIncrementalCopy,fixture,nextNumber} from './incremental.mjs';
import {loadPage} from './dom-harness.mjs';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const baseline=JSON.parse(read('tests/v7-baseline.json'));
const digest=x=>crypto.createHash('sha256').update(x).digest('hex');
function data(p){return JSON.parse(p.run('JSON.stringify({articles,archivedArticles,archivedSummaries,words,speakingCards,expressions})'));}
test('external classic scripts and all historical data bytes preserved',()=>{
 const html=read('index.html'),p=loadPage(root);
 assert.doesNotMatch(html,/<style\b|<script(?![^>]*\bsrc=)|const (articles|words|speakingCards|expressions)/);
 assert.equal(p.scripts.length,7);
 for(const [file,baselineFile] of Object.entries(baseline))assert.equal(digest(Buffer.from(read(file).replace(/\r\n/g,'\n')).subarray(0,baselineFile.bytes)),baselineFile.sha256,file);
 assert.doesNotMatch(read('js/app.js'),/const (articles|words|speakingCards|expressions)\s*=/);
});
test('61 articles, 557 words, 86 Speaking Cards, 86 Expressions render',()=>{
 const p=loadPage(root),d=data(p);p.context.show('articles');assert.ok(!p.get('articles').classList.contains('hidden'));
 assert.equal(p.cards('articleList'),d.articles.length-15);assert.equal(p.cards('wordList'),p.run('lookupWords.length'));assert.equal(p.cards('speakingList'),d.speakingCards.length);assert.equal(p.cards('exprList'),d.expressions.length);assert.ok(d.articles.length>=61&&d.words.length>=557&&d.speakingCards.length>=86&&d.expressions.length>=86);
 assert.equal(p.get('articleCount').textContent,d.articles.length-15);assert.equal(p.get('wordCount').textContent,p.run('lookupWords.length'));assert.equal(p.get('speakingCount').textContent,d.speakingCards.length);
});
test('all 61 historical readers open; all 60 bodies and summaries retained; no invalid mode controls',()=>{
 const p=loadPage(root),d=data(p);let checked=0;
 for(const a of d.articles.filter(a=>a.n<=61)){p.context.openArticle(a.n,{legacy:true});assert.ok(!p.get('reader').classList.contains('hidden'));const html=p.get('readerContent').innerHTML;
  assert.doesNotMatch(html,/data-action="mode"/);
  if(a.n===1)assert.match(html,/还没有找到它的历史全文/);
  else {assert.ok(html.includes(p.context.legacyBody(d.archivedArticles[a.n])));assert.ok(html.includes(p.run(`esc(archivedSummaries[${a.n}])`)));checked++;}
  p.context.closeArticle();assert.ok(p.get('reader').classList.contains('hidden'));
 }assert.equal(checked,60);
});
test('article search, empty result, reset and saved filter',()=>{
 const p=loadPage(root);p.get('articleSearch').value='Why Index Funds';p.context.renderArticles();assert.equal(p.cards('articleList'),1);
 p.get('articleSearch').value='__no_match__';p.context.renderArticles();assert.equal(p.cards('articleList'),0);
 p.get('articleSearch').value='';p.context.renderArticles();assert.equal(p.cards('articleList'),data(p).articles.length-15);
 p.context.openArticle(61);p.context.toggleArticleSave();p.context.toggleArticleFilter();assert.equal(p.cards('articleList'),1);
});
test('legacy article and word favorites survive reload; retired mastery key is untouched',()=>{
 const storage=new Map([['del-saved-articles','{"2":true,"999":true}'],['del-saved','{"proxy":true,"old-unlisted-word":true}'],['del-word-states','{"proxy":"known"}']]);let p=loadPage(root,storage);
 p.context.openArticle(2);assert.equal(p.get('saveArticle').textContent,'★ Saved');p.context.openArticle(61);p.context.toggleArticleSave();p.context.toggleSave('new-word');
 p=loadPage(root,storage);p.context.openArticle(61);assert.equal(p.get('saveArticle').textContent,'★ Saved');p.context.toggleArticleSave();p.context.openArticle(2);assert.equal(p.get('saveArticle').textContent,'★ Saved');
 assert.equal(JSON.parse(storage.get('del-saved-articles'))[999],true);assert.equal(JSON.parse(storage.get('del-saved'))['old-unlisted-word'],true);assert.equal(storage.get('del-word-states'),'{"proxy":"known"}');
 assert.equal(typeof p.context.cycle,'undefined');assert.doesNotMatch(p.get('wordList').innerHTML,/onclick=['"]cycle|data-action="mastery"/);
});
test('word favorites, search, categories and current-article-first lookup',()=>{
 const storage=new Map();let p=loadPage(root,storage),d=data(p);p.context.toggleSave('proxy');p=loadPage(root,storage);
 p.context.setType('saved',p.filters()[1]);assert.ok(p.cards('wordList')>0);
 for(const t of ['vocab','academic','proper','all']){p.context.setType(t,p.filters()[1]);assert.equal(p.cards('wordList'),p.run(`lookupWords.filter(w=>${JSON.stringify(t)}==='all'||w.type===${JSON.stringify(t)}).length`));}
 p.get('wordSearch').value='proxy';p.context.renderWords();assert.ok(p.cards('wordList')>0);p.get('wordSearch').value='__none__';p.context.renderWords();assert.equal(p.cards('wordList'),0);
 p.context.openArticle(61);p.context.lookupWord('cognitive load');assert.match(p.get('lookupContent').innerHTML,/#61/);
 p.context.lookupWord('__missing__');assert.match(p.get('lookupContent').innerHTML,/暂无释义/);
});
test('Speaking reveal, category filters, Speaking and Expressions search',()=>{
 const p=loadPage(root),d=data(p);p.context.toggleAnswer(0);assert.ok(!p.get('answer-0').classList.contains('hidden'));p.context.toggleAnswer(0);assert.ok(p.get('answer-0').classList.contains('hidden'));
 for(const cat of ['Finance','Psychology','all']){p.context.setSpeakingType(cat,p.filters()[1]);assert.equal(p.cards('speakingList'),d.speakingCards.filter(c=>cat==='all'||c.cat===cat).length);}
 p.get('speakingSearch').value='__none__';p.context.renderSpeaking();assert.equal(p.cards('speakingList'),0);
 p.get('expressionSearch').value=d.expressions[0][0];p.context.renderExpr();assert.ok(p.cards('exprList')>0);
 p.get('expressionSearch').value='__none__';p.context.renderExpr();assert.equal(p.cards('exprList'),0);
});
test('dual modes default to Lumen, align core IDs, show Umbra extensions, remember mode',()=>{
 const p=loadPage(root),r={lumen:[{id:'p1',text:'TEST ONLY light'}],umbra:[{id:'p1',text:'TEST ONLY complex'},{id:'extra',text:'TEST ONLY expansion',extension:true}]};
 const inject=page=>page.run(`articles.push({n:9999,title:'TEST ONLY',cat:'Test',framework:'Test',idea:'Test',reading:${JSON.stringify(r)}})`);
 inject(p);p.context.openArticle(9999);assert.match(p.get('readerContent').innerHTML,/TEST.*ONLY.*light/);assert.doesNotMatch(p.get('readerContent').innerHTML,/data-paragraph="extra"/);
 p.context.setReaderMode('umbra');assert.match(p.get('readerContent').innerHTML,/data-paragraph="extra"/);
 p.context.setReaderMode('compare');assert.equal((p.get('readerContent').innerHTML.match(/data-paragraph="p1"/g)||[]).length,1);p.context.closeArticle();
 const q=loadPage(root,p.storage);inject(q);q.context.openArticle(9999);assert.equal(q.run('readerMode'),'compare');
});
test('content rendering escapes malicious tags, attributes and quoted data actions',()=>{
 const p=loadPage(root);const unsafe='<img src=x onerror=alert(1)><p onclick="alert(2)">safe</p><script>alert(3)</script>';
 const rendered=p.context.legacyBody(unsafe);assert.doesNotMatch(rendered,/<img|<script|<p onclick/);assert.match(rendered,/&lt;/);
 p.run('words.push({w:"\\\" onclick=evil()",zh:"<img src=x>",type:"vocab",ex:"<script>evil()</script>",src:"#61"})');p.context.renderWords();assert.doesNotMatch(p.get('wordList').innerHTML,/<img|<script/);
});
test('Auto/Light/Dark theme and Reading Lamp B remain',()=>{
 const storage=new Map();let p=loadPage(root,storage);
 for(const choice of ['light','dark','auto']){p.context.setTheme(choice);assert.equal(p.documentElement.getAttribute('data-theme'),choice==='auto'?null:choice);p=loadPage(root,storage);assert.equal(p.documentElement.getAttribute('data-theme'),choice==='auto'?null:choice);}
 assert.match(read('css/app.css'),/html\[data-glow="b"\]\{--glow-alpha:\.12;--glow-blur:38px\}/);
});
test('only Read and Library main entries; no Review or mastery actions',()=>{
 const html=read('index.html');assert.equal((html.match(/class="nav(?: active)?"/g)||[]).length,2);assert.doesNotMatch(html,/randomReview|Random review|Review|cycle\(/);
 const p=loadPage(root);p.context.show('words');assert.ok(!p.get('library').classList.contains('hidden'));p.context.setLibrary('ideas');assert.ok(!p.get('ideas').classList.contains('hidden'));
});
test('incremental TEST ONLY #62 adds content without replacing history or templates',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'del-next-'));
 try{createIncrementalCopy(tmp);for(const f of ['index.html','css/app.css','js/app.js','data/expressions.js'])assert.equal(fs.readFileSync(path.join(tmp,f),'utf8'),read(f));
 const old=data(loadPage(root)),p=loadPage(tmp),d=data(p);assert.equal(p.cards('articleList'),old.articles.length-14);p.context.openArticle(nextNumber);assert.ok(p.get('readerContent').innerHTML.includes(p.context.legacyBody(fixture.body)));
 for(const key of ['articles','words','speakingCards'])assert.deepEqual(d[key].slice(0,old[key].length),old[key]);for(const key of ['archivedArticles','archivedSummaries'])for(const n of Object.keys(old[key]))assert.equal(d[key][n],old[key][n]);
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
