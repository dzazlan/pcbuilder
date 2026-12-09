// Live prices for Jazlan's Buying Guide — a Cloudflare Worker (free plan is plenty).
// Endpoints:  /ebay?q=iphone+13&cond=used|new   → cheapest eBay listings that ship to the Maldives
//             /ibay?q=iphone+13                 → iBay Malé listings (first results page)
// Secrets (Workers → Settings → Variables): EBAY_CLIENT_ID, EBAY_CLIENT_SECRET
const ALLOW = ['https://dzazlan.github.io', 'http://localhost:8765'];
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
let token = null, tokenExp = 0;

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ALLOW.includes(origin) ? origin : ALLOW[0], 'Access-Control-Allow-Methods': 'GET', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url), q = (url.searchParams.get('q') || '').trim().slice(0, 100);
    const json = (o, st = 200, ttl = 0) => new Response(JSON.stringify(o), { status: st, headers: { ...cors, 'Content-Type': 'application/json', ...(ttl ? { 'Cache-Control': `public, max-age=${ttl}` } : {}) } });
    if (!q) return json({ error: 'missing q' }, 400);
    // cache identical searches for 3 hours
    const cache = caches.default, key = new Request(url.toString(), { method: 'GET' });
    const hit = await cache.match(key); if (hit) { const r = new Response(hit.body, hit); Object.entries(cors).forEach(([k, v]) => r.headers.set(k, v)); return r; }
    let res;
    try {
      if (url.pathname === '/ebay') res = json(await ebay(env, q, url.searchParams.get('cond') === 'new' ? 'NEW' : 'USED'), 200, 10800);
      else if (url.pathname === '/ibay') res = json(await ibay(q), 200, 10800);
      else return json({ error: 'not found' }, 404);
    } catch (e) { return json({ error: String(e.message || e) }, 502); }
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};

async function ebay(env, q, cond) {
  if (!env.EBAY_CLIENT_ID || !env.EBAY_CLIENT_SECRET) throw new Error('eBay keys not set');
  if (!token || Date.now() > tokenExp) {
    const r = await fetch('https://api.ebay.com/identity/v1/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: 'Basic ' + btoa(env.EBAY_CLIENT_ID + ':' + env.EBAY_CLIENT_SECRET) }, body: 'grant_type=client_credentials&scope=' + encodeURIComponent('https://api.ebay.com/oauth/api_scope') });
    const t = await r.json(); if (!t.access_token) throw new Error('eBay token failed');
    token = t.access_token; tokenExp = Date.now() + (t.expires_in - 120) * 1000;
  }
  const u = 'https://api.ebay.com/buy/browse/v1/item_summary/search?' + new URLSearchParams({ q, filter: `conditions:{${cond}},buyingOptions:{FIXED_PRICE},deliveryCountry:MV`, sort: 'price', limit: '40' });
  const r = await fetch(u, { headers: { Authorization: 'Bearer ' + token, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US', 'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DMV' } });
  if (!r.ok) throw new Error('eBay HTTP ' + r.status);
  const items = ((await r.json()).itemSummaries || []).map(it => ({
    t: it.title, p: +it.price?.value, cur: it.price?.currency, s: it.shippingOptions?.[0]?.shippingCost ? +it.shippingOptions[0].shippingCost.value : null,
    u: it.itemWebUrl, c: it.condition || '', img: it.image?.imageUrl || '', fb: it.seller?.feedbackPercentage ? +it.seller.feedbackPercentage : null,
  })).filter(x => x.cur === 'USD' && x.s != null && x.p > 0);
  return { q, cond, at: new Date().toISOString(), items };
}

async function ibay(q) {
  const u = 'https://ibay.com.mv/index.php?' + new URLSearchParams({ page: 'search', s_res: 'GO', quick: '1', q, stype: 'all' });
  const r = await fetch(u, { headers: { 'User-Agent': UA, 'Accept': 'text/html', 'Accept-Language': 'en' } });
  if (!r.ok) throw new Error('iBay HTTP ' + r.status);
  const page = await r.text(), items = [];
  for (const blk of page.split('latest-list-item').slice(1)) {
    const tm = blk.match(/<h5>\s*<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const cond = (blk.match(/Item Condition:(?:&nbsp;|\s)*([^<]+)/) || [])[1] || '';
    const price = (blk.match(/class="currency">MVR<\/span>\s*([\d,]+(?:\.\d+)?)/) || [])[1];
    if (tm && price) items.push({ t: tm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim(), u: new URL(tm[1].replace(/&amp;/g, '&'), 'https://ibay.com.mv/').href, used: /used/i.test(cond), p: parseFloat(price.replace(/,/g, '')) });
  }
  return { q, at: new Date().toISOString(), items };
}
