/* Orchid: carries the visit source (organic / ai / referral / direct / ads UTMs) to the booking links.
   Paste in WordPress with WPCode (JavaScript snippet, site-wide footer). Not installed yet: needs approval.
   Stores only source + landing path, in sessionStorage (cleared when the tab closes). No personal data. */
(function () {
  var KEY = 'orchid_src';
  var AI = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|copilot\.microsoft\.com|gemini\.google\.com|claude\.ai)$/;
  var SEARCH = /(^|\.)(google\.[a-z.]{2,6}|bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org)$/;
  var TARGET = /^https?:\/\/(calendly\.com|go\.orchidpros\.com)\//i;
  var OWN = /(^|\.)orchidpros\.com$/;

  function detect(ref, search, path) {
    var q = new URLSearchParams(search), s = {}, has = false;
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) {
      if (q.get(k)) { s[k] = q.get(k); has = true; }
    });
    var host = '';
    try { host = new URL(ref).hostname.replace(/^www\./, ''); } catch (e) {}
    if (has && !(s.utm_source === 'chatgpt.com' && Object.keys(s).length === 1)) return s; // ChatGPT adds utm_source=chatgpt.com
    if (s.utm_source === 'chatgpt.com') host = 'chatgpt.com';
    if (q.get('gclid') || q.get('msclkid')) return { utm_source: q.get('gclid') ? 'google' : 'bing', utm_medium: 'cpc', utm_content: path };
    if (q.get('fbclid')) return { utm_source: 'facebook', utm_medium: 'social', utm_content: path };
    var type = !host || OWN.test(host) ? 'direct' : AI.test(host) ? 'ai' : SEARCH.test(host) ? 'organic' : 'referral';
    return { utm_source: type, utm_medium: type === 'direct' ? 'none' : host, utm_campaign: 'seo', utm_content: path };
  }

  function decorate(href, s) {
    if (!href || !TARGET.test(href)) return href;
    try {
      var u = new URL(href);
      Object.keys(s).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, s[k]); });
      return u.toString();
    } catch (e) { return href; }
  }

  var src = null;
  try { src = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  if (!src) {
    src = detect(document.referrer, location.search, location.pathname);
    try { sessionStorage.setItem(KEY, JSON.stringify(src)); } catch (e) {}
  }

  function run() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = decorate(a.href, src); if (h !== a.href) a.href = h;
    });
    document.querySelectorAll('.calendly-inline-widget[data-url]').forEach(function (d) {
      d.setAttribute('data-url', decorate(d.getAttribute('data-url'), src));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !TARGET.test(a.href)) return;
    a.href = decorate(a.href, src);
    if (typeof window.gtag === 'function') window.gtag('event', 'cta_book_call', { page_path: location.pathname, lead_source: src.utm_source });
  }, true);
})();
