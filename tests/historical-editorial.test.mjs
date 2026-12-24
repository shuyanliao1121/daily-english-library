import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import test from 'node:test';
import {root} from './incremental.mjs';
import {loadPage} from './dom-harness.mjs';

const groups=[[23,41],[3,13,33,53],[47,54,58],[11,25,51],[16,28],[24,38],[4,27],[21,44],[37,50],[22,39],[31,57]];
const titles=['The Cost of Choice','The Language of Price','The Productivity Paradox','The Price of Convenience','The Invisible Payment','The Illusion of Free','The Attention Market','Following the Crowd','The Limits of Trust','What It Means to Be Richer','The Price of Money'];
const json=(page,expression)=>JSON.parse(page.run(`JSON.stringify(${expression})`));

test('pilot matches the original Git blob and only the twenty-six declared IDs are grouped',()=>{
  const page=loadPage(root);
  const baseline=JSON.parse(fs.readFileSync(new URL('./v7-baseline.json',import.meta.url),'utf8'));
  const original=Buffer.from(fs.readFileSync(new URL('../data/articles.js',import.meta.url),'utf8').replace(/\r\n/g,'\n')).subarray(0,baseline['data/articles.js'].bytes);
  const blob=createHash('sha1').update(`blob ${original.length}\0`).update(original).digest('hex');
  assert.equal(page.run('historicalPilot.sourceArticleBlob'),blob);
  assert.deepEqual(json(page,'historicalPilot.articles.map(entry=>entry.sourceIds)'),groups);
  assert.deepEqual(json(page,'historicalPilot.articles.map(entry=>entry.title)'),titles);
  assert.equal(page.run('articles.length-catalogArticles().length'),15);
  for(const [canonical,...aliases] of groups){
    assert.equal(page.run(`catalogArticles().filter(a=>a.n===${canonical}).length`),1);
    for(const id of aliases)assert.equal(page.run(`catalogArticles().some(a=>a.n===${id})`),false);
  }
});

test('old numbers and source titles find the canonical reading; all original metadata remains accessible',()=>{
  const page=loadPage(root);
  for(const [canonical,...aliases] of groups)for(const id of [canonical,...aliases]){
    const source=json(page,`articles.find(a=>a.n===${id})`);
    for(const query of [`#${id}`,source.title]){
      page.get('articleSearch').value=query;
      page.context.renderArticles();
      assert.equal(page.cards('articleList'),1,query);
      assert.match(page.get('articleList').innerHTML,new RegExp(`data-number="${canonical}"`));
    }
    page.hash(`#article-${id}`);
    assert.equal(page.run('article().n'),canonical);
    assert.match(page.get('readerContent').innerHTML,new RegExp(`#article-${id}/legacy`));
    page.hash(`#article-${id}/legacy`);
    assert.equal(page.run('article().title'),source.title);
    assert.match(page.get('readerContent').innerHTML,/legacy-0/);
    assert.doesNotMatch(page.get('readerContent').innerHTML,/data-action="mode"/);
  }
  page.hash('#1');
  assert.match(page.get('readerContent').innerHTML,/还没有找到它的历史全文/);
});

test('favorites consolidate across aliases and preserve IDs until the user explicitly toggles them',()=>{
  const initial='{"13":true,"33":true,"41":true,"999":true}';
  const storage=new Map([['del-saved-articles',initial],['del-saved','{"exclusivity":true}']]);
  const page=loadPage(root,storage);
  page.context.toggleArticleFilter();
  assert.equal(page.cards('articleList'),2);
  assert.equal(storage.get('del-saved-articles'),initial);
  page.hash('#article-33');
  assert.equal(page.get('saveArticle').textContent,'★ Saved');
  page.context.toggleArticleSave();
  assert.deepEqual(JSON.parse(storage.get('del-saved-articles')),{'13':false,'33':false,'41':true,'999':true});
  page.context.toggleArticleSave();
  assert.equal(JSON.parse(storage.get('del-saved-articles'))[3],true);
  assert.equal(storage.get('del-saved'),'{"exclusivity":true}');
});

test('editorial anchors share canonical progress and leave older original positions intact across rollback',()=>{
  const legacy={id:'legacy-3',offset:25,scroll:777,mode:'lumen'};
  const storage=new Map([['del-reader-v7',JSON.stringify({41:legacy})],['del-saved-articles','{"41":true}']]);
  const page=loadPage(root,storage,false,{hash:'#41/extension-1'});
  assert.equal(page.run('readerMode'),'umbra');
  assert.match(page.get('readerContent').innerHTML,/data-paragraph="extension-1"/);
  page.context.setReaderMode('compare');
  page.context.closeArticle();
  assert.deepEqual(JSON.parse(storage.get('del-reader-v7'))[41],legacy);
  assert.equal(JSON.parse(storage.get('del-reader-editorial-v7.1'))[23].mode,'compare');
  const reloaded=loadPage(root,storage,false,{hash:'#article-41/p3'});
  assert.equal(reloaded.run('readerMode'),'compare');
  const rollback=loadPage(root,storage,false,{pilot:false,hash:'#article-41/legacy-3'});
  assert.equal(rollback.cards('articleList'),rollback.run('articles.length'));
  assert.equal(rollback.run('article().n'),41);
  assert.equal(rollback.get('reader').scrollTop,0); // Layout-free harness; browser verifies anchor placement.
  assert.equal(rollback.get('saveArticle').textContent,'★ Saved');
  assert.deepEqual(JSON.parse(storage.get('del-reader-v7'))[41],legacy);
});

test('glossary adds attested new terms and preserves all pre-existing entries',()=>{
  const page=loadPage(root);
  const review=json(page,'historicalOverlay.glossaryReview');
  assert.equal(review.length,88);
  assert.deepEqual(review.filter(item=>item.decision==='defer').map(item=>item.word),['comparison cost']);
  assert.equal(review.filter(item=>item.decision==='add').length,38);
  assert.equal(review.filter(item=>item.decision==='reuse').length,49);
  assert.equal(page.run('lookupWords.slice(0,words.length).every((entry,index)=>entry===words[index])'),true);
  page.hash('#article-33/extension-1');
  page.context.lookupWord('positional goods');
  assert.match(page.get('lookupContent').innerHTML,/地位商品/);
  page.context.lookupWord('exclusivity');
  assert.match(page.get('lookupContent').innerHTML,/排他性/);
  assert.equal(page.run("historicalOverlay.additions.some(entry=>entry.w==='exclusivity')"),false);
});

test('invalid pilot references and paragraph alignment fail before producing an overlay',()=>{
  const page=loadPage(root);
  for(const change of ["p.articles[0].sourceIds.push(13)","p.articles[0].sourceIds.push(999)","p.articles[0].canonicalId=41","p.articles[0].umbra.reverse()","p.articles[0].glossary[0][2]='p9'"]){
    assert.throws(()=>page.run(`(()=>{const p=JSON.parse(JSON.stringify(historicalPilot));${change};return buildHistoricalOverlay(p,articles,archivedArticles,archivedSummaries,words)})()`));
  }
  assert.equal(page.run('historicalOverlay.byId.size'),26);
});

// The second batch must not rewrite existing alias favorites or legacy progress.
test('second batch wraps seven historical sources in three aligned editions',()=>{
  const storage=new Map([['del-saved-articles','{"25":true,"51":true,"28":true,"38":true}'],['del-reader-v7','{"51":{"id":"legacy-2","offset":0,"scroll":100,"mode":"lumen"}}']]);
  const page=loadPage(root,storage);
  page.context.toggleArticleFilter();assert.equal(page.cards('articleList'),3);
  const initial=storage.get('del-saved-articles');const oldProgress=storage.get('del-reader-v7');
  for(const [alias,canonical] of [[51,11],[28,16],[38,24]]){
    page.hash('#article-'+alias+'/extension-1');
    assert.equal(page.run('article().n'),canonical);
    assert.equal(page.run('readerMode'),'umbra');
    assert.match(page.get('readerContent').innerHTML,/data-paragraph="extension-1"/);
    page.context.setReaderMode('compare');
    assert.equal(page.run('article().reading.lumen.length'),5);
    assert.match(page.get('readerContent').innerHTML,/parallelRow/);
    page.context.closeArticle();
  }
  assert.equal(storage.get('del-saved-articles'),initial);
  assert.equal(storage.get('del-reader-v7'),oldProgress);
  for(const id of [11,16,24])assert.equal(JSON.parse(storage.get('del-reader-editorial-v7.1'))[id].mode,'compare');
});

// Batch 3 extends the same overlay without altering the storage contract.
test('third batch aliases preserve independently saved originals and both reading modes',()=>{
  const storage=new Map([['del-saved-articles','{"27":true,"44":true,"50":true}'],['del-reader-v7','{"50":{"id":"legacy-2","offset":0,"scroll":100,"mode":"lumen"}}']]);
  const page=loadPage(root,storage);page.context.toggleArticleFilter();assert.equal(page.cards('articleList'),3);
  const initial=storage.get('del-saved-articles'),oldProgress=storage.get('del-reader-v7');
  for(const [alias,canonical] of [[27,4],[44,21],[50,37]]){
    page.hash('#article-'+alias+'/extension-1');assert.equal(page.run('article().n'),canonical);assert.equal(page.run('readerMode'),'umbra');
    assert.match(page.get('readerContent').innerHTML,/data-paragraph="extension-1"/);
    page.context.setReaderMode('lumen');assert.equal(page.run('readerMode'),'lumen');
    page.context.setReaderMode('compare');assert.match(page.get('readerContent').innerHTML,/parallelRow/);
    page.context.closeArticle();
  }
  assert.equal(storage.get('del-saved-articles'),initial);assert.equal(storage.get('del-reader-v7'),oldProgress);
  for(const id of [4,21,37])assert.equal(JSON.parse(storage.get('del-reader-editorial-v7.1'))[id].mode,'compare');
});

// Batch 4 extends the same overlay without altering the storage contract.
test('fourth batch aliases preserve independently saved originals and both reading modes',()=>{
  const storage=new Map([['del-saved-articles','{"39":true,"57":true}'],['del-reader-v7','{"57":{"id":"legacy-2","offset":0,"scroll":100,"mode":"lumen"}}']]);
  const page=loadPage(root,storage);page.context.toggleArticleFilter();assert.equal(page.cards('articleList'),2);
  const initial=storage.get('del-saved-articles'),oldProgress=storage.get('del-reader-v7');
  for(const [alias,canonical] of [[39,22],[57,31]]){
    page.hash('#article-'+alias+'/extension-1');assert.equal(page.run('article().n'),canonical);assert.equal(page.run('readerMode'),'umbra');
    assert.match(page.get('readerContent').innerHTML,/data-paragraph="extension-1"/);
    page.context.setReaderMode('lumen');assert.equal(page.run('readerMode'),'lumen');
    page.context.setReaderMode('compare');assert.match(page.get('readerContent').innerHTML,/parallelRow/);
    page.context.closeArticle();
  }
  assert.equal(storage.get('del-saved-articles'),initial);assert.equal(storage.get('del-reader-v7'),oldProgress);
  for(const id of [22,31])assert.equal(JSON.parse(storage.get('del-reader-editorial-v7.1'))[id].mode,'compare');
});
