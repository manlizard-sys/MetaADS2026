// node scripts/seo/organic_source.test.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';
const code = readFileSync(new URL('./organic_source.js', import.meta.url), 'utf8');
function visit({ ref = '', url, stored = null, href = 'https://calendly.com/orchid-pros/discovery-call-orchid?month=2026-09' }) {
  const a = { href, closest: () => a }, other = { href: 'https://orchidpros.com/about/' };
  const w = { url: 'https://calendly.com/orchid-pros/x', getAttribute() { return this.url; }, setAttribute(_, v) { this.url = v; } };
  const store = stored ? { orchid_src: stored } : {}; let click; const ev = [];
  const l = new URL(url);
  vm.runInNewContext(code, { URL, URLSearchParams, JSON, location: { search: l.search, pathname: l.pathname }, sessionStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } },
    document: { referrer: ref, readyState: 'complete', querySelectorAll: (s) => (s.startsWith('a') ? [a, other] : [w]), addEventListener: (t, f) => { if (t === 'click') click = f; } },
    window: { gtag: (...x) => ev.push(x) } });
  click({ target: a });
  return { p: Object.fromEntries(new URL(a.href).searchParams), w: w.url, other: other.href, ev, store: store.orchid_src };
}
const H = 'https://orchidpros.com/solutions/healthcare/';
let r = visit({ ref: 'https://www.google.com/', url: H });
assert.equal(r.p.utm_source, 'organic'); assert.equal(r.p.utm_medium, 'google.com'); assert.equal(r.p.utm_content, '/solutions/healthcare/'); assert.equal(r.p.month, '2026-09');
assert.match(r.w, /utm_source=organic/); assert.equal(r.other, 'https://orchidpros.com/about/'); assert.equal(r.ev[0][1], 'cta_book_call');
assert.equal(visit({ ref: 'https://www.bing.com/', url: H }).p.utm_source, 'organic');
assert.equal(visit({ ref: 'https://google.com.co/', url: H }).p.utm_source, 'organic');
for (const h of ['chatgpt.com', 'www.perplexity.ai', 'copilot.microsoft.com', 'gemini.google.com']) assert.equal(visit({ ref: `https://${h}/`, url: H }).p.utm_source, 'ai', h);
assert.equal(visit({ url: H + '?utm_source=chatgpt.com' }).p.utm_source, 'ai');
assert.equal(visit({ url: H }).p.utm_source, 'direct');
assert.equal(visit({ ref: 'https://clutch.co/x', url: H }).p.utm_source, 'referral');
r = visit({ ref: 'https://l.facebook.com/', url: H + '?utm_source=fb&utm_medium=paid_social' }); assert.equal(r.p.utm_source, 'fb'); assert.equal(r.p.utm_campaign, undefined);
assert.equal(visit({ ref: 'https://www.google.com/', url: H + '?gclid=1' }).p.utm_medium, 'cpc');
assert.equal(visit({ ref: 'https://orchidpros.com/', url: 'https://orchidpros.com/contact/', stored: visit({ ref: 'https://www.google.com/', url: H }).store }).p.utm_content, '/solutions/healthcare/');
assert.equal(visit({ ref: 'https://www.google.com/', url: H, href: 'https://go.orchidpros.com/book-a-call' }).p.utm_source, 'organic');
console.log('ok');
