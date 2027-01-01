// Search-result snippets are pointers, not verified fixes.
function decodeHtml(value) {
  return value.replace(/&(?:amp|lt|gt|quot|apos|#39|#\d+|#x[\da-f]+);/gi, (entity) => {
    const named = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&#39;': "'" };
    const e = entity.toLowerCase();
    if (named[e]) return named[e];
    const number = e.startsWith('&#x') ? parseInt(e.slice(3,-1),16) : parseInt(e.slice(2,-1),10);
    return Number.isInteger(number) && number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : '';
  });
}
const clean = value => decodeHtml(value.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const attr = (attrs, name) => {
  const m = attrs.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*(?:"([^"]*)"|\x27([^\x27]*)\x27|([^\\s>]+))','i'));
  return m ? decodeHtml(m[1] || m[2] || m[3] || '') : '';
};

function destination(href) {
  try {
    let url = new URL(href, 'https://html.duckduckgo.com');
    if (/(^|\.)duckduckgo\.com$/i.test(url.hostname)) {
      const target = url.searchParams.get('uddg');
      if (!target) return null;
      url = new URL(target);
    }
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch (_) { return null; }
}

function parseResults(html, query, retrievedAt) {
  if (typeof html !== 'string') return [];
  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  const results = [];
  for (let i=0; i<anchors.length && results.length<4; i++) {
    const a = anchors[i];
    if (!attr(a[1], 'class').split(/\s+/).includes('result__a')) continue;
    const url = destination(attr(a[1], 'href'));
    const title = clean(a[2]);
    if (!url || !title || results.some(result => result.url === url)) continue;
    // Only pair snippets within this result, not with the next title.
    let snippet = '';
    for (let j=i+1; j<anchors.length; j++) {
      const classes = attr(anchors[j][1], 'class').split(/\s+/);
      if (classes.includes('result__a')) break;
      if (classes.includes('result__snippet')) {
        snippet = clean(anchors[j][2]); break;
      }
    }
    if (!snippet) continue;
    results.push({ provenance: 'live', source: 'DuckDuckGo result snippet', url, title, query,
                   retrievedAt, snippet, limitation: 'Search snippet only; source page and fix have not been independently verified.' });
  }
  return results;
}

function unavailable(query, reason, retrievedAt) {
  return [{ provenance: 'unavailable', source: 'Search unavailable', title: 'No usable source retrieved',
            url: null, query, retrievedAt, snippet: '', limitation: reason }];
}

async function searchWeb(query, fetchImpl = globalThis.fetch, now = () => new Date()) {
  const retrievedAt = now().toISOString();
  if (typeof query !== 'string' || !query.trim()) return unavailable(String(query || ''), 'Missing search query.', retrievedAt);
  try {
    const response = await fetchImpl(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
      headers: { 'User-Agent':'Mozilla/5.0 AutoFixIncidentResearch/1.0', Accept:'text/html' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return unavailable(query, 'Search service returned HTTP ' + response.status + '.', retrievedAt);
    const results = parseResults(await response.text(), query, retrievedAt);
    return results.length ? results : unavailable(query, 'No usable search result was found; no source was verified.', retrievedAt);
  } catch (_) {
    return unavailable(query, 'Search request failed or timed out; no source was verified.', retrievedAt);
  }
}

module.exports = { searchWeb, parseResults };
