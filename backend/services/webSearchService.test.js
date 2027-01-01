const { test } = require('node:test');
const assert = require('node:assert/strict');
const { searchWeb, parseResults } = require('./webSearchService');
const now = () => new Date('2026-12-31T10:00:00Z');
const html = '<a href="//duckduckgo.com/l/?uddg=https%3A%2F%2Fdocs.example.com%2Fa%3Fx%3D1%26y%3D2&amp;rut=xyz" class="result__a">Docs &amp; fixes</a><a class="result__snippet">Description <b>here</b></a>';
test('live fixture yields destination, timestamp, title and snippet limitation', async () => {
  const [r] = await searchWeb('error', async () => ({ok:true,text:async()=>html}),now);
  assert.equal(r.url,'https://docs.example.com/a?x=1&y=2');
  assert.equal(r.title,'Docs & fixes');
  assert.equal(r.retrievedAt,now().toISOString());
  assert.equal(r.provenance,'live');
  assert.match(r.limitation,/not been independently verified/);
});
test('no results, HTTP failure, exception, malformed markup and unsafe URLs never assert verification', async () => {
  for (const fetcher of [
    async()=>({ok:true,text:async()=>'<html></html>'}),
    async()=>({ok:false,status:429}),
    async()=>{throw Error('offline')},
    async()=>({ok:true,text:async()=>'<a class="result__a" href="javascript:alert(1)">bad</a><a class="result__snippet">foo</a>'}),
  ]) {
    const [r] = await searchWeb('error', fetcher, now);
    assert.equal(r.provenance,'unavailable');
    assert.equal(r.url,null);
    assert.equal(r.snippet,'');
    assert.ok(r.limitation);
  }
});
test('malformed results cannot steal next result snippet', () => {
  const results = parseResults('<a class="result__a" href="https://empty.example">Empty</a>'+html,'q',now().toISOString());
  assert.equal(results.length,1);
  assert.equal(results[0].title,'Docs & fixes');
});
