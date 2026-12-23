// Content is escaped before markup generation. Dynamic actions use data attributes.
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readStore(key){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch{return {};}}
function store(key,value){try{localStorage.setItem(key,JSON.stringify(value));$('storageNotice').remove?.();}catch{ /* Reading and in-memory favorites remain usable when storage is blocked. */ }}
let saved=readStore('del-saved'),savedArticles=readStore('del-saved-articles'),progress=readStore('del-reader-v7');
const editorialProgress=readStore('del-reader-editorial-v7.1');
const lookupWords=[...words,...historicalOverlay.additions];
let currentEdition=null;
let readerOpenedFromLink=false;
let currentType='all',currentSpeakingType='all',currentArticle=null,readerMode='lumen',onlySaved=false,saveTimer,previousFocus,lookupTrigger;
function show(id){
  if(['words','ideas','expressions'].includes(id)){setLibrary(id);id='library';}
  if(!['articles','library'].includes(id))return;
  document.querySelectorAll('main>section').forEach(x=>x.classList.toggle('hidden',x.id!==id));
  document.querySelectorAll('.nav').forEach(x=>x.classList.toggle('active',x.dataset.id===id));scrollTo(0,0);
}
function setLibrary(id){
  for(const p of ['words','ideas','expressions'])$(p).classList.toggle('hidden',p!==id);
  document.querySelectorAll('[data-panel]').forEach(b=>{b.classList.toggle('active',b.dataset.panel===id);b.setAttribute('aria-pressed',String(b.dataset.panel===id));});
}
const empty='<p class="small">No matching results.</p>';
function catalogArticles(){
  return articles.flatMap(original=>{
    const edition=historicalOverlay.byId.get(original.n);
    if(!edition)return [original];
    return edition.n===original.n?[edition]:[];
  });
}
function articleIsSaved(a){
  return a.sources ? a.sources.some(source=>savedArticles[source.n]) : !!savedArticles[a.n];
}
function renderArticles(){
  const q=$('articleSearch').value.toLowerCase().trim();
  $('articleList').innerHTML=catalogArticles().filter(a=>{
    const {reading,summaryZh,...searchable}=a;
    const numbers=(a.sources??[a]).map(source=>`#${source.n}`);
    const matches=/^#[1-9][0-9]*$/.test(q)?numbers.includes(q):JSON.stringify(searchable).toLowerCase().includes(q);
    return (!onlySaved||articleIsSaved(a))&&matches;
  }).slice().reverse().map(a=>`<div class="card"><div class="meta">#${a.n} · ${esc(a.cat)} · ${esc(a.framework)}</div><h3><button class="articleLink" data-action="article" data-number="${a.n}">${esc(a.title)}</button></h3><p class="idea">${esc(a.idea)}</p>${articleIsSaved(a)?'<span class="small">★ Saved</span>':''}</div>`).join('')||empty;
}
function toggleArticleFilter(){onlySaved=!onlySaved;$('articleSavedFilter').setAttribute('aria-pressed',String(onlySaved));$('articleSavedFilter').textContent=onlySaved?'★ Saved articles':'☆ Saved articles';renderArticles();}
function setType(t,b){currentType=t;b.parentElement.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderWords();}
function label(t){return t==='academic'?'Academic / Technical':t==='proper'?'Proper Noun':'Vocabulary';}
function toggleSave(w){saved[w]=!saved[w];store('del-saved',saved);renderWords();if(!$('lookup').classList.contains('hidden'))lookupWord(w);}
function renderWords(){
  const q=$('wordSearch').value.toLowerCase().trim();
  $('wordList').innerHTML=lookupWords.filter(x=>(currentType==='all'||x.type===currentType||(currentType==='saved'&&saved[x.w]))&&(x.w+x.zh+x.ex+x.src).toLowerCase().includes(q)).map(x=>`<div class="card"><div class="type">${label(x.type)} · ${esc(x.src)}</div><div class="wordline"><div><div class="word">${esc(x.w)}</div><div class="zh">${esc(x.zh)}</div></div><button class="ghost" aria-label="Save ${esc(x.w)}" aria-pressed="${!!saved[x.w]}" data-action="word-save" data-word="${esc(x.w)}">${saved[x.w]?'★':'☆'}</button></div><p class="example">${esc(x.ex)}</p></div>`).join('')||empty;
}
function setSpeakingType(t,b){currentSpeakingType=t;b.parentElement.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderSpeaking();}
function toggleAnswer(i){const hidden=$('answer-'+i).classList.toggle('hidden');$('reveal-'+i).textContent=hidden?'Reveal answer ↓':'Hide answer ↑';$('reveal-'+i).setAttribute('aria-expanded',String(!hidden));}
function renderSpeaking(){
  const q=$('speakingSearch').value.toLowerCase().trim();
  $('speakingList').innerHTML=speakingCards.filter(x=>(currentSpeakingType==='all'||x.cat===currentSpeakingType)&&JSON.stringify(x).toLowerCase().includes(q)).map((x,i)=>`<div class="card speaking-card"><div class="meta">${esc(x.src)} · ${esc(x.cat)}</div><div class="question">${esc(x.q)}</div><div class="framework"><b>Framework:</b> ${esc(x.framework)}</div><button id="reveal-${i}" class="ghost reveal" data-action="answer" data-number="${i}" aria-expanded="false" aria-controls="answer-${i}">Reveal answer ↓</button><div id="answer-${i}" class="answer hidden"><div class="eyebrow">Full response</div><p>${esc(x.answer)}</p><div class="eyebrow">Reusable expressions</div>${x.expr.map(e=>`<div class="expression">${esc(e)}</div>`).join('')}<div class="related">Related article · ${esc(x.src)}</div></div></div>`).join('')||empty;
}
function renderExpr(){const q=$('expressionSearch').value.toLowerCase().trim();$('exprList').innerHTML=expressions.filter(x=>x.join(' ').toLowerCase().includes(q)).map(x=>`<div class="card"><div class="meta">${esc(x[1])}</div><h3>${esc(x[0])}</h3></div>`).join('')||empty;}
// Preserve only the formatting tags actually used in the archive. Discard attributes;
// every other character/tag is escaped. No imported content becomes active markup.
function formatArticleBody(full){
  const safe=esc(full).replace(/&lt;(\/?)(p|strong|em|b|i|br)\s*\/?&gt;/gi,(_,slash,tag)=>`<${slash}${tag.toLowerCase()}>`);
  return /<p[\s>]/i.test(safe)?safe:safe.trim().split(/\n\s*\n/).map(p=>`<p>${p.trim()}</p>`).join('');
}
function article(){return currentEdition??articles.find(x=>x.n===currentArticle);}
function dictionary(){
  const preferred=new Set((currentEdition?.sources??[{n:currentArticle}]).map(source=>`#${source.n}`));
  const entries=currentEdition?lookupWords:words;
  return [...entries.filter(word=>preferred.has(word.src)),...entries.filter(word=>!preferred.has(word.src))];
}
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function wordMarkup(text){
  const terms=[...new Set(dictionary().map(w=>w.w).filter(w=>/^[a-z][a-z '-]*[a-z]$/i.test(w)&&w.includes(' ')))].sort((a,b)=>b.length-a.length);
  const regex=new RegExp('\\b(?:'+terms.map(term=>regexEscape(term)+'s?').concat("[a-zA-Z]+(?:['’][a-zA-Z]+)*").join('|')+')\\b','gi');
  let output='',last=0;
  for(const m of text.matchAll(regex)){output+=esc(text.slice(last,m.index))+`<button type="button" class="lookupToken" data-action="lookup" data-word="${esc(m[0])}" aria-haspopup="dialog" aria-controls="lookup">${esc(m[0])}</button>`;last=m.index+m[0].length;}
  return output+esc(text.slice(last));
}
function legacyBody(full){
  // First sanitize, then tokenize text nodes only, preserving safe archive formatting.
  let i=0;
  return formatArticleBody(full).split(/(<[^>]+>)/g).map(part=>part.startsWith('<')?(part==='<p>'?`<p data-paragraph="legacy-${i++}">`:part):wordMarkup(part.replace(/&(?:amp|lt|gt|quot|#39);/g,e=>({'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}[e])))).join('');
}
function paragraphMarkup(p){return `<p>${wordMarkup(p.text)}</p>`;}
function renderReader(){
  const a=article(),full=archivedArticles[currentArticle],r=a.reading;
  let body='';
  if(r){
    body=`<div class="filters readerModes" aria-label="Reading mode">${[['lumen','Lumen · 阳面'],['umbra','Umbra · 阴面'],['compare','段落对照']].map(([id,t])=>`<button class="filter ${readerMode===id?'active':''}" data-action="mode" data-mode="${id}" aria-pressed="${readerMode===id}">${t}</button>`).join('')}</div>`;
    const list=readerMode==='lumen'?r.lumen:r.umbra;
    body+='<div class="articleBody">'+list.map(p=>{
      if(readerMode==='compare'){const l=r.lumen.find(x=>x.id===p.id);return `<div class="parallelRow" data-paragraph="${esc(p.id)}"><div><span class="small">Lumen</span>${l?paragraphMarkup(l):'<p class="small">此处为 Umbra 拓展</p>'}</div><div><span class="small">Umbra${p.extension?' · 拓展':''}</span>${paragraphMarkup(p)}</div></div>`;}
      return `<div data-paragraph="${esc(p.id)}">${p.extension?'<span class="small">Umbra · 拓展</span>':''}${paragraphMarkup(p)}</div>`;
    }).join('')+'</div>';
  }else body=full?`<span class="archiveBadge">✓ Historical English text imported</span><div class="articleBody">${legacyBody(full)}</div>`:`<div class="note">${currentArticle===1?'#1 的标题和课程标签已经归档，但我们还没有找到它的历史全文，所以暂时不伪造原文。找到后可以直接补进来。':'这篇文章目前保存的是课程索引和核心观点，历史全文还没有正式搬入。'}</div>`;
  const edition=historicalOverlay.byId.get(currentArticle);
  const sources=currentEdition?`<p class="small">历史原稿 ${currentEdition.sources.map(source=>`<a href="#article-${source.n}/legacy">#${source.n} ${esc(source.title)}</a>`).join(' · ')}</p>`:
    edition?`<p class="small"><a href="#article-${edition.n}">阅读精编版 #${edition.n} ${esc(edition.title)}</a></p>`:'';
  const summary=currentEdition?.summaryZh??archivedSummaries[a.n];
  $('readerContent').innerHTML=`<div class="eyebrow" style="margin-top:28px">Daily English Article · #${a.n}</div><h2>${esc(a.title)}</h2><span class="pill">${esc(a.cat)}</span><span class="pill">${esc(a.framework)}</span><p class="idea"><b>Core idea:</b> ${esc(a.idea)}</p><h3 class="sectionTitle">English Article</h3><p class="small">点击或 Tab 聚焦正文单词，按 Enter / 空格查词。Esc 关闭释义后返回原词。也可输入词组：<input id="lookupQuery" aria-label="Word or phrase" placeholder="Word or phrase"><button class="ghost" data-action="lookup-query">查词</button></p>${body}${sources}${summary?`<h3 class="sectionTitle">中文概要</h3><div class="note">${esc(summary)}</div>`:''}`;
}
function capturePosition(){
  const top=$('reader').getBoundingClientRect().top;
  const ps=[...$('readerContent').querySelectorAll('[data-paragraph]')];
  const p=ps.find(x=>x.getBoundingClientRect().bottom>top+20)||ps.at(-1);
  return {mode:readerMode,id:p?.dataset.paragraph,offset:p?p.getBoundingClientRect().top-top:0,scroll:$('reader').scrollTop};
}
function savePosition(){
  clearTimeout(saveTimer);
  if(currentArticle===null)return;
  const records=currentEdition?editorialProgress:progress;
  records[currentArticle]=capturePosition();
  store(currentEdition?'del-reader-editorial-v7.1':'del-reader-v7',records);
}
function restorePosition(position){
  const rows=[...$('readerContent').querySelectorAll('[data-paragraph]')];
  let p=rows.find(x=>x.dataset.paragraph===position?.id);
  if(!p&&position?.id&&article()?.reading){const list=article().reading.umbra;const index=list.findIndex(x=>x.id===position.id);for(let i=index-1;i>=0&&!p;i--)p=rows.find(x=>x.dataset.paragraph===list[i].id);}
  if(p){$('reader').scrollTop+=p.getBoundingClientRect().top-$('reader').getBoundingClientRect().top-(Number(position.offset)||0);}
  else $('reader').scrollTop=Number(position?.scroll)||0;
}
function openArticle(n,{legacy=false,anchor,fromLink=false}={}){
  if(!articles.some(a=>a.n===n))return;
  savePosition();
  if(currentArticle===null)previousFocus=document.activeElement;
  currentEdition=legacy?null:historicalOverlay.byId.get(n)??null;
  currentArticle=currentEdition?.n??n;
  readerOpenedFromLink=fromLink;
  const stored=(currentEdition?editorialProgress:progress)[currentArticle];
  const supportsModes=!!article().reading;
  readerMode=supportsModes&&['lumen','umbra','compare'].includes(stored?.mode)?stored.mode:'lumen';
  if(supportsModes&&anchor==='extension-1'&&readerMode==='lumen')readerMode='umbra';
  $('reader').classList.remove('hidden');
  document.body.style.overflow='hidden';
  refreshArticleSave();
  closeLookup(false);
  renderReader();
  $('reader').scrollTop=0;
  $('closeReader').focus();
  const opened=article();
  requestAnimationFrame(()=>{
    if(article()===opened)restorePosition(anchor?{id:anchor,offset:154}:stored);
  });
}
function historicalRoute(hash){
  const match=/^#(?:article-)?([1-9][0-9]*)(?:\/(legacy))?(?:\/(p[1-9][0-9]*|extension-1|legacy-[0-9]+))?$/.exec(hash??'');
  if(!match)return null;
  return {id:Number(match[1]),legacy:match[2]==='legacy'||!!match[3]?.startsWith('legacy-'),anchor:match[3]};
}
function openArticleFromHash(){
  const route=historicalRoute(window.location?.hash);
  if(route&&articles.some(article=>article.n===route.id))openArticle(route.id,{...route,fromLink:true});
  else if(readerOpenedFromLink)closeArticle(false);
}
function setReaderMode(mode){if(!article()?.reading||!['lumen','umbra','compare'].includes(mode))return;const position=capturePosition();readerMode=mode;closeLookup(false);renderReader();restorePosition(position);savePosition();}
function closeArticle(clearLink=true){
  savePosition();
  closeLookup(false);
  $('reader').classList.add('hidden');
  document.body.style.overflow='';
  currentArticle=null;
  currentEdition=null;
  if(clearLink&&historicalRoute(window.location?.hash))window.history.replaceState(null,'',window.location.pathname+window.location.search);
  readerOpenedFromLink=false;
  previousFocus?.focus?.();
}
function refreshArticleSave(){
  $('saveArticle').textContent=articleIsSaved(article())?'★ Saved':'☆ Save';
}
function toggleArticleSave(){
  if(currentArticle===null)return;
  const a=article();
  if(articleIsSaved(a)){
    // Explicit removal applies to this displayed favorite. Retain all key names.
    for(const source of a.sources??[a])if(savedArticles[source.n])savedArticles[source.n]=false;
  }else savedArticles[a.n]=true;
  store('del-saved-articles',savedArticles);
  refreshArticleSave();
  renderArticles();
}
function closeLookup(returnFocus=true){
  $('lookup').classList.add('hidden');
  if(returnFocus&&lookupTrigger?.isConnected)lookupTrigger.focus({preventScroll:true});
  lookupTrigger=null;
}
function lookupWord(query,trigger){
  const normalized=editorialTermKey(query).replace(/’/g,"'");if(!normalized)return;
  const popupHadFocus=$('lookup').contains(document.activeElement);
  if(trigger)lookupTrigger=trigger;
  const list=dictionary();const w=list.find(w=>editorialTermKey(w.w)===normalized)||list.find(w=>editorialTermKey(w.w)===normalized.replace(/s$/,''));
  $('lookupContent').innerHTML=w?`<h3>${esc(w.w)}</h3><p>${esc(w.zh)}</p><p class="example">${esc(w.ex)}</p><p class="small">${esc(w.src)} · ${label(w.type)}</p><button class="ghost" data-action="word-save" data-word="${esc(w.w)}">${saved[w.w]?'★ Saved':'☆ Save word'}</button>`:`<h3>${esc(query)}</h3><p>现有词库暂无释义。可尝试原形或完整词组。</p>`;
  $('lookup').classList.remove('hidden');
  if(trigger)$('lookup').querySelector('button').focus({preventScroll:true});
  else if(popupHadFocus)$('lookupContent').querySelector('button')?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]');if(!b)return;
  const action=b.dataset.action;
  if(action==='article'){
    const id=Number(b.dataset.number);
    if(historicalOverlay.byId.has(id)&&window.location){
      const hash=`#article-${id}`;
      if(window.location.hash===hash)openArticleFromHash();
      else window.location.hash=hash;
    }else openArticle(id);
  }
  if(action==='word-save')toggleSave(b.dataset.word);
  if(action==='answer')toggleAnswer(Number(b.dataset.number));
  if(action==='mode')setReaderMode(b.dataset.mode);
  if(action==='lookup')lookupWord(b.dataset.word,b);
  if(action==='lookup-query')lookupWord($('lookupQuery').value,$('lookupQuery'));
});
$('reader').addEventListener('scroll',()=>{clearTimeout(saveTimer);saveTimer=setTimeout(savePosition,150);},{passive:true});
window.addEventListener('pagehide',savePosition);
window.addEventListener('hashchange',openArticleFromHash);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')savePosition();});
document.addEventListener('keydown',e=>{
  if(currentArticle===null)return;
  if(e.key==='Escape'){e.preventDefault();if(!$('lookup').classList.contains('hidden'))closeLookup();else closeArticle();}
  if(e.key==='Enter'&&e.target.id==='lookupQuery'){e.preventDefault();lookupWord(e.target.value,e.target);}
  if(e.key==='Tab'){
    const buttons=[...$('reader').querySelectorAll('button,input')].filter(b=>b.tabIndex>=0&&b.getClientRects().length);
    const first=buttons[0],last=buttons.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
  }
});
function setTheme(choice){if(!['auto','light','dark'].includes(choice))choice='auto';if(choice==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',choice);try{localStorage.setItem('readingTheme',choice);}catch{}document.querySelectorAll('[data-theme-choice]').forEach(b=>b.classList.toggle('active',b.dataset.themeChoice===choice));}
$('articleCount').textContent=catalogArticles().length;$('wordCount').textContent=lookupWords.length;$('speakingCount').textContent=speakingCards.length;
$('archiveDescription').textContent=catalogArticles().length+' articles · '+Object.keys(archivedArticles).length+' archived full texts · '+Object.keys(archivedSummaries).length+' archived Chinese summaries';
renderArticles();renderWords();renderSpeaking();renderExpr();
openArticleFromHash();
try{setTheme(localStorage.getItem('readingTheme')||'auto');}catch{setTheme('auto');}

