// Live prices for Jazlan's Buying Guide — a Cloudflare Worker (free plan is plenty).
// Endpoints:  /ebay?q=iphone+13&cond=used|new   → cheapest eBay listings that ship to the Maldives
//             /ibay?q=iphone+13                 → iBay Malé listings (first results page)
//             /specs?q=redmibook+pro+14         → specs + photos: eBay listing details, then Open Icecat by barcode/part number
//             /health                           → shows which keys are set (no secrets shown)
// Secrets (Workers → Settings → Variables): EBAY_CLIENT_ID, EBAY_CLIENT_SECRET, optional ICECAT_USER (free Open Icecat username)
const ALLOW = ['https://dzazlan.github.io', 'http://localhost:8765'];
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
let token = null, tokenExp = 0;
const buckets = new Map();
function burstAllowed(ip){
  const now=Date.now();
  if(buckets.size>=2000){for(const [k,v] of buckets)if(now-v.at>60000)buckets.delete(k);if(buckets.size>=2000&&!buckets.has(ip))return false;}
  const v=buckets.get(ip);
  if(!v||now-v.at>60000){buckets.set(ip,{at:now,n:1});return true;}
  return ++v.n<=30;
}
function safeURL(value,hostRegex){
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&hostRegex.test(u.hostname)?u.href:null;}catch{return null;}
}
const EBAY_HOST=/^(?:[a-z0-9-]+\.)*ebay\.com$/i;
const IBAY_HOST=/^(?:www\.)?ibay\.com\.mv$/i;
const timeoutFetch=(url,init={})=>fetch(url,{...init,signal:AbortSignal.timeout(12000)});


export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '';
    const cors = { ...(ALLOW.includes(origin)?{'Access-Control-Allow-Origin':origin}:{}), 'Access-Control-Allow-Methods':'GET, OPTIONS','Vary':'Origin','X-Content-Type-Options':'nosniff' };
    const json=(o,st=200,ttl=0)=>new Response(JSON.stringify(o),{status:st,headers:{...cors,'Content-Type':'application/json; charset=utf-8','Cache-Control':ttl?'public, max-age='+ttl:'no-store'}});
    if(origin&&!ALLOW.includes(origin))return json({error:'Origin not allowed'},403);
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(req.method!=='GET')return json({error:'Method not allowed'},405);
    const url=new URL(req.url);
    if(!['/health','/ebay','/ibay','/specs'].includes(url.pathname))return json({error:'Not found'},404);
    const ip=req.headers.get('CF-Connecting-IP')||'unknown';
    if(!burstAllowed(ip))return json({error:'Too many requests'},429);
    if(env.RATE_LIMITER){const {success}=await env.RATE_LIMITER.limit({key:ip});if(!success)return json({error:'Too many requests'},429);}
    if(url.pathname==='/health')return json({ok:true,ebay:!!(env.EBAY_CLIENT_ID&&env.EBAY_CLIENT_SECRET),icecat:!!env.ICECAT_USER});
    const raw=url.searchParams.get('q')||'';
    if(raw.length>100||/[\u0000-\u001f]/.test(raw))return json({error:'Invalid search'},400);
    const q=raw.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
    if(q.length<2||q.length>100)return json({error:'Search must contain 2–100 characters'},400);
    const cond=url.searchParams.get('cond')||'used';
    if(url.pathname==='/ebay'&&!['used','new'].includes(cond))return json({error:'Invalid condition'},400);
    const canonical=new URL(url.origin+url.pathname);
    canonical.searchParams.set('q',q);if(url.pathname==='/ebay')canonical.searchParams.set('cond',cond);
    const cache=caches.default,key=new Request(canonical);
    const hit=await cache.match(key);
    if(hit){const r=new Response(hit.body,hit);r.headers.delete('Access-Control-Allow-Origin');Object.entries(cors).forEach(([k,v])=>r.headers.set(k,v));return r;}
    let res;
    try{
      if(url.pathname==='/ebay')res=json(await ebay(env,q,cond==='new'?'NEW':'USED'),200,10800);
      else if(url.pathname==='/ibay')res=json(await ibay(q),200,10800);
      else res=json(await specs(env,q),200,86400);
    }catch{return json({error:'Upstream source unavailable'},502);}
    ctx.waitUntil(cache.put(key,res.clone()));
    return res;
  },
};

async function ebayToken(env) {
  if (!env.EBAY_CLIENT_ID || !env.EBAY_CLIENT_SECRET) throw new Error('eBay keys not set');
  if (!token || Date.now() > tokenExp) {
    const r = await timeoutFetch('https://api.ebay.com/identity/v1/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: 'Basic ' + btoa(env.EBAY_CLIENT_ID + ':' + env.EBAY_CLIENT_SECRET) }, body: 'grant_type=client_credentials&scope=' + encodeURIComponent('https://api.ebay.com/oauth/api_scope') });
    if(!r.ok)throw new Error('eBay authentication unavailable');const t = await r.json(); if (!t.access_token) throw new Error('eBay token failed');
    token = t.access_token; tokenExp = Date.now() + (t.expires_in - 120) * 1000;
  }
  return token;
}
const EBH = t => ({ Authorization: 'Bearer ' + t, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US', 'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DMV' });

async function ebay(env, q, cond) {
  const token = await ebayToken(env);
  const u = 'https://api.ebay.com/buy/browse/v1/item_summary/search?' + new URLSearchParams({ q, filter: `conditions:{${cond}},buyingOptions:{FIXED_PRICE},deliveryCountry:MV`, sort: 'price', limit: '40' });
  const r = await timeoutFetch(u, { headers: { Authorization: 'Bearer ' + token, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US', 'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DMV' } });
  if (!r.ok) throw new Error('eBay HTTP ' + r.status);
  const items = ((await r.json()).itemSummaries || []).map(it => ({
    t: it.title, p: +it.price?.value, cur: it.price?.currency, s: it.shippingOptions?.[0]?.shippingCost?.currency==='USD' ? +it.shippingOptions[0].shippingCost.value : null,
    u: safeURL(it.itemWebUrl,EBAY_HOST), c: it.condition || '', img: it.image?.imageUrl || '', fb: it.seller?.feedbackPercentage ? +it.seller.feedbackPercentage : null,
  })).filter(x => x.cur === 'USD' && x.u && Number.isFinite(x.s) && x.s>=0 && Number.isFinite(x.p) && x.p>0 && (cond==='NEW'?/^new$/i.test(x.c):/used|pre-owned/i.test(x.c)));
  return { q, cond, at: new Date().toISOString(), items };
}

async function ibay(q) {
  const u = 'https://ibay.com.mv/index.php?' + new URLSearchParams({ page: 'search', s_res: 'GO', quick: '1', q, stype: 'all' });
  const r = await timeoutFetch(u, { headers: { 'User-Agent': UA, 'Accept': 'text/html', 'Accept-Language': 'en' } });
  if (!r.ok) throw new Error('iBay HTTP ' + r.status);
  const page = await r.text(), items = []; if(!page.includes('latest-list-item')&&!/0 listings|No listings|no results/i.test(page))throw new Error('Unexpected iBay response');
  for (const blk of page.split('latest-list-item').slice(1)) {
    const tm = blk.match(/<h5>\s*<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const cond = (blk.match(/Item Condition:(?:&nbsp;|\s)*([^<]+)/) || [])[1] || '';
    const price = (blk.match(/class="currency">MVR<\/span>\s*([\d,]+(?:\.\d+)?)/) || [])[1];
    if (tm && price && /new|used/i.test(cond)) items.push({ t: tm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim(), u: safeURL(new URL(tm[1].replace(/&amp;/g, '&'), 'https://ibay.com.mv/').href,IBAY_HOST), used: /used/i.test(cond), p: parseFloat(price.replace(/,/g, '')) });
  }
  return { q, at: new Date().toISOString(), items:items.filter(x=>x.u&&Number.isFinite(x.p)&&x.p>0) };
}

// ---- specs: eBay item details (seller-entered) + Open Icecat datasheet (brand-approved) ----
const SKIP = /^(condition|seller notes|return|warranty|country|region|mpn|upc|ean|isbn|unit|california|type of|custom bundle|bundle|features|non-domestic|manufacturer warranty|item height|item length|item width)/i;
async function specs(env, q) {
  const out = { q, at: new Date().toISOString(), ebay: null, icecat: null };
  let ids = { gtin: null, mpn: null, brand: null };
  try {
    const token = await ebayToken(env);
    const s = await (await timeoutFetch('https://api.ebay.com/buy/browse/v1/item_summary/search?' + new URLSearchParams({ q, limit: '6' }), { headers: EBH(token) })).json();
    const qt = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = (s.itemSummaries || []).filter(it => qt.every(w => it.title.toLowerCase().replace(/\s+/g, '').includes(w.replace(/\s+/g, '')))).slice(0, 3);
    const counts = {}, images = [];
    for (const h of hits) {
      const it = await (await timeoutFetch('https://api.ebay.com/buy/browse/v1/item/' + encodeURIComponent(h.itemId), { headers: EBH(token) })).json();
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
  } catch (e) { out.ebayError = 'Source unavailable'; }
  try {
    const user = env.ICECAT_USER || 'openicecat-live';
    const p = ids.gtin ? { GTIN: ids.gtin } : (ids.brand && ids.mpn ? { Brand: ids.brand, ProductCode: ids.mpn } : null);
    if (p) {
      const r = await timeoutFetch('https://live.icecat.biz/api?' + new URLSearchParams({ lang: 'EN', shopname: user, content: '', ...p }));
      const j = await r.json(); const d = j.data;
      if (d?.GeneralInfo) {
        const feats = [];
        (d.FeaturesGroups || []).forEach(g => (g.Features || []).forEach(f => { const n = f.Feature?.Name?.Value, v = f.PresentationValue; if (n && v && feats.length < 30) feats.push([n, v]); }));
        out.icecat = { title: d.GeneralInfo.Title, brand: d.GeneralInfo.Brand, released: d.GeneralInfo.ReleaseDate || null, specs: feats, images: (d.Gallery || []).slice(0, 4).map(x => x.Pic || x.Pic500x500).filter(Boolean), id: d.GeneralInfo.IcecatId };
      }
    }
  } catch (e) { out.icecatError = 'Source unavailable'; }
  return out;
}
