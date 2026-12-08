// Collects real eBay listings (with shipping to the Maldives) for every product in the guide, using eBay's official Browse API.
// Runs weekly from GitHub Actions. Needs repo secrets EBAY_CLIENT_ID and EBAY_CLIENT_SECRET (free eBay developer keys).
// Output: data/ebay.json { updated, items: { "phone:ip16p": { used:{n,low,med,top:[...]}, new:{...} } } }  (USD, item + shipping)
import fs from 'node:fs';
import vm from 'node:vm';
const ID = process.env.EBAY_CLIENT_ID, SECRET = process.env.EBAY_CLIENT_SECRET;
if (!ID || !SECRET) { console.log('EBAY_CLIENT_ID / EBAY_CLIENT_SECRET not set: skipping.'); process.exit(0); }
const ONLY = process.env.EBAY_ONLY || '';
const DELAY = 400;
const CAT = { phone: '9355', laptop: '175672', tablet: '171485', watch: '178893', camera: '31388', audio: '112529', console: '139971' };
const SUBCAT = { Drone: '179697', Action: '101270', '360': '101270', Speaker: '111694' };
// ---- load the catalog from index.html ----
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const a = html.indexOf('/*CATALOG-START*/'), b = html.indexOf('/*CATALOG-END*/');
if (a < 0 || b < 0) throw new Error('Catalog markers not found in index.html');
const ctx = { esc: s => s };
vm.createContext(ctx);
vm.runInContext(html.slice(a, b) + '\n;globalThis.__c = {PHONES, LAPTOPS, ITEMS};', ctx);
const { PHONES, LAPTOPS, ITEMS } = ctx.__c;
const products = [
  ...PHONES.map(p => ({ kind: 'phone', p })),
  ...LAPTOPS.map(p => ({ kind: 'laptop', p })),
  ...ITEMS.map(p => ({ kind: p.cat, p })),
].filter(x => !ONLY || `${x.kind}:${x.p.id}` === ONLY);

// ---- helpers ----
const norm = s => ' ' + String(s).toLowerCase().replace(/&amp;/g, '&').replace(/pro\s*\+/g, ' pro plus ').replace(/[^a-z0-9]+/g, ' ')
  .replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/(pro|max|plus|ultra|mini)/g, ' $1 ').replace(/\s+/g, ' ').trim() + ' ';
const QOVR = {ipad11:'iPad A16', ps5:'PS5', ps5pro:'PS5 Pro', np3:'Nothing Phone 3', ear3:'Nothing Ear 3', ipse3:'iPhone SE 2022', 'ip-duo':'iPhone Duo'};
const queryOf = (p, k) => QOVR[p.id] || (k==='laptop' ? p.n.replace(/[()"]/g,' ').replace(/\b1[345]\.?\d?\b(?= )/,'').replace(/\s+/g,' ').trim() : p.n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/"/g, '').trim());
const FILLER = new Set(['apple', 'samsung', 'google', 'galaxy', 'the', 'with', 'and', 'drone', 'kit', 'lens']);
const VARIANTS = ['pro', 'max', 'plus', 'ultra', 'mini', 'fe', 'lite', 'air', 'neo', 'edge', 'fold', 'flip', 'se', 'oled', 'digital', 'slim', 'nc'];
const JUNK = {
  common: ['case', 'cover', 'tempered', 'protector', 'charger', 'cable', 'adapter', 'sticker', 'skin', 'holder', 'stand only', 'box only', 'empty box', 'dummy', 'replica', 'clone', 'copy', 'for parts', 'parts only', 'broken', 'not working', 'faulty', 'wanted', 'looking for', 'buying', 'housing', 'back glass', 'lcd', 'display only', 'motherboard', 'repair'],
  phone: ['strap', 'pouch', 'ring light', 'tripod', 'lens protector', 'camera lens'],
  watch: ['strap only', 'band only', 'screen protector'],
  laptop: ['sleeve', 'bag', 'keyboard cover', 'ram only', 'ssd only'],
  camera: ['battery grip', 'tripod', 'bag', 'filter', 'mount', 'cage', 'strap', 'lens cap'],
  tablet: ['keyboard case', 'pencil only', 'pen only', 'stylus'],
  audio: ['ear tips', 'eartips', 'case only', 'replacement'],
  console: ['controller only', 'wireless controller', 'controller for', 'dualsense', 'charging station', 'stand for', 'game only', 'cd only', 'disc only', 'skin', 'cooling fan', 'headset'],
};
function matches(title, p, kind) {
  const t = norm(title), tc = t.replace(/ /g, '');
  const qTokens = norm(queryOf(p, kind)).trim().split(' ').filter(w => w && !FILLER.has(w));
  for (const w of qTokens) if (!t.includes(' ' + w + ' ') && !tc.includes(w)) return false;
  const q = norm(queryOf(p, kind));
  for (const v of VARIANTS) if (t.includes(' ' + v + ' ') && !q.includes(' ' + v + ' ')) return false;
  // phones: reject a different model number, e.g. "iPhone 17" when looking for "iPhone 16"
  if (kind === 'phone') {
    const nums = q.match(/ \d{1,2} /g)?.map(x => x.trim()) || [];
    const w = t.trim().split(' ');
    for (let i = 0; i < w.length; i++) {
      if (/^\d{1,2}$/.test(w[i]) && +w[i] >= 5 && +w[i] <= 30 && !nums.includes(w[i]) && !/^(gb|tb|mp|w|mah|hz|months?|days?|years?|yrs?|pcs|percent)$/.test(w[i + 1] || '')) return false;
    }
  }
  for (const j of [...JUNK.common, ...(JUNK[kind] || [])]) if (t.includes(' ' + j + ' ')) return false;
  return true;
}

const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const tok = await (await fetch('https://api.ebay.com/identity/v1/oauth2/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: 'Basic ' + Buffer.from(ID + ':' + SECRET).toString('base64') },
  body: 'grant_type=client_credentials&scope=' + encodeURIComponent('https://api.ebay.com/oauth/api_scope'),
})).json();
if (!tok.access_token) { console.error('eBay token failed', tok); process.exit(1); }

async function search(q, cat, cond) {
  const filter = [`conditions:{${cond}}`, 'buyingOptions:{FIXED_PRICE}', 'deliveryCountry:MV'].join(',');
  const u = 'https://api.ebay.com/buy/browse/v1/item_summary/search?' + new URLSearchParams({ q, category_ids: cat, filter, sort: 'price', limit: '50' });
  const r = await fetch(u, { headers: { Authorization: 'Bearer ' + tok.access_token, 'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US', 'X-EBAY-C-ENDUSERCTX': 'contextualLocation=country%3DMV' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await r.json()).itemSummaries || [];
}
function pick(rows, p, kind, ref, used) {
  const out = [];
  for (const it of rows) {
    if (it.price?.currency !== 'USD') continue;
    const price = +it.price.value, ship = it.shippingOptions?.[0]?.shippingCost ? +it.shippingOptions[0].shippingCost.value : null;
    if (ship == null) continue; // no shipping price to the Maldives shown: skip
    if (!matches(it.title, p, kind)) continue;
    const tot = price + ship;
    if (ref && (tot < ref * (used ? 0.15 : 0.45) || tot > ref * (used ? 1.6 : 2.0))) continue;
    out.push({ t: it.title.slice(0, 90), p: Math.round(price), s: Math.round(ship), u: it.itemWebUrl, c: it.condition || (used ? 'Used' : 'New'), fb: it.seller?.feedbackPercentage ? +it.seller.feedbackPercentage : null });
  }
  if (!out.length) return null;
  const kept = out.filter(x => !x.fb || x.fb >= 97);
  const use = kept.length ? kept : out;
  const tots = use.map(x => x.p + x.s);
  return { n: use.length, low: Math.min(...tots), med: Math.round(median(tots)), top: use.sort((a, b) => (a.p + a.s) - (b.p + b.s)).slice(0, 3) };
}
const items = {}; let ok = 0, failed = 0;
for (const { kind, p } of products) {
  const q = queryOf(p, kind) + (kind === 'phone' ? ' unlocked' : '');
  const cat = SUBCAT[p.sub] || CAT[kind] || '0', ref = p.usd || p.launch * 0.6;
  try {
    const used = pick(await search(q, cat, 'USED'), p, kind, ref, true); await sleep(DELAY);
    const nw = pick(await search(q, cat, 'NEW'), p, kind, ref, false); await sleep(DELAY);
    if (used || nw) items[kind + ':' + p.id] = { used, new: nw };
    ok++;
  } catch (e) { failed++; console.log('fail', kind, p.id, e.message); await sleep(2000); }
}
fs.writeFileSync(new URL('../data/ebay.json', import.meta.url), JSON.stringify({ updated: new Date().toISOString(), ok, failed, source: 'eBay Browse API, eBay US, fixed price, ships to the Maldives; prices in USD incl. shipping', items }));
console.log('eBay done', ok, 'ok,', failed, 'failed,', Object.keys(items).length, 'with listings');
