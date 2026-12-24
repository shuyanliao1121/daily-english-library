// Build a read-only overlay over the original catalog. Invalid pilot data fails closed.
const editorialTermKey = word => word.normalize('NFKC').trim().toLowerCase().replace(/[‐‑–—-]/g, ' ').replace(/\s+/g, ' ');
function buildHistoricalOverlay(pilot, originals, bodies, summaries, vocabulary) {
  const byId = new Map();
  const additions = [];
  const glossaryReview = [];
  const originalById = new Map(originals.map(article => [article.n, article]));
  const existingTerms = new Set(vocabulary.map(entry => editorialTermKey(entry.w)));
  const hasText = value => typeof value === 'string' && value.trim().length > 0;
  if (pilot?.format !== 'daily-english-library-historical-editorial-pilot' || pilot.version !== '0.1' || !Array.isArray(pilot.articles)) {
    throw new Error('Unrecognized historical editorial pilot');
  }
  for (const entry of pilot.articles) {
    const {canonicalId, sourceIds, title, category, framework, coreIdea, summaryZh, lumen, umbra, extension, glossary} = entry;
    if (!Array.isArray(sourceIds) || sourceIds.length < 2 || canonicalId !== Math.min(...sourceIds) || new Set(sourceIds).size !== sourceIds.length ||
        sourceIds.some(id => byId.has(id) || !Number.isInteger(id) || id <= 1 || !originalById.has(id) || !hasText(bodies[id]) || !hasText(summaries[id]))) {
      throw new Error(`Invalid or overlapping historical sources for #${canonicalId}`);
    }
    const coreIds = ['p1','p2','p3','p4','p5'];
    const validCore = rows => Array.isArray(rows) && rows.length === coreIds.length && rows.every((row,index)=>
      row?.id === coreIds[index] && hasText(row.text) && !Object.hasOwn(row,'extension'));
    if (![title, category, framework, coreIdea, summaryZh, extension?.text].every(hasText) ||
        !validCore(lumen) || !validCore(umbra) || extension.id !== 'extension-1' || extension.extension !== true || !Array.isArray(glossary)) {
      throw new Error(`Incomplete or misaligned editorial reading for #${canonicalId}`);
    }
    const reading = {lumen, umbra: [...umbra, extension]};
    const sources = sourceIds.map(id => originalById.get(id));
    const edition = {n: canonicalId, title, cat: category, framework, idea: coreIdea, summaryZh, reading, sources};
    for (const id of sourceIds) byId.set(id, edition);
    for (const [word, meaning, paragraphId] of glossary) {
      if (![word, meaning].every(hasText) || !reading.lumen.some(row => row.id === paragraphId)) throw new Error(`Invalid editorial glossary for #${canonicalId}`);
      const key = editorialTermKey(word);
      const paragraphTexts = [...reading.lumen, ...reading.umbra].filter(row => row.id === paragraphId).map(row => row.text);
      const pattern = new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:s|es)?\\b`, 'i');
      const example = paragraphTexts.flatMap(text => text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).map(text => text.trim())
        .find(text => pattern.test(editorialTermKey(text)));
      const decision = existingTerms.has(key) ? 'reuse' : example ? 'add' : 'defer';
      glossaryReview.push({word, paragraphId, canonicalId, decision});
      if (decision === 'add') {
        existingTerms.add(key);
        additions.push({w: word, zh: meaning, ex: example, type: 'vocab', src: `#${canonicalId}`, paragraphIds: [paragraphId]});
      }
    }
  }
  return {byId, additions, glossaryReview};
}

let historicalOverlay = {byId: new Map(), additions: [], glossaryReview: []};
if (typeof historicalPilot !== 'undefined') {
  try {
    historicalOverlay = buildHistoricalOverlay(historicalPilot, articles, archivedArticles, archivedSummaries, words);
  } catch (error) {
    console.error('Historical editorial pilot disabled:', error.message);
  }
}
