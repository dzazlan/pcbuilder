/* =====================================================================
   GENERIC CATEGORY VIEWS (cameras, tablets, watches, audio, consoles)
   + CREDIT / PAY MONTHLY
   ===================================================================== */
const isCat = k => !!CATS[k];
function cs(kind){ G.c = G.c || {}; if(!G.c[kind]){ const c = CATS[kind]; G.c[kind] = {view:'find', budget:c.def, src:'any', use:c.uses[0].id, results:false, q:'', fb:'All', sort:'new', sub:'All', pos:'any'}; } return G.c[kind]; }
const stOf = k => k==='phone' ? G.phone : k==='laptop' ? G.laptop : cs(k);
const catItems = k => ITEMS.filter(i=>i.cat===k);
const cmpArr = k => (G.cmp[k] = G.cmp[k] || []);
function budGet(k){ return k==='phone'?G.phone.budget : k==='up'?G.phone.upBudget : k==='laptop'?G.laptop.budget : cs(k).budget; }
function budSet(k,v){ if(k==='phone') G.phone.budget=v; else if(k==='up') G.phone.upBudget=v; else if(k==='laptop') G.laptop.budget=v; else cs(k).budget=v; }

function catSvg(p, kind){
  const c = CAT_COL[p.b] || '#475569', s = p.sub || '';
  let inner = '';
  if(kind==='camera'){
    if(s==='Action'||s==='Waterproof') inner = `<rect x="45" y="50" width="110" height="80" rx="14" fill="${c}"/><circle cx="100" cy="90" r="28" fill="#111"/><circle cx="100" cy="90" r="17" fill="#1e3a8a"/><circle cx="92" cy="82" r="5" fill="#fff" opacity=".6"/><rect x="120" y="56" width="26" height="10" rx="3" fill="#e11d48"/>`;
    else if(s==='360') inner = `<rect x="78" y="22" width="44" height="130" rx="18" fill="${c}"/><circle cx="100" cy="58" r="16" fill="#111"/><circle cx="100" cy="58" r="9" fill="#334155"/><rect x="86" y="88" width="28" height="22" rx="4" fill="#0f172a"/>`;
    else if(s==='Drone') inner = `<line x1="40" y1="40" x2="160" y2="140" stroke="${c}" stroke-width="10" stroke-linecap="round"/><line x1="160" y1="40" x2="40" y2="140" stroke="${c}" stroke-width="10" stroke-linecap="round"/><rect x="78" y="70" width="44" height="40" rx="10" fill="${c}"/><circle cx="100" cy="118" r="9" fill="#111"/>${[[40,40],[160,40],[40,140],[160,140]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="6" fill="#94a3b8" opacity=".7"/>`).join('')}`;
    else if(s==='Vlog') inner = `<rect x="84" y="70" width="32" height="90" rx="12" fill="${c}"/><rect x="74" y="26" width="52" height="50" rx="16" fill="#1f2937"/><circle cx="100" cy="51" r="14" fill="#111"/><circle cx="100" cy="51" r="8" fill="#1e3a8a"/>`;
    else if(s==='Instant') inner = `<rect x="38" y="40" width="124" height="100" rx="26" fill="#a5d8ff"/><circle cx="100" cy="94" r="30" fill="#f8fafc"/><circle cx="100" cy="94" r="18" fill="#111"/><rect x="50" y="52" width="22" height="14" rx="4" fill="#fff"/>`;
    else inner = `<rect x="34" y="52" width="132" height="86" rx="12" fill="${c==='#f5c400'?'#222':c==='#cc0000'?'#1f1f1f':c}"/><rect x="74" y="38" width="44" height="18" rx="5" fill="#2b2b2b"/><rect x="34" y="52" width="26" height="86" rx="10" fill="#111" opacity=".5"/><circle cx="108" cy="96" r="36" fill="#111"/><circle cx="108" cy="96" r="25" fill="#273449"/><circle cx="100" cy="88" r="7" fill="#fff" opacity=".35"/>${s==='Compact'?'':`<rect x="140" y="44" width="10" height="8" rx="2" fill="${p.b==='Canon'?'#cc0000':p.b==='Nikon'?'#f5c400':'#888'}"/>`}`;
  } else if(kind==='tablet'){
    inner = `<rect x="40" y="20" width="120" height="150" rx="14" fill="${c==='#86868b'?'#cfd4da':'#1f2937'}"/><rect x="47" y="27" width="106" height="136" rx="8" fill="url(#gs)"/>`;
  } else if(kind==='watch'){
    inner = `<rect x="76" y="8" width="48" height="50" rx="12" fill="${c}" opacity=".85"/><rect x="76" y="122" width="48" height="52" rx="12" fill="${c}" opacity=".85"/><rect x="60" y="48" width="80" height="84" rx="${p.b==='Garmin'||p.b==='Huawei'||p.b==='Amazfit'||p.id==='gw8'||p.id==='pw4'?40:22}" fill="#111"/><rect x="67" y="55" width="66" height="70" rx="${p.b==='Garmin'||p.b==='Huawei'||p.b==='Amazfit'||p.id==='gw8'||p.id==='pw4'?33:16}" fill="url(#gs)"/><rect x="140" y="78" width="7" height="20" rx="3" fill="#555"/>`;
  } else if(kind==='audio'){
    if(p.sub==='Headphones') inner = `<path d="M50 110 V90 a50 50 0 0 1 100 0 V110" fill="none" stroke="${c}" stroke-width="12"/><rect x="34" y="96" width="36" height="58" rx="16" fill="${c}"/><rect x="130" y="96" width="36" height="58" rx="16" fill="${c}"/>`;
    else if(p.sub==='Speaker') inner = `<rect x="28" y="62" width="144" height="66" rx="33" fill="${c}"/><circle cx="100" cy="95" r="22" fill="#111" opacity=".35"/><rect x="70" y="58" width="60" height="8" rx="4" fill="#111" opacity=".4"/>`;
    else inner = `<rect x="58" y="96" width="84" height="62" rx="26" fill="#f1f5f9" stroke="#cbd5e1"/><ellipse cx="78" cy="70" rx="16" ry="20" fill="${c==='#86868b'?'#f8fafc':c}" stroke="#cbd5e1"/><rect x="72" y="80" width="10" height="28" rx="5" fill="${c==='#86868b'?'#f8fafc':c}" stroke="#cbd5e1"/><ellipse cx="122" cy="70" rx="16" ry="20" fill="${c==='#86868b'?'#f8fafc':c}" stroke="#cbd5e1"/><rect x="118" y="80" width="10" height="28" rx="5" fill="${c==='#86868b'?'#f8fafc':c}" stroke="#cbd5e1"/>`;
  } else if(kind==='console'){
    if(p.sc && p.sc.portable>50) inner = `<rect x="18" y="62" width="164" height="70" rx="20" fill="${p.b==='Nintendo'?'#111':'#1f2937'}"/><rect x="50" y="68" width="100" height="58" rx="4" fill="url(#gs)"/>${p.b==='Nintendo'?`<rect x="18" y="62" width="32" height="70" rx="14" fill="#00b2ff"/><rect x="150" y="62" width="32" height="70" rx="14" fill="#ff3c28"/>`:''}<circle cx="34" cy="88" r="7" fill="#444"/><circle cx="166" cy="104" r="7" fill="#444"/>`;
    else inner = `<rect x="64" y="14" width="${p.b==='Sony'?60:72}" height="150" rx="${p.b==='Sony'?26:8}" fill="${p.b==='Sony'?'#f8fafc':'#111'}" stroke="#cbd5e1"/>${p.b==='Sony'?`<rect x="86" y="18" width="16" height="142" rx="6" fill="#111"/>`:`<circle cx="100" cy="30" r="10" fill="#16a34a" opacity=".8"/>`}<path d="M120 140 q20 -18 40 0 q10 10 -4 18 l-10 -6 h-12 l-10 6 q-14 -8 -4 -18z" fill="#334155"/>`;
  }
  return G_SVG(`<defs><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset=".55" stop-color="#2563eb"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>${inner}
    <text x="100" y="${kind==='watch'?100:kind==='tablet'?100:186}" font-family="system-ui,Arial" font-size="12" font-weight="800" fill="${kind==='watch'||kind==='tablet'?'#fff':'#64748b'}" text-anchor="middle">${esc(p.b)}</text>`, 200, 190);
}

/* ---------- ranking ---------- */
function rankCat(kind){
  const c = CATS[kind], st = cs(kind), use = c.uses.find(u=>u.id===st.use) || c.uses[0], out = [];
  for(const p of catItems(kind)){
    if(use.subs && !use.subs.includes(p.sub)) continue;
    if(kind==='watch' && st.pos!=='any' && p.os!=='both' && p.os!==st.pos) continue;
    const price = priceFor(p, st.src, kind); if(price==null || price > st.budget) continue;
    let q = Object.entries(use.w).reduce((a,[k,w])=>a + (p.sc[k]||0)*w, 0);
    if(p.use.includes(use.id)) q += 10;
    if(use.cheap) q += 14*(1 - price/st.budget); else q += 4*(1-price/st.budget);
    out.push({p, price, q});
  }
  out.sort((a,b)=>b.q-a.q); const top = out[0]?.q || 1;
  out.forEach(r=> r.match = Math.round(clamp(r.q,0,100)));
  return out;
}
function whyCat(p, kind){
  const c = CATS[kind], st = cs(kind), use = c.uses.find(u=>u.id===st.use) || c.uses[0], w=[], n=[];
  const keys = Object.keys(use.w).sort((a,b)=>use.w[b]-use.w[a]);
  keys.forEach(k=>{ const v=p.sc[k]||0, lab=c.keys.find(x=>x[0]===k)[1].toLowerCase();
    if(v>=88) w.push(`Excellent ${lab}`); else if(v>=72) w.push(`Good ${lab}`); else if(v>0 && v<50) n.push(`Weak ${lab}`); });
  if(kind==='camera' && p.specs.Lens==='Body only') n.push('Body only: add a lens (~$250+)');
  if(kind==='watch') (p.os==='ios'?n:w).push(p.os==='ios'?'Needs an iPhone':p.os==='android'?'Needs an Android phone':'Works with iPhone & Android');
  if(kind==='console' && p.specs.Online) n.push(p.specs.Online);
  return {w:w.slice(0,3), n:n.slice(0,2)};
}

/* ---------- views ---------- */
function viewMore(){
  const it = (g,v,i,t,d) => `<div class="item" data-g="${g}" ${v?`data-v="${v}"`:''}><div class="em">${ic(i)}</div><div><b>${t}</b><span>${d}</span></div><div class="arr">${ic('chev')}</div></div>`;
  return `<h1>More</h1><p class="lead">Other categories, buying tools and settings.</p>
  <div class="sechead" style="margin-top:8px"><h2>Categories</h2></div>
  <div class="card list">${CAT_ORDER.filter(k=>k!=='camera').map(k=>it('nav',k,CAT_IC[k],CATS[k].n,`${catItems(k).length} models · search, filter, compare`)).join('')}
    ${it('nav','pc','monitor','Gaming PCs','Build a PC from eBay parts, or check prebuilts')}</div>
  <div class="sechead"><h2>Buying tools</h2></div>
  <div class="card list">
    ${it('upgrade','','refresh','Upgrade my phone',"What you'd gain, and the upgrade cost after selling yours")}
    ${it('nav','shops','store','Compare local shops','iBay Malé prices next to official stores and eBay')}
    ${it('calc','','calc','Import cost calculator','Any currency + shipping + duty + GST, in MVR')}
    ${it('nav','resale','coins',"What's my device worth?",'Resale value from iBay used listings')}
    ${it('nav','plans','wallet','Saving plans','Save up and pay in full, with a progress tracker')}
    ${it('nav','directory','pin','Shops & service centres','Verified shops and official repair centres')}
    ${it('nav','quiz','dice','Buying quiz','Find your phone, laptop or camera in under a minute')}
    ${it('tips','','shield','Buying used safely','Checklist for eBay and Facebook Marketplace')}
  </div>
  <div class="sechead"><h2>You</h2></div>
  <div class="card list">
    ${it('nav','saved','heart','Saved products',`${G.watch.length} saved · note prices, compare saved`)}
    ${it('settings','','settings','Settings','Language, appearance, dollar rate, shipping')}
    ${it('install','','phone','Install the app','Home screen icon, works offline')}
    ${it('about','','info','About this guide','Where prices come from, and what\'s an estimate')}
  </div>`;
}
function viewCat(kind){
  const c = CATS[kind], st = cs(kind), n = cmpArr(kind).length;
  const seg = `<div class="seg">${[['find',ic('sparkles')+'Find'],['browse',ic('search')+'Search'],['compare',ic('scale')+`Compare${n?` (${n})`:''}`]].map(([v,t])=>`<button class="${st.view===v?'on':''}" data-g="cview" data-k="${kind}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const back = kind!=='camera' ? `<button class="back" data-g="nav" data-v="more">${ic('chevL')} More</button>` : '';
  if(st.view==='browse') return `<div class="catalog-heading"><button class="back" data-g="nav" data-v="browse">${ic('chevL')} Categories</button><h1>${esc(c.n)}</h1></div>` + seg + catBrowse(kind);
  if(st.view==='compare') return back + seg + cmpAdder(kind) + catCompare(kind);
  if(st.results){
    const R = rankCat(kind), use = c.uses.find(u=>u.id===st.use);
    return back + seg + `<button class="back" data-g="cback" data-k="${kind}">‹ Change answers</button><h1>Your top matches</h1>
      <p class="lead">Up to ${mvr(st.budget)} · ${use.n.toLowerCase()}</p>
      ${R.length ? R.slice(0,8).map(r=>catRec(r,kind)).join('') : `<div class="card empty">Nothing fits that budget. Try raising it, or choose "Used on eBay".</div>`}
      <div class="note info">Prices include ~$${c.ship} shipping and 8% GST at MVR ${G.rate}/$. Tap any result to see Malé shop links and monthly payment options.</div>`;
  }
  return back + seg + `<h1>Find ${/^[aeiou]/i.test(c.one)?'an':'a'} ${c.one}</h1><p class="lead">Pick what it's for and your budget.</p>
    ${comingSoonStrip(kind)}${discStrip(kind)}
    <h3>1 · What's it for?</h3>
    <div class="tiles">${c.uses.map(u=>`<button class="tile ${st.use===u.id?'on':''}" data-g="cuse" data-k="${kind}" data-v="${u.id}"><span class="em">${u.em}</span><b>${u.n}</b></button>`).join('')}</div>
    ${kind==='watch'?`<h2 style="font-size:17px">Your phone</h2><div class="chips" style="flex-wrap:wrap">${[['any','Show all'],['ios','I have an iPhone'],['android','I have Android']].map(([v,t])=>`<button class="chip ${st.pos===v?'on':''}" data-g="cpos" data-k="${kind}" data-v="${v}">${t}</button>`).join('')}</div>`:''}
    <h2 style="font-size:17px">2 · Budget</h2>${budgetBox(kind, st.budget, c.presets, c.min, c.max)}
    <h2 style="font-size:17px">3 · Where to buy</h2>${srcTiles(st.src,'csrc',kind)}
    <div class="go"><button class="btn pri big" data-g="cfind" data-k="${kind}">Show my matches →</button></div>`;
}
function catRec(r, kind){
  const p = r.p, w = whyCat(p, kind), st = cs(kind);
  const lab = priceInfo(p, st.src, kind).s;
  return `<div class="card rec" data-g="open" data-k="${kind}" data-v="${p.id}">
    <div class="im">${imgTag(p,kind)}</div>
    <div class="body"><div class="top2"><b>${esc(p.n)}</b><span class="tag good" style="margin:0">${r.match}/100</span></div>
      <div style="font-weight:800;margin-top:2px">${mvr(r.price)} <span class="tiny mute" style="font-weight:600">${lab}</span></div>
      <ul class="why">${w.w.map(x=>`<li>${esc(x)}</li>`).join('')}${w.n.map(x=>`<li class="neg">${esc(x)}</li>`).join('')}</ul></div></div>`;
}
function catBrowse(kind){
  const c = CATS[kind], st = cs(kind), all = catItems(kind);
  const subs = [...new Set(all.map(p=>p.sub).filter(Boolean))], brands = ['All', ...new Set(all.map(p=>p.b))];
  const q = (st.q||'').trim();
  const r0 = searchList(all, q, st, p=>(st.fb==='All'||p.b===st.fb) && (st.sub==='All'||p.sub===st.sub), kind); let list = r0.list; const note = r0.note;
  const pr = p => bestPriceV(p,kind) ?? 1e9;
  const sorts = {new:(a,b)=>(b.y*12+(b.m||6))-(a.y*12+(a.m||6)), low:(a,b)=>pr(a)-pr(b), high:(a,b)=>pr(b)-pr(a)};
  c.keys.forEach(([k])=> sorts[k] = (a,b)=>(b.sc[k]||0)-(a.sc[k]||0));
  list.sort(sorts[st.sort] || sorts.new);
  const opts = [['new','Newest'],['low','Price: low to high'],['high','Price: high to low'],...c.keys.map(([k,l])=>[k,'Best '+l.toLowerCase()])];
  return browseShell(kind, st, `Search ${c.n.toLowerCase()} by name or model`, brands, list.length, opts, subs) + note
    + `<div class="plist">${list.map(p=>gridCard(p,kind)).join('') || browseEmpty(kind, q)}</div>` + (q && list.length ? webRow(q) : '');
}
function catCompare(kind){
  const c = CATS[kind], items = cmpArr(kind).map(id=>getItem(kind,id)).filter(Boolean);
  if(!items.length) return `<div class="card empty"><div class="ei">${ic('scale')}</div><b>Nothing to compare yet</b><div class="small" style="margin-top:4px">Search above, or tick <b>Compare</b> on up to 3 ${c.n.toLowerCase()} while browsing.</div><button class="btn pri" style="margin-top:12px" data-g="cview" data-k="${kind}" data-v="browse">Browse ${c.n.toLowerCase()}</button></div>`;
  const specKeys = [...new Set(items.flatMap(p=>Object.keys(p.specs||{})))];
  const rows = [...cmpPriceRows(kind),
    ['grp','Ratings'], ...c.keys.map(([k,l])=>[l, p=>p.sc[k]>1?p.sc[k]:'—', p=>p.sc[k]>1?p.sc[k]:null]),
    ['grp','Specifications'], ['Released', p=>p.y, null], ...specKeys.map(k=>[k, p=>esc((p.specs||{})[k]||'—'), null]),
    ...(kind==='watch'?[['Works with', p=>p.os==='ios'?'iPhone only':p.os==='android'?'Android only':'iPhone & Android', null]]:[]),
  ];
  return cmpHeads(kind, items) + cmpTable(kind, items, rows) + cmpSummary(kind, items);
}
function catDetail(kind, p){
  const c = CATS[kind], u = usedUsd(p,kind), id = p.id, w = G.watch.some(x=>x.kind===kind && x.id===id), inC = cmpArr(kind).includes(id);
  const q = p.n.replace(/\s*\(.*?\)\s*/g,' ').trim(), off = p.off || CAT_OFFICIAL[p.b] || gsearch(p.b+' official store');
  const ecat = (c.ebay && c.ebay[p.sub]) || c.ebayDef;
  const pros = [], cons = [];
  c.keys.forEach(([k,l])=>{ const v=p.sc[k]; if(v>=88) pros.push(`Excellent ${l.toLowerCase()}`); else if(v>1 && v<50) cons.push(`Weak ${l.toLowerCase()}`); });
  if(kind==='camera' && p.specs.Lens==='Body only') cons.push('Lens sold separately');
  if(kind==='watch' && p.os!=='both') cons.push(p.os==='ios'?'Only works with iPhone':'Only works with Android');
  if(kind==='console' && p.specs.Online) cons.push('Online play needs a subscription');
  if(!pros.length) pros.push('Good all-rounder for the price'); if(!cons.length) cons.push('Nothing major');
  const ebaySearch = (cond, lo, hi) => { const st = SITES[S.site]||SITES.com, ps = new URLSearchParams({_nkw:q, _sop:'15', _sacat: S.site==='com'||S.site==='couk' ? ecat : '0', LH_ItemCondition: cond==='new'?'1000':'3000'});
    if(S.bin) ps.set('LH_BIN','1'); if(S.world) ps.set('LH_PrefLoc','2'); if(lo) ps.set('_udlo',Math.round(lo*st.rate)); if(hi) ps.set('_udhi',Math.round(hi*st.rate)); return `https://www.ebay.${st.dom}/sch/i.html?${ps}`; };
  return `<button class="back" data-g="close">${ic('chevL')} Back</button>
  <div class="card dhero"><div class="detail-intro"><div class="im">${imgTag(p,kind)}</div><div class="detail-identity">
    <div class="detail-brand">${esc(p.b)} · ${p.y}${p.sub?` · ${esc(p.sub)}`:''}</div><h1>${esc(p.n)}</h1>
    <div class="detail-tags">${Object.entries(p.specs||{}).slice(0,4).map(([k,v])=>`<span class="tag">${esc(v)}</span>`).join('')}</div></div></div>
    ${priceSummary(p,kind)}
    <div class="dacts">
      <button class="btn sm ${w?'pri':''}" data-g="twatch" data-k="${kind}" data-v="${id}">${ic('heart')} ${w?'Saved':'Save'}</button>
      <button class="btn sm ${inC?'pri':''}" data-g="tcmp" data-k="${kind}" data-v="${id}">${ic('scale')} ${inC?'In compare':'Compare'}</button>
      <button class="btn sm pri shop-primary" data-g="shoppick" data-k="${kind}" data-v="${id}">${ic('store')} Compare shops</button>
      <button class="btn sm" data-g="plan" data-k="${kind}" data-v="${id}">${ic('wallet')} ${planFor(kind,id)?'Saving plan':'Save up for this'}</button></div>${goodTime(kind,p)}${soonNote(kind,id)}</div>
  <details class="detail-group" open><summary>Current and recent listings</summary>
  ${listingsBlock(kind,id)}
  ${ebayListingsBlock(kind,id)}</details>
  ${finishBlock(p)}
  <details class="detail-group"><summary>Other shops and buying links</summary>
  <div class="sources">
    <div class="card src"><div class="h"><span class="em">🏬</span><b>Malé shops</b><div class="p">${(()=>{ const i=ib(kind,id), x=i?.new||i?.used; return x?`<small>${i.new?'new':'used'} on iBay</small>~${mvr(x.med)}`:'<small>live listings</small>iBay'; })()}</div></div>${ibayBlock(kind,id)}
      <div class="small mute" style="margin-top:6px">See real asking prices from Malé shops and sellers on iBay (new and used).</div>
      <div class="acts"><a class="btn sm ink" target="_blank" rel="noopener" href="${ibay(q,kind,p.sub)}">iBay Malé prices ↗</a>${['tablet','watch','audio'].includes(kind)?`<a class="btn sm" target="_blank" rel="noopener" href="${gsearch('site:dhiraagu.com.mv '+q)}">Dhiraagu</a><a class="btn sm" target="_blank" rel="noopener" href="${gsearch('site:ooredoo.mv '+q)}">Ooredoo</a>`:''}
        <a class="btn sm" target="_blank" rel="noopener" href="${gsearch(q+' price Maldives MVR')}">Malé shops</a><a class="btn sm" target="_blank" rel="noopener" href="${fbm(q)}">Facebook Marketplace</a></div>
      ${kind==='camera'&&p.sub==='Drone'?`<div class="note warn">🚁 Drones need permission to fly in many areas of the Maldives (near airports and resorts). Check the Civil Aviation Authority (MCAA) rules first.</div>`:''}</div>
    <div class="card src"><div class="h"><span class="em">🌐</span><b>Official store</b><div class="p">${p.usd?`<small>${usd(p.usd)}${p.ap?' approx':''} · delivered</small>${mvr(landed(p.usd,kind))}`:'<small>no longer sold new</small>—'}</div></div>
      ${p.usd?`<div class="small mute" style="margin-top:6px">${usd(p.usd)} = ${mvr(p.usd*G.rate)}, plus ~$${ship(kind)} shipping and 8% GST.</div>`:''}
      <div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="${off}">Official site ↗</a>${p.usd?`<button class="btn sm" data-g="calc" data-u="${p.usd}" data-k="${kind}">🧮 Exact import cost</button>`:''}</div></div>
    <div class="card src"><div class="h"><span class="em">🛒</span><b>eBay</b><div class="p">${u?`<small>used ≈ ${usd(u)} · delivered</small>${mvr(landed(u,kind))}`:'<small>too new for used deals</small>New only'}</div></div>
      <div class="acts"><a class="btn sm ink" target="_blank" rel="noopener" href="${ebaySearch('used', u?u*0.6:0, u?u*1.5:0)}">Used on eBay ↗</a><a class="btn sm" target="_blank" rel="noopener" href="${ebaySearch('new')}">New on eBay ↗</a></div></div>
  </div></details>
  ${historyBlock(kind,id)}
  ${reportsBlock(kind,p)}
  <h2>How good is it?</h2>
  <div class="card pad"><div class="bars">${c.keys.filter(([k])=>p.sc[k]>1).map(([k,l])=>`<div class="barrow"><span>${l}</span><div class="t"><i style="width:${p.sc[k]}%"></i></div><b>${p.sc[k]}</b></div>`).join('')}</div>
    <dl class="specs" style="margin-top:14px">${Object.entries(p.specs||{}).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
    <div class="proscons" style="margin-top:14px"><div><b class="up">👍 Good</b><ul>${pros.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><b class="down">👎 Not so good</b><ul>${cons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
    <div class="tiny mute" style="margin-top:10px">Scores are relative ratings out of 100 within ${esc(c.n.toLowerCase())}.</div></div>
  ${tcoBlock(kind, p, (prices(p,kind).newBest||prices(p,kind).lowest)?.v)}
  ${creditSnippet((prices(p,kind).newBest||prices(p,kind).lowest)?.v)}`;
}

/* =====================================================================
   CREDIT / PAY MONTHLY
   ===================================================================== */
const pmt = (P, ratePct, n) => { const r = ratePct/100/12; return r ? P*r/(1-Math.pow(1+r,-n)) : P/n; };
const flatPmt = (P, ratePct, n) => (P + P*ratePct/100*n/12)/n;
function creditSnippet(price){
  if(!price) return '';
  const m = pmt(price, 15, 24);
  return `<details class="card pad" style="margin-top:22px"><summary style="cursor:pointer;font-weight:700;list-style:none;display:flex;gap:10px;align-items:center">${ic('card')}<span style="flex:1">Instalment options</span><span class="tiny mute">${ic('chev')}</span></summary>
    <div class="small mute" style="margin-top:10px">Paying the full price is always cheapest. If you're considering instalments, MIB's standard 15% over 24 months would be about <b>${mvr(m)}/month</b>, <b>${mvr(m*24 + Math.max(1000,price*0.01) - price)}</b> more than paying in full (estimate incl. processing fee).</div>
    <div class="acts" style="margin-top:10px"><button class="btn sm" data-g="credit" data-u="${Math.round(price)}">See the full cost breakdown</button></div></details>`;
}
function viewCredit(){
  const c = G.credit = Object.assign({price:15000, mibRate:15, mibMonths:24, bmlMonths:12, income:'', saveMonths:6, down:0}, G.credit||{});
  const from = G.creditFrom?.detail ? getItem(G.creditFrom.detail.kind, G.creditFrom.detail.id) : null;
  return `<button class="back" data-g="crback">${ic('chevL')} ${from?esc(from.n):'Back'}</button>
  <h1>The real cost of instalments</h1>
  <p class="lead">Paying in full costs least. This shows how much more each instalment option costs, so you can decide with the full picture. Estimates from the banks' published rates, not bank offers.</p>
  <div class="card pad calc">
    <div class="rowf"><div><label class="f" style="margin-top:0" for="cr_price">Price (MVR)</label><input class="field" type="number" inputmode="numeric" id="cr_price" value="${c.price}"></div>
      <div><label class="f" style="margin-top:0" for="cr_down">Down payment (MVR)</label><input class="field" type="number" inputmode="numeric" id="cr_down" value="${c.down||''}" placeholder="0"></div></div>
    <label class="f" for="cr_income">Monthly take-home pay (optional)</label><input class="field" type="number" inputmode="numeric" id="cr_income" value="${c.income}" placeholder="e.g. 15000">
  </div>
  <div id="cr_out"></div>

  <h2>Where you can buy on credit in Malé</h2>
  <div class="card list">
    <div class="item"><div class="em">🏦</div><div><b>MIB Ujaalaa Dhiriulhun</b><span>Islamic consumer financing. You get a quotation from a shop and MIB pays the seller directly. 18 to 60 months, no guarantor. Apply online through MIB's Ujaalaa portal.</span></div></div>
    <div class="item"><div class="em">📶</div><div><b>Ooredoo shops (Malé & Hulhumalé)</b><span>Phones and accessories on MIB financing, for any network's customers with an MIB facility.</span></div></div>
    <div class="item"><div class="em">📱</div><div><b>Dhiraagu</b><span>Its own 12-month instalment plans on flagship phones: an advance payment, then monthly. Example: Galaxy S25 Ultra at MVR 30,349 full price, or MVR 4,999 advance + 12 × MVR 2,309 (about 8% more).</span></div></div>
    <div class="item"><div class="em">💳</div><div><b>BML SplitPay (BML credit cards)</b><span>At participating shops, split purchases of MVR 1,500+ into 3 to 24 months at a 9% finance rate. Ask at the till whether the shop supports SplitPay.</span></div></div>
    <div class="item"><div class="em">⚡</div><div><b>STELCO Sales Centre</b><span>Takes MIB Ujaalaa Dhiriulhun for electronics and electrical items.</span></div></div>
    <div class="item"><div class="em">🏬</div><div><b>Other electronics shops</b><span>Many shops can issue a quotation for MIB financing even if they don't advertise it. Ask before you buy.</span></div></div>
  </div>
  <div class="tiny mute" style="margin-top:8px">Partner lists change. Call the shop or bank to confirm.</div>

  <h2>💡 Smart money tips</h2>
  <div class="card pad"><ol class="small" style="margin:0;padding-left:18px;line-height:1.75">
    <li><b>Look at the total, not the monthly.</b> A small monthly payment over 48 months can cost far more in total.</li>
    <li><b>Keep the term shorter than the device's life.</b> Phones lose about half their value in 2 to 3 years, so try not to finance a phone for more than 24 months.</li>
    <li><b>Keep all repayments affordable.</b> A common rule: all loans and instalments together under about 30% of take-home pay, and a phone alone under about 10%.</li>
    <li><b>Get the lower MIB rate:</b> having your salary paid into MIB drops the rate from 15% to 13%.</li>
    <li><b>Check every fee.</b> MIB charges a processing fee (about 1%, minimum MVR 1,000), and that fee alone can make a cheap item expensive to finance.</li>
    <li><b>Last year's model or a good used one</b> often saves 20 to 40%. That's often more than the entire financing cost.</li>
    <li><b>Sell or trade in your old phone first</b> and use it as a down payment.</li>
    <li><b>Save first if you can.</b> Even saving for 3 to 6 months shortens the loan or removes it.</li>
    <li><b>Pay early when possible.</b> MIB allows early settlement from month 12.</li>
    <li><b>Keep an emergency fund.</b> Don't put your last savings into a down payment.</li>
  </ol><div class="tiny mute" style="margin-top:10px">General guidance, not financial advice. Your situation may be different.</div></div>`;
}
function creditUpdate(){
  const el = $('#cr_out'); if(!el) return;
  const c = G.credit, full = Math.max(0, +c.price||0), down = Math.min(full, Math.max(0, +c.down||0)), P = full - down, inc = +c.income||0;
  if(!full){ el.innerHTML = '<div class="note warn">Enter a price to see the costs.</div>'; return; }
  const mm = pmt(P, c.mibRate, c.mibMonths), mFlat = flatPmt(P, c.mibRate, c.mibMonths), fee = Math.max(1000, P*0.01);
  const bOk = P >= 1500, bm = pmt(P, 9, c.bmlMonths);
  const adv = P*0.165, tm = (P*1.078 - adv)/12;
  const save = P / c.saveMonths;
  const share = m => inc ? `<span class="tag ${m/inc<=0.1?'good':m/inc<=0.2?'warn':''}" style="${m/inc>0.2?'background:var(--badbg);color:var(--bad)':''}">${Math.round(m/inc*100)}% of income</span>` : '';
  const opts = [
    {k:'MIB', t:mvr(mm*c.mibMonths + fee), m:mm},
    {k:'BML SplitPay', t:bOk?mvr(bm*c.bmlMonths):'—', m:bOk?bm:null},
    {k:'Telco 12 mo', t:mvr(P*1.078), m:tm},
    {k:'Save first', t:mvr(P), m:save},
  ];
  const mibTot = down + mm*c.mibMonths + fee, bmlTot = bOk ? down + bm*c.bmlMonths : null;
  el.innerHTML = `
  <div class="card pad" style="margin-top:12px;display:flex;gap:12px;align-items:center"><div class="em" style="width:44px;height:44px;border-radius:50%;background:var(--goodbg);color:var(--good);display:grid;place-items:center;flex:none;font-size:20px">${ic('cash')}</div>
    <div style="flex:1"><b>Pay in full</b><div class="tiny mute">No interest, no fees</div></div><div style="text-align:right;font-weight:800;font-size:19px">${mvr(full)}</div></div>
  <div class="vsbank">
    <div class="card ${bmlTot!=null && mibTot<=bmlTot?'win':''}"><div class="bk"><i style="background:#0F7A3E">M</i>MIB</div><div class="tiny mute">${c.mibRate}% · ${c.mibMonths} months</div>
      <div class="m">${mvr(mm)}<small>/mo</small></div><div class="line small"><span>Total paid</span><b>${mvr(mibTot)}</b></div><div class="line small"><span>Extra vs full price</span><b style="color:var(--bad)">+${mvr(mibTot-full)}</b></div></div>
    <div class="card ${bmlTot!=null && bmlTot<mibTot?'win':''}"><div class="bk"><i style="background:#C8102E">B</i>BML SplitPay</div><div class="tiny mute">9% · ${c.bmlMonths} months</div>
      ${bOk?`<div class="m">${mvr(bm)}<small>/mo</small></div><div class="line small"><span>Total paid</span><b>${mvr(bmlTot)}</b></div><div class="line small"><span>Extra vs full price</span><b style="color:var(--bad)">+${mvr(bmlTot-full)}</b></div>`:'<div class="small mute" style="margin-top:8px">Only for amounts of MVR 1,500 or more.</div>'}</div>
  </div>
  ${down?`<div class="tiny mute" style="margin-top:6px">Includes your down payment of ${mvr(down)}; ${mvr(P)} is financed.</div>`:''}
  <div class="tiny mute" style="margin-top:6px">Estimates from published rates, not bank offers. Change the rate and term below.</div>
  <h2>Details by option</h2>
  <div class="card src" style="margin-top:12px"><div class="h"><span class="em">🏦</span><b>MIB Ujaalaa Dhiriulhun</b><div class="p"><small>per month</small>${mvr(mm)}</div></div>
    <div class="chips" style="margin-top:10px;flex-wrap:wrap">${[[15,'15% standard'],[13,'13% salary at MIB'],[10,'10% partner / Hakathari']].map(([v,t])=>`<button class="chip ${c.mibRate===v?'on':''}" data-g="crset" data-k="mibRate" data-v="${v}">${t}</button>`).join('')}</div>
    <div class="chips" style="flex-wrap:wrap">${[18,24,36,48,60].map(v=>`<button class="chip ${c.mibMonths===v?'on':''}" data-g="crset" data-k="mibMonths" data-v="${v}">${v} months</button>`).join('')}</div>
    <div class="line small" style="display:flex;justify-content:space-between"><span>Total repaid</span><b>${mvr(mm*c.mibMonths)}</b></div>
    <div class="line small" style="display:flex;justify-content:space-between"><span>Profit (cost of credit)</span><b>${mvr(mm*c.mibMonths-P)}</b></div>
    <div class="line small" style="display:flex;justify-content:space-between"><span>Processing fee (~1%, min MVR 1,000)</span><b>${mvr(fee)}</b></div>
    <div class="row" style="margin-top:6px">${share(mm)}</div>
    <div class="tiny mute" style="margin-top:6px">Estimate on a reducing balance. If the profit is worked out flat on the full amount, the payment would be about ${mvr(mFlat)}/month. Ask MIB for the exact schedule.${P<25000?' MIB\'s help page lists MVR 25,000 as the minimum financing amount, so a cheaper item may need to be combined with other purchases.':''}</div></div>

  <div class="card src" style="margin-top:10px"><div class="h"><span class="em">💳</span><b>BML SplitPay</b><div class="p"><small>per month</small>${bOk?mvr(bm):'—'}</div></div>
    <div class="chips" style="margin-top:10px;flex-wrap:wrap">${[3,6,12,18,24].map(v=>`<button class="chip ${c.bmlMonths===v?'on':''}" data-g="crset" data-k="bmlMonths" data-v="${v}">${v} months</button>`).join('')}</div>
    ${bOk?`<div class="line small" style="display:flex;justify-content:space-between"><span>Total repaid (9%)</span><b>${mvr(bm*c.bmlMonths)}</b></div><div class="row" style="margin-top:6px">${share(bm)}</div>`:'<div class="small mute">Purchases must be MVR 1,500 or more.</div>'}
    <div class="tiny mute" style="margin-top:6px">Needs a BML credit card, and the shop must support SplitPay. Estimate on a reducing balance.</div></div>

  <div class="card src" style="margin-top:10px"><div class="h"><span class="em">📱</span><b>Dhiraagu / Ooredoo instalment</b><div class="p"><small>per month, 12 mo</small>~${mvr(tm)}</div></div>
    <div class="small mute" style="margin-top:6px">Roughly ${mvr(adv)} advance + 12 monthly payments, about 8% more than the cash price in total. Based on Dhiraagu's published Galaxy S25 Ultra plan; other phones vary.</div><div class="row" style="margin-top:6px">${share(tm)}</div></div>

  <div class="card src" style="margin-top:10px"><div class="h"><span class="em">🐷</span><b>Save first, then pay cash</b><div class="p"><small>save per month</small>${mvr(save)}</div></div>
    <div class="chips" style="margin-top:10px;flex-wrap:wrap">${[3,6,9,12].map(v=>`<button class="chip ${c.saveMonths===v?'on':''}" data-g="crset" data-k="saveMonths" data-v="${v}">${v} months</button>`).join('')}</div>
    <div class="small" style="margin-top:4px">You save <b style="color:var(--good)">${mvr(mm*c.mibMonths + fee - P)}</b> compared with MIB financing over ${c.mibMonths} months.</div></div>

  <div class="card pad" style="margin-top:10px"><h3>Total cost side by side</h3>
    <div class="bars" style="margin-top:8px">${(()=>{ const vals = opts.map(o=>parseInt(String(o.t).replace(/\D/g,''))||0), mx = Math.max(...vals,1);
      return opts.map((o,i)=>`<div class="barrow" style="grid-template-columns:96px 1fr 104px"><span>${o.k}</span><div class="t"><i style="width:${vals[i]/mx*100}%"></i></div><b class="small">${o.t}</b></div>`).join(''); })()}</div></div>`;
  iconize(el);
}

/* =====================================================================
   FUN QUIZ — pick a phone, laptop or camera
   each answer: [emoji, text, effects]  effects: trait points, b (budget tier 0-3), brand/os/use/size
   ===================================================================== */
const QUIZ = {
  phone:{ em:'📱', n:'Phone', budgets:[5000,12000,20000,40000], q:[
    {t:'Your perfect Friday night?', a:[['🎮','Gaming marathon',{speed:3}],['📸','Sunset photos at the beach',{camera:3}],['🍿','Movies in bed',{big:2,battery:1}],['🌙','Out with friends till late',{battery:2,small:1}]]},
    {t:'Which phone do you use right now?', a:[['🍎','An iPhone',{cur:'ios'}],['🤖','Samsung or another Android',{cur:'android'}],['🔀','Both, work and personal',{}],['📵','A very old one, or none',{}]]},
    {t:'What do most of your friends & family use?', a:[['🍏','Mostly iPhones',{fam:'ios'}],['🟢','Mostly Android',{fam:'android'}],['🎨','A mix of everything',{fam:'mix'}],['🤷','Never noticed',{}]]},
    {t:'Your phone hits 20% at 3pm. You…', a:[['😱','Panic. Low-power mode, NOW',{battery:3}],['🔌','Already plugged in, I carry a charger',{speed:1}],['🤷','Whatever, it\'ll survive',{value:1}],['🔋','Never happens to me',{battery:2}]]},
    {t:'Pick a vibe', a:[['✨','Sleek & premium',{camera:1,brand:'apple'}],['🛠️','I like to customise everything',{brand:'android',speed:1}],['💸','Smart saver, best value wins',{value:3}],['🚀','Newest tech, whatever it costs',{speed:1,camera:1}]]},
    {t:'Pocket check: where does your phone live?', a:[['🤏','Tiny jeans pocket',{small:3}],['👖','Normal pocket',{}],['🎒','Bag. Bigger is better',{big:3}],['🖐️','Always in my hand',{big:1,battery:1}]]},
    {t:'In your friend group you\'re…', a:[['📷','The photographer',{camera:3}],['🕹️','The gamer',{speed:3}],['🧠','The planner who keeps things for years',{updates:3}],['🎧','The DJ, music never stops',{battery:2}]]},
    {t:'Where would you rather buy it?', a:[['🏬','A Malé shop, with local warranty',{src:'local'}],['🌐','Order from the official store abroad',{src:'official'}],['🛒','Used, on eBay or iBay',{src:'used'}],['🔎','Wherever is cheapest',{src:'any'}]]},
    {t:'Budget mood?', a:[['🪙','Under MVR 5k',{b:0}],['💵','MVR 5k – 12k',{b:1}],['💰','MVR 12k – 20k',{b:2}],['💎','Sky\'s the limit',{b:3}]]},
  ]},
  laptop:{ em:'💻', n:'Laptop', budgets:[8000,15000,25000,45000], q:[
    {t:'Where will your laptop live?', a:[['☕','Cafés & my backpack',{size:'light'}],['🖥️','On a desk',{}],['🛋️','The couch, with a big screen',{size:'big'}],['✈️','Everywhere, I travel a lot',{size:'light',hrs:2}]]},
    {t:'Main mission?', a:[['🎒','School & assignments',{use:'school'}],['💼','Emails, Excel, meetings',{use:'office'}],['🎬','Editing photos & videos',{use:'creative'}],['🎮','Gaming, obviously',{use:'gaming'}]]},
    {t:'Team Apple or team Windows?', a:[['🍎','Apple all the way',{os:'mac'}],['🪟','Windows, I need my programs',{os:'win'}],['🤷','Don\'t care, just make it good',{os:'any'}],['👨‍💻','Whatever runs my code',{use:'code'}]]},
    {t:'What phone do you have?', a:[['🍎','iPhone',{cur:'ios'}],['🤖','Android',{cur:'android'}],['🔀','Both',{}],['🤷','Doesn\'t matter',{}]]},
    {t:'Your laptop\'s charger is…', a:[['🏠','Left at home. All-day battery please',{hrs:3}],['🔌','Always plugged in',{}],['🎒','In my bag, just in case',{hrs:1}],['❓','Charger? What charger?',{hrs:2}]]},
    {t:'Pick a desktop wallpaper', a:[['🌊','Calm Maldives ocean',{use:'school'}],['📊','Spreadsheet energy',{use:'office'}],['🎨','My own artwork',{use:'creative'}],['🐉','RGB dragon',{use:'gaming'}]]},
    {t:'Where would you rather buy it?', a:[['🏬','A Malé shop, with local warranty',{src:'local'}],['🌐','Order from the official store abroad',{src:'official'}],['🛒','Used, on eBay or iBay',{src:'used'}],['🔎','Wherever is cheapest',{src:'any'}]]},
    {t:'Budget mood?', a:[['🪙','Under MVR 8k',{b:0}],['💵','MVR 8k – 15k',{b:1}],['💰','MVR 15k – 25k',{b:2}],['💎','Sky\'s the limit',{b:3}]]},
  ]},
  camera:{ em:'📷', n:'Camera', budgets:[4000,10000,20000,45000], q:[
    {t:'What do you want to capture most?', a:[['🧑‍🤝‍🧑','People & portraits',{photo:3}],['🏝️','Islands & sunsets',{travel:3}],['🤳','Myself talking to the camera',{vlog:3}],['🐠','Reefs, surfing & adventures',{action:3}]]},
    {t:'Your photography level?', a:[['🐣','Total beginner',{beginner:3}],['📱','Phone photos only so far',{beginner:2,vlog:1}],['🎓','I know my aperture from my ISO',{photo:2}],['🎬','I shoot video for clients',{video:3}]]},
    {t:'Photos or video?', a:[['🖼️','Photos',{photo:2}],['🎥','Video',{video:2}],['⚖️','Both equally',{photo:1,video:1}],['🚁','Aerial shots from above!',{drone:4}]]},
    {t:'How much will you carry?', a:[['👖','Fits in my pocket',{travel:1,vlog:1,action:1}],['👜','Small bag',{travel:2}],['🎒','Full camera backpack',{photo:2,video:1}],['🏄','Strapped to my head',{action:3}]]},
    {t:'Dream shoot?', a:[['🌅','Golden hour on a sandbank',{travel:2,photo:1}],['🦈','Swimming with whale sharks',{action:3}],['💍','A friend\'s wedding',{photo:2,video:1}],['🛩️','Seaplane view of the atolls',{drone:3}]]},
    {t:'Where would you rather buy it?', a:[['🏬','A Malé shop, with local warranty',{src:'local'}],['🌐','Order from the official store abroad',{src:'official'}],['🛒','Used, on eBay or iBay',{src:'used'}],['🔎','Wherever is cheapest',{src:'any'}]]},
    {t:'Budget mood?', a:[['🪙','Under MVR 4k',{b:0}],['💵','MVR 4k – 10k',{b:1}],['💰','MVR 10k – 20k',{b:2}],['💎','Sky\'s the limit',{b:3}]]},
  ]},
};
const PERSONA = {
  phone:{camera:['The Island Storyteller','📸','Every sunset deserves a better photo, and you\'re the one taking it.'], speed:['The Speed Demon','⚡','Lag is your enemy. You want the fastest thing in your pocket.'], battery:['The Marathon Scroller','🔋','Morning to midnight, your phone keeps going and so do you.'],
    small:['The Pocket Minimalist','🤏','Light, compact, no fuss. Phones should fit your life, not your bag.'], big:['The Big-Screen Bingewatcher','🍿','More screen, more fun. Your phone is your cinema.'], updates:['The Long-Hauler','🛡️','You buy once and keep it for years. Smart.'], value:['The Smart Saver','💸','Why pay more? You find the sweet spot every time.']},
  laptop:{school:['The Study Machine','🎒','Light, reliable and lasts through every class.'], office:['The Productivity Pro','💼','Inbox zero, spreadsheets for breakfast.'], creative:['The Creative Genius','🎨','Your laptop is your studio.'], gaming:['The Weekend Warrior','🐉','Frames per second matter. A lot.'], code:['The Code Wizard','🧙','Terminals open, coffee in hand.']},
  camera:{beginner:['The Curious Beginner','🐣','Every pro started here, and this camera will make it fun.'], photo:['The Portrait Artist','🖼️','Sharp eyes, creamy backgrounds, perfect light.'], video:['The Filmmaker','🎬','You think in shots and scenes.'], vlog:['The Creator','🤳','Hit record, talk, post. Your audience is waiting.'],
    action:['The Ocean Adventurer','🐠','Reefs, waves and whale sharks. Your camera has to keep up.'], travel:['The Island Hopper','🏝️','Light gear, big views, every atoll a new story.'], drone:['The Sky Pilot','🚁','The Maldives looks best from above.']},
};
function viewQuiz(){
  const z = G.quiz;
  if(!z || !z.kind) return `<div class="hero-h" style="background:linear-gradient(135deg,#7c3aed,#db2777)"><div class="wave">🎲</div><h1>Which one is <i>you</i>?</h1><p>A few fun questions and we'll match you with your perfect device.</p></div>
    <div class="choices" style="margin-top:14px">${Object.entries(QUIZ).map(([k,v])=>`<button class="choice" data-g="qpick" data-v="${k}"><div class="em">${v.em}</div><div><b>Find my ${v.n.toLowerCase()}</b><span>${v.q.length} questions · under a minute</span></div><div class="arr">›</div></button>`).join('')}</div>`;
  const Q = QUIZ[z.kind];
  if(z.ans.length < Q.q.length){
    const i = z.ans.length, q = Q.q[i];
    return `<button class="back" data-g="${i?'qback':'qreset'}">‹ ${i?'Back':'Quizzes'}</button>
      <div class="meter" style="margin:6px 0 18px"><i style="width:${i/Q.q.length*100}%"></i></div>
      <div class="small mute">Question ${i+1} of ${Q.q.length}</div><h1 style="margin-bottom:16px">${esc(q.t)}</h1>
      <div class="tiles two">${q.a.map((a,j)=>`<button class="tile qa" data-g="qans" data-v="${j}" style="padding:18px 14px"><span class="em" style="font-size:34px">${a[0]}</span><b>${esc(a[1])}</b></button>`).join('')}</div>`;
  }
  // result
  const fx = z.ans.map((j,i)=>Q.q[i].a[j][2]);
  const tally = {}; let b = 1, brand = 'any', os = 'any', size = 'any', cur = null, fam = null, src = 'any'; const uses = {};
  fx.forEach(e=>Object.entries(e).forEach(([k,v])=>{ if(k==='b') b=v; else if(k==='brand') brand=v; else if(k==='os') os=v; else if(k==='size') size=v; else if(k==='cur') cur=v; else if(k==='fam') fam=v; else if(k==='src') src=v; else if(k==='use') uses[v]=(uses[v]||0)+1; else tally[k]=(tally[k]||0)+v; }));
  // ecosystem: your phone + what family uses + vibe
  let eco = '';
  if(z.kind==='phone'){
    const pts = {ios:0, android:0};
    if(cur) pts[cur] += 2; if(fam==='ios'||fam==='android') pts[fam] += 1.5; if(brand==='apple') pts.ios += 1; if(brand==='android') pts.android += 1;
    brand = pts.ios>=2.5 && pts.ios>pts.android ? 'apple' : pts.android>=2.5 && pts.android>pts.ios ? 'android' : 'any';
    if(brand==='apple') eco = fam==='ios' ? 'Staying on iPhone keeps iMessage, FaceTime and AirDrop with your family.' : 'You\'re on iPhone, so we kept to iPhones. Your apps, photos and Apple Watch carry straight over.';
    else if(brand==='android') eco = fam==='ios' ? 'Heads-up: most of your family uses iPhone. With Android you lose iMessage and FaceTime with them, though WhatsApp and Viber work the same.' : 'Sticking with Android means your apps, Google photos and WhatsApp move over in minutes.';
    else if(cur && fam && fam!=='mix' && cur!==fam) eco = `You're on ${cur==='ios'?'iPhone':'Android'} but your family mostly uses ${fam==='ios'?'iPhone':'Android'}, so we included both. Tap a phone to see what changes if you switch.`;
  } else if(z.kind==='laptop' && cur==='ios' && os==='any') eco = 'You have an iPhone: a Mac adds AirDrop, iMessage and copy-paste between devices.';
  const budget = Q.budgets[b];
  let R = [], persona, prio = [];
  if(z.kind==='phone'){
    prio = Object.entries(tally).filter(([k])=>PRIOS.some(p=>p.id===k)).sort((a,c)=>c[1]-a[1]).slice(0,3).map(x=>x[0]);
    if(!prio.length) prio=['camera','battery'];
    for(const bud of [budget]){ R = rankPhones({budget:bud, src, prio, brand}); if(R.length>=3) break; }
    persona = PERSONA.phone[prio[0]];
  } else if(z.kind==='laptop'){
    const use = Object.entries(uses).sort((a,c)=>c[1]-a[1])[0]?.[0] || 'school';
    for(const bud of [budget]){ R = rankLaptops({budget:bud, src, use, size, os}); if(R.length>=3) break; }
    if(eco){ R.forEach(r=>{ if(r.p.os==='mac') r.q += 6; }); R.sort((a,c)=>c.q-a.q); }
    persona = PERSONA.laptop[use];
  } else {
    const use = Object.entries(tally).filter(([k])=>CATS.camera.uses.some(u=>u.id===k)).sort((a,c)=>c[1]-a[1])[0]?.[0] || 'beginner';
    const st = cs('camera'), keep = {use:st.use, budget:st.budget, src:st.src};
    for(const bud of [budget]){ Object.assign(st,{use, budget:bud, src}); R = rankCat('camera'); if(R.length>=3) break; }
    Object.assign(st, keep);
    persona = PERSONA.camera[use];
  }
  const kind = z.kind, top = R[0], rest = R.slice(1,3);
  const why = p => kind==='phone' ? whyPhone(p, prio) : kind==='laptop' ? whyLaptop(p, Object.entries(uses).sort((a,c)=>c[1]-a[1])[0]?.[0]||'school') : whyCat(p,'camera');
  if(!top) return `<div class="card empty">Hmm, nothing matched. <button class="btn pri" data-g="qreset">Try again</button></div>`;
  const w = why(top.p);
  return `<div class="card pad" style="text-align:center;background:linear-gradient(135deg,color-mix(in srgb,#7c3aed 14%,var(--card)),color-mix(in srgb,#db2777 12%,var(--card)))">
      <div class="qpop" style="font-size:56px">${persona[1]}</div><div class="small mute" style="font-weight:700;letter-spacing:1px;text-transform:uppercase">You are…</div>
      <h1 style="margin:4px 0">${esc(persona[0])}</h1><p class="mute" style="margin:0">${esc(persona[2])}</p></div>
    <h2>🎉 Your suggested match</h2>
    <div class="card pad" data-g="open" data-k="${kind}" data-v="${top.p.id}" style="cursor:pointer;text-align:center">
      <div style="height:200px;display:grid;place-items:center" class="dhero"><div class="im" style="height:190px">${imgTag(top.p,kind)}</div></div>
      <div class="small mute">${esc(top.p.b)}</div><h1 style="font-size:24px;margin:2px 0">${esc(top.p.n)}</h1>
      <div style="font-weight:800;font-size:18px">${mvr(top.price)} <span class="tiny mute">${priceInfo(top.p, src, kind).s}</span></div>
      <ul class="why" style="list-style:none;padding:0;margin:10px 0 0;font-size:14.5px">${w.w.map(x=>`<li style="margin:2px 0">✅ ${esc(x)}</li>`).join('')}</ul>
      ${soonNote(kind, top.p.id)}
      ${eco?`<div class="note info" style="text-align:left">${kind==='phone'?'📲':'💻'} ${esc(eco)}</div>`:''}
      <div class="btn pri" style="margin-top:14px">See prices & where to buy →</div></div>
    ${rest.length?`<h2>Also a great fit</h2>${rest.map(r=>`<div class="card rec" data-g="open" data-k="${kind}" data-v="${r.p.id}"><div class="im">${imgTag(r.p,kind)}</div><div class="body"><b>${esc(r.p.n)}</b><div style="font-weight:800">${mvr(r.price)}</div><ul class="why">${why(r.p).w.slice(0,2).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}`:''}
    <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn" data-g="qretake">🔁 Retake</button><button class="btn" data-g="qreset">🎲 Another quiz</button><button class="btn" data-g="qshare">📤 Share result</button></div>`;
}
