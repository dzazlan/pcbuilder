// iBay price collector, runs in your browser while you're on ibay.com.mv
// Reads the product list from the live guide, searches iBay politely (one search every ~2 s),
// then downloads ibay.json. Upload that file to the repo's data/ folder to update the app.
(async()=>{
if(!/ibay\.com\.mv$/.test(location.hostname)){ alert('Open ibay.com.mv first, then run this again.'); return; }
window.__ibay={done:0,total:0,items:{},fail:0,running:true};
const box=document.createElement('div'); box.style.cssText='position:fixed;z-index:99999;right:12px;bottom:12px;background:#0e9f8e;color:#fff;padding:12px 16px;border-radius:14px;font:600 14px system-ui;box-shadow:0 8px 24px #0005';
box.textContent='Loading product list…'; document.body.appendChild(box);
const html=await (await fetch('https://dzazlan.github.io/pcbuilder/assets/catalog.js?'+Date.now())).text();
const a=html.indexOf('/*CATALOG-START*/'), b=html.indexOf('/*CATALOG-END*/');
const esc=s=>s; const cat=(0,eval)('(()=>{'+html.slice(a,b)+';return {PHONES,LAPTOPS,ITEMS};})()');
const LIST=[...cat.PHONES.map(p=>['phone',p]),...cat.LAPTOPS.map(p=>['laptop',p]),...cat.ITEMS.map(p=>[p.cat,p])].map(([k,p])=>({k,id:p.id,n:p.n,sub:p.sub||'',ref:(p.usd||(p.launch||0)*0.6)}));
const ONLY = window.__ibayOnly; if(ONLY){ for(let i=LIST.length-1;i>=0;i--) if(!ONLY.includes(LIST[i].k+':'+LIST[i].id)) LIST.splice(i,1); }
const RATE=15.42; const CID={phone:13,laptop:7,tablet:226,watch:793,camera:10,audio:51,console:107};
const norm = s => ' ' + String(s).toLowerCase().replace(/&amp;/g, '&').replace(/pro\s*\+/g, ' pro plus ').replace(/[^a-z0-9]+/g, ' ')
  .replace(/([a-z])(\d)/g, '$1 $2').replace(/(\d)([a-z])/g, '$1 $2').replace(/(pro|max|plus|ultra|mini)/g, ' $1 ').replace(/\s+/g, ' ').trim() + ' ';
const QOVR = {ipad11:'iPad A16', ps5:'PS5', ps5pro:'PS5 Pro', np3:'Nothing Phone 3', ear3:'Nothing Ear 3', ipse3:'iPhone SE 2022', 'ip-duo':'iPhone Duo'};
const queryOf = p => QOVR[p.id] || (p.k==='laptop' ? p.n.replace(/[()"]/g,' ').replace(/\b1[345]\.?\d?\b(?= )/,'').replace(/\s+/g,' ').trim() : p.n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/"/g, '').trim());
const FILLER = new Set(['apple', 'samsung', 'google', 'galaxy', 'the', 'with', 'and', 'drone', 'kit', 'lens']);
const VARIANTS = ['pro', 'max', 'plus', 'ultra', 'mini', 'fe', 'lite', 'air', 'neo', 'edge', 'fold', 'flip', 'se', 'oled', 'digital', 'slim', 'nc'];
const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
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
  const qTokens = norm(queryOf(p)).trim().split(' ').filter(w => w && !FILLER.has(w));
  for (const w of qTokens) if (!t.includes(' ' + w + ' ') && !tc.includes(w)) return false;
  const q = norm(queryOf(p));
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
    const tm = blk.match(/<h5>\s*<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/) || blk.match(/<h5>\s*<a ()[^>]*>([\s\S]*?)<\/a>/) || [];
    const title = tm[2], href = tm[1] ? new URL(tm[1].replace(/&amp;/g,'&'), 'https://ibay.com.mv/').href : '';
    const cond = (blk.match(/Item Condition:(?:&nbsp;|\s)*([^<]+)/) || [])[1] || '';
    const price = (blk.match(/class="currency">MVR<\/span>\s*([\d,]+(?:\.\d+)?)/) || [])[1];
    if (title && price) { const t = title.replace(/<[^>]+>/g, '').replace(/&amp;/g,'&').trim(); const gm = t.match(/\b(64|128|256|512)\s*gb\b|\b(1|2)\s*tb\b/i);
      out.push({ title: t, url: href, used: /used/i.test(cond), price: parseFloat(price.replace(/,/g, '')), gb: gm ? (gm[1] ? +gm[1] : +gm[2]*1024) : null }); }
  }
  return out;
}
function stats(list) {
  if (!list.length) return null;
  const med = median(list.map(x => x.price));
  const kept = list.filter(x => x.price >= med * 0.45 && x.price <= med * 2.2);
  if (!kept.length) return null;
  const prices = kept.map(x => x.price);
  return { n: kept.length, low: Math.min(...prices), med: median(prices) };
}
window.__ibay.total=LIST.length;
for(const it of LIST){ const p={n:it.n,sub:it.sub,id:it.id,k:it.k}; const q=queryOf(p); const cid=it.sub==='Drone'?468:CID[it.k]||0;
  const url='https://ibay.com.mv/index.php?'+new URLSearchParams({page:'search',s_res:'GO',quick:'1',q,stype:'all',cid});
  try{ const r=await fetch(url); if(!r.ok) throw new Error(r.status); const page=await r.text();
    let rows=parse(page).filter(x=>matches(x.title,p,it.k)); const ref=it.ref*RATE; if(ref) rows=rows.filter(x=>x.price>=ref*(x.used?0.15:0.45)&&x.price<=ref*(x.used?1.6:2.2));
    const st={}; for(const g of [...new Set(rows.filter(x=>!x.used&&x.gb).map(x=>x.gb))]){ const s=stats(rows.filter(x=>!x.used&&x.gb===g)); if(s) st[g]=s; }
    const ns=stats(rows.filter(x=>!x.used)), us=stats(rows.filter(x=>x.used));
    const ok=x=>{ const s=x.used?us:ns; return s && x.price>=s.med*0.45 && x.price<=s.med*2.2; };
    const top=rows.filter(ok).sort((a,b)=>a.price-b.price).slice(0,3).map(x=>({t:x.title.slice(0,90),p:x.price,u:x.url,used:x.used,gb:x.gb}));
    window.__ibay.items[it.k+':'+it.id]={q,new:ns,used:us,...(Object.keys(st).length?{st}:{}),...(top.length?{top}:{})};
  }catch(e){ window.__ibay.fail++; }
  window.__ibay.done++; box.textContent=`iBay prices: ${window.__ibay.done}/${LIST.length}…`; await new Promise(r=>setTimeout(r,1500+Math.random()*800)); }

window.__ibay.running=false;
const data={updated:new Date().toISOString(), ok:window.__ibay.done-window.__ibay.fail, failed:window.__ibay.fail, source:'ibay.com.mv first results page, asking prices', items:window.__ibay.items};
window.__ibay.json=JSON.stringify(data,null,1);
if(!window.__ibayNoDownload){ const u=URL.createObjectURL(new Blob([window.__ibay.json],{type:'application/json'})); const l=document.createElement('a'); l.href=u; l.download='ibay.json'; l.click(); }
box.textContent=`Done: ${data.ok} searches. ibay.json downloaded. Upload it to the repo's data folder.`; setTimeout(()=>box.remove(),15000);
})();
