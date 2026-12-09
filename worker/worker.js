// Live prices for Jazlan's Buying Guide — a Cloudflare Worker (free plan is plenty).
// Endpoints:  /ebay?q=iphone+13&cond=used|new   → cheapest eBay listings that ship to the Maldives
//             /ibay?q=iphone+13                 → iBay Malé listings (first results page)
//             /specs?q=redmibook+pro+14         → specs + photos: eBay listing details, then Open Icecat by barcode/part number
//             /health                           → shows which keys are set (no secrets shown)
// Secrets (Workers → Settings → Variables): EBAY_CLIENT_ID, EBAY_CLIENT_SECRET, optional ICECAT_USER (free Open Icecat username)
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
    if (url.pathname === '/health') return json({ ok: true, ebay: !!(env.EBAY_CLIENT_ID && env.EBAY_CLIENT_SECRET), icecat: !!env.ICECAT_USER });
    if (!q) return json({ error: 'missing q' }, 400);
    // cache identical searches for 3 hours
    const cache = caches.default, key = new Request(url.toString(), { method: 'GET' });
    const hit = await cache.match(key); if (hit) { const r = new Response(hit.body, hit); Object.entries(cors).forEach(([k, v]) => r.headers.set(k, v)); return r; }
    let res;
    try {
      if (url.pathname === '/ebay') res = json(await ebay(env, q, url.searchParams.get('cond') === 'new' ? 'NEW' : 'USED'), 200, 10800);
      else if (url.pathname === '/ibay') res = json(await ibay(q), 200, 10800);
      else if (url.pathname === '/specs') res = json(await specs(env, q), 200, 86400);
      else return json({ error: 'not found' }, 404);
    } catch (e) { return json({ error: String(e.message || e) }, 502); }
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};

async function ebayToken(env) {
  if (!env.EBAY_CLIENT_ID || !env.EBAY_CLIENT_SECRET) throw new Error('eBay keys not set');
  if (!token || Date.now() > tokenExp) {
    const r = await fetch('https://api.ebay.com/identity/v1/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: 'Basic ' + btoa(env.EBAY_CLIENT_ID + ':' + env.EBAY_CLIENT_SECRET) }, body: 'grant_type=client_credentials&scope=' + encodeURIComponent('https://api.ebay.com/oauth/api_scope') });
    const t = await r.json(); if (!t.access_token) throw new Error('eBay token failed');
    token = t.access_token; tokenExp = Date.now() + (t.expires_in - 120) * 1000;
  }
  return token;
}
const EBH = t => ({ Authorization: 'Bearer ' + t, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US', 'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DMV' });

async function ebay(env, q, cond) {
  const token = await ebayToken(env);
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

// ---- specs: eBay item details (seller-entered) + Open Icecat datasheet (brand-approved) ----
const SKIP = /^(condition|seller notes|return|warranty|country|region|mpn|upc|ean|isbn|unit|california|type of|custom bundle|bundle|features|non-domestic|manufacturer warranty|item height|item length|item width)/i;
async function specs(env, q) {
  const out = { q, at: new Date().toISOString(), ebay: null, icecat: null };
  let ids = { gtin: null, mpn: null, brand: null };
  try {
    const token = await ebayToken(env);
    const s = await (await fetch('https://api.ebay.com/buy/browse/v1/item_summary/search?' + new URLSearchParams({ q, limit: '6' }), { headers: EBH(token) })).json();
    const qt = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = (s.itemSummaries || []).filter(it => qt.every(w => it.title.toLowerCase().replace(/\s+/g, '').includes(w.replace(/\s+/g, '')))).slice(0, 3);
    const counts = {}, images = [];
    for (const h of hits) {
      const it = await (await fetch('https://api.ebay.com/buy/browse/v1/item/' + encodeURIComponent(h.itemId), { headers: EBH(token) })).json();
      (it.localizedAspects || []).forEach(a => { if (!SKIP.test(a.name) && a.value && a.value.length < 120) { const k = a.name + '\u0000' + a.value; counts[k] = (counts[k] || 0) + 1; } });
      if (it.image?.imageUrl) images.push(it.image.imageUrl);
      ids.gtin = ids.gtin || (it.gtin && /^\d{8,14}$/.test(it.gtin) ? it.gtin : null);
      ids.mpn = ids.mpn || (it.mpn && !/does not apply/i.test(it.mpn) ? it.mpn : null);
      ids.brand = ids.brand || it.brand || null;
    }
    // keep the most common value for each detail across listings
    const best = {};
    Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => { const [name, val] = k.split('\u0000'); if (!best[name]) best[name] = { v: val, n }; });
    const aspects = Object.entries(best).slice(0, 16).map(([k, o]) => [k, o.v, o.n]);
    if (aspects.length || images.length) out.ebay = { aspects, images: images.slice(0, 3), listings: hits.length };
  } catch (e) { out.ebayError = String(e.message || e); }
  try {
    const user = env.ICECAT_USER || 'openicecat-live';
    const p = ids.gtin ? { GTIN: ids.gtin } : (ids.brand && ids.mpn ? { Brand: ids.brand, ProductCode: ids.mpn } : null);
    if (p) {
      const r = await fetch('https://live.icecat.biz/api?' + new URLSearchParams({ lang: 'EN', shopname: user, content: '', ...p }));
      const j = await r.json(); const d = j.data;
      if (d?.GeneralInfo) {
        const feats = [];
        (d.FeaturesGroups || []).forEach(g => (g.Features || []).forEach(f => { const n = f.Feature?.Name?.Value, v = f.PresentationValue; if (n && v && feats.length < 30) feats.push([n, v]); }));
        out.icecat = { title: d.GeneralInfo.Title, brand: d.GeneralInfo.Brand, released: d.GeneralInfo.ReleaseDate || null, specs: feats, images: (d.Gallery || []).slice(0, 4).map(x => x.Pic || x.Pic500x500).filter(Boolean), id: d.GeneralInfo.IcecatId };
      }
    }
  } catch (e) { out.icecatError = String(e.message || e); }
  return out;
}
