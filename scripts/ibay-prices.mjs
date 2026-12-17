// Collects typical Malé asking prices from iBay for every product in the guide.
// Runs once a day from GitHub Actions. Polite: one request every ~3 seconds, first results page only.
// Output: data/ibay.json  { updated, ok, failed, items: { "phone:ip16p": { q, url, new:{n,low,med}, used:{n,low,med} } } }
import fs from 'node:fs';
import vm from 'node:vm';

const RATE = 15.42; // MVR per USD, only used for sanity checks
const UA = 'JazlansBuyingGuideBot/1.0 (+https://dzazlan.github.io/pcbuilder/; once a day)';
const CID = { phone: 13, laptop: 7, tablet: 226, watch: 793, camera: 10, audio: 51, console: 107 };
const DELAY = +process.env.IBAY_DELAY_MS || 3000;
const ONLY = process.env.IBAY_ONLY || ''; // e.g. "phone:ip16p" for a quick test

// ---- load the catalog from assets/catalog.js ----
const html = fs.readFileSync(new URL('../assets/catalog.js', import.meta.url), 'utf8');
const a = html.indexOf('/*CATALOG-START*/'), b = html.indexOf('/*CATALOG-END*/');
if (a < 0 || b < 0) throw new Error('Catalog markers not found in assets/catalog.js');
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
function parse(page) {
  const out = [];
  for (const blk of page.split('latest-list-item').slice(1)) {
    const title = (blk.match(/<h5>\s*<a [^>]*>([\s\S]*?)<\/a>/) || [])[1];
    const cond = (blk.match(/Item Condition:(?:&nbsp;|\s)*([^<]+)/) || [])[1] || '';
    const price = (blk.match(/class="currency">MVR<\/span>\s*([\d,]+(?:\.\d+)?)/) || [])[1];
    if (title && price) out.push({ title: title.replace(/<[^>]+>/g, '').trim(), used: /used/i.test(cond), price: parseFloat(price.replace(/,/g, '')) });
  }
  return out;
}
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
function stats(list) {
  if (!list.length) return null;
  const med = median(list.map(x => x.price));
  const kept = list.filter(x => x.price >= med * 0.45 && x.price <= med * 2.2);
  if (!kept.length) return null;
  const prices = kept.map(x => x.price);
  return { n: kept.length, low: Math.min(...prices), med: median(prices) };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---- run ----
const outFile = new URL('../data/ibay.json', import.meta.url);
let prev = { items: {} };
try { prev = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch {}
const items = ONLY ? {...prev.items} : {}; let ok = 0, failed = 0;
if(!products.length) throw new Error('No matching catalog products');
for (const [i, { kind, p }] of products.entries()) {
  const key = `${kind}:${p.id}`, q = queryOf(p, kind);
  const cid = p.sub === 'Drone' ? 468 : CID[kind] || 0;
  const url = 'https://ibay.com.mv/index.php?' + new URLSearchParams({ page: 'search', s_res: 'GO', quick: '1', q, stype: 'all', cid });
  try {
    const res = await fetch(url, { signal:AbortSignal.timeout(15000), headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const page = await res.text();
    if (!page.includes('latest-list-item') && !/0 listings|No listings|no results/i.test(page)) throw new Error('unexpected page');
    let rows = parse(page).filter(r => matches(r.title, p, kind));
    // sanity check against the official / launch price so a "MVR 1,400 Ultra" never counts
    const ref = (p.usd || (p.launch || 0) * 0.6) * RATE;
    if (ref) rows = rows.filter(r => r.price >= ref * (r.used ? 0.15 : 0.45) && r.price <= ref * (r.used ? 1.6 : 2.2));
    const n = stats(rows.filter(r => !r.used)), u = stats(rows.filter(r => r.used));
    items[key] = { q, url, at:new Date().toISOString(), new: n, used: u };
    ok++;
    console.log(`${i + 1}/${products.length} ${key}: new ${n ? n.med + ' (' + n.n + ')' : '-'} · used ${u ? u.med + ' (' + u.n + ')' : '-'}`);
  } catch (e) {
    failed++;
    if (prev.items?.[key]) items[key] = { ...prev.items[key], at:prev.items[key].at || (!prev.items[key].stale ? prev.updated : null), stale: true };
    console.log(`${i + 1}/${products.length} ${key}: FAILED ${e.message}`);
  }
  await sleep(DELAY + Math.random() * 1000);
}
if (!ONLY && ok < products.length * 0.5) {
  console.error(`Only ${ok}/${products.length} searches worked. iBay may be blocking this server. Keeping the old file.`);
  process.exit(1);
}
if(ONLY){console.log('Single-product dry run; dataset unchanged.');process.exit(failed?1:0);}
const data = { updated: new Date().toISOString(), ok, failed, source: 'ibay.com.mv first results page, asking prices', items };
fs.mkdirSync(new URL('../data/', import.meta.url), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(data, null, 1));
console.log(`Done: ${ok} ok, ${failed} failed.`);
