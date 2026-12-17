/* =====================================================================
   BAZAARU — router, phones, laptops, calculator, watchlist
   ===================================================================== */
const GKEY = 'bazaaru.v1';
const GDEF = {
  tab:'home', theme:'auto', motion:'full', rate:15.42, shipPhone:30, shipLaptop:60, duty:0,
  phone:{view:'find', budget:8000, src:'any', prio:['camera','battery'], brand:'any', results:false,
         my:null, pains:[], stay:'open', upBudget:10000, upSrc:'any', upStep:0, q:'', fb:'All', sort:'new', myq:''},
  laptop:{view:'find', budget:15000, src:'any', use:'school', size:'any', os:'any', results:false, q:'', fb:'All', sort:'new'},
  cmp:{phone:[], laptop:[]}, watch:[], detail:null, calc:null, savedView:'watch'
};
let G = (()=>{ let s={}; try{ s = JSON.parse(localStorage.getItem(GKEY))||{}; }catch(e){}
  const g = Object.assign(structuredClone(GDEF), s);
  g.phone = Object.assign(structuredClone(GDEF.phone), s.phone||{});
  g.laptop = Object.assign(structuredClone(GDEF.laptop), s.laptop||{});
  g.cmp = Object.assign({phone:[],laptop:[]}, s.cmp||{});
  return g; })();
function gsave(){ try{ localStorage.setItem(GKEY, JSON.stringify(G)); }catch(e){} }

/* ---------- helpers ---------- */
const NOW = new Date(); const NOWY = NOW.getFullYear() + NOW.getMonth()/12; const YEAR = NOW.getFullYear();
const clamp = (v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const mvr = n => n==null ? '—' : 'MVR ' + (Math.round(n/10)*10).toLocaleString();
const usd = n => '$' + Math.round(n).toLocaleString();
const findP = id => PHONES.find(p=>p.id===id);
const findL = id => LAPTOPS.find(p=>p.id===id);
const getItem = (kind,id) => kind==='phone' ? findP(id) : kind==='laptop' ? findL(id) : ITEMS.find(i=>i.id===id && i.cat===kind);
const ageOf = p => NOWY - (p.y + (p.m||6)/12);
function usedUsd(p, kind='phone'){
  const a = ageOf(p); if(a < 0.2) return null;
  const f = a<1 ? 0.74 : a<2 ? 0.6 : a<3 ? 0.5 : a<4 ? 0.42 : a<5 ? 0.36 : a<7 ? 0.3 : 0.22;
  let bf = 0.8;
  if(kind==='laptop') bf = p.b==='Apple' ? 1.0 : 0.78;
  else if(kind!=='phone') bf = p.b==='Apple' ? 0.92 : kind==='console' ? 0.85 : 0.78;
  else if(p.b==='Apple') bf = 1.08; else if(p.b==='Samsung') bf = /Galaxy (S|Z)/.test(p.n) ? 0.9 : 0.82; else if(p.b==='Google') bf = 0.82;
  return Math.max(40, Math.round(p.launch * Math.min(0.88, f*bf)));
}
const ship = kind => kind==='phone' ? G.shipPhone : kind==='laptop' ? G.shipLaptop : (CATS[kind]?.ship || 40);
const landed = (u, kind) => u==null ? null : (u + ship(kind)) * G.rate * (1 + G.duty/100) * 1.08;
let IBAY = null;
const ib = (kind, id) => IBAY?.items?.[kind+':'+id] || null;
function priceInfo(p, src, kind){
  const r=prices(p,kind);
  const candidates=src==='official'?[r.official]:src==='local'?[r.local,r.localUsed]:src==='used'?[r.used,r.localUsed]:[r.local,r.localUsed,r.official,r.ebayNew,r.used];
  const c=candidates.filter(x=>x&&!x.stale).sort((a,b)=>a.v-b.v)[0];
  return c?{v:c.v,s:c.lab+' · '+priceProvenance(c)}:{v:null,s:'No current price'};
}
const priceFor = (p, src, kind) => priceInfo(p, src, kind).v;
function ibayBlock(kind, id){
  const i = ib(kind, id); if(!i || (!i.new && !i.used)) return IBAY ? `<div class="small mute" style="margin-top:6px">No matching iBay listings in the saved feed.</div>` : '';
  const row = (lab, x) => x ? `<div class="line small" style="display:flex;justify-content:space-between;padding:3px 0"><span>${lab} <span class="tiny mute">(${x.n} listing${x.n>1?'s':''}, from ${mvr(x.low)})</span></span><b>~${mvr(x.med)}</b></div>` : '';
  return `<div style="margin-top:8px">${row('🆕 New in Malé', i.new)}${row('♻️ Used in Malé', i.used)}<div class="tiny mute">Typical iBay asking prices${i.stale?' (older data)':''}, collected ${i.at?new Date(i.at).toLocaleDateString():'date unknown'}.</div></div>`;
}
function priceLabel(p, kind){
  if(p.usd) return {v:landed(p.usd,kind), s:'new, delivered'};
  const u = usedUsd(p,kind); return u ? {v:landed(u,kind), s:'used on eBay'} : {v:null, s:''};
}
const G_SVG = (inner,w=120,h=160) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${inner}</svg>`);
function phoneSvg(p){
  const c = BRAND_COL[p.b] || '#334155';
  return G_SVG(`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs>
    <rect x="22" y="6" width="76" height="148" rx="14" fill="url(#g)"/><rect x="27" y="11" width="66" height="138" rx="10" fill="#0b1220" opacity=".55"/>
    <rect x="31" y="16" width="26" height="30" rx="8" fill="#111" opacity=".8"/><circle cx="39" cy="25" r="5" fill="#334"/><circle cx="49" cy="37" r="5" fill="#334"/>
    <text x="60" y="118" font-family="system-ui,Arial" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${esc(p.b)}</text>`);
}
function laptopSvg(l){
  const c = l.col || '#9ca3af';
  return G_SVG(`<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0ea5a0"/><stop offset=".55" stop-color="#2563eb"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
    <rect x="22" y="14" width="156" height="98" rx="8" fill="${c}"/><rect x="28" y="20" width="144" height="86" rx="4" fill="url(#s)"/>
    <path d="M8 116h184l-10 14H18z" fill="${c}"/><rect x="84" y="116" width="32" height="4" rx="2" fill="#000" opacity=".25"/>
    <text x="100" y="68" font-family="system-ui,Arial" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${esc(l.b)}</text>`, 200, 140);
}
function imgTag(p, kind){
  const fb = kind==='phone' ? phoneSvg(p) : kind==='laptop' ? laptopSvg(p) : catSvg(p,kind);
  const found = (typeof IMG!=='undefined') && IMG[kind+':'+p.id];
  const src = p.img ? `https://fdn2.gsmarena.com/vv/bigpic/${p.img}.jpg` : found || null;
  if(!src) return `<img src="${fb}" alt="${esc(p.n)}">`;
  const second = p.img && found ? `this.src='${found}';this.onerror=function(){this.onerror=null;this.src='${fb}'}` : `this.onerror=null;this.src='${fb}'`;
  return `<img src="${src}" alt="${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer" onerror="${second}">`;
}
function ebayLink(q, cond, kind, loU, hiU){
  const st = SITES[S.site] || SITES.com, p = new URLSearchParams({_nkw:q, _sop:'15'});
  const cat = {com:{phone:'9355',laptop:'177'}, couk:{phone:'9355',laptop:'177'}}[S.site];
  p.set('_sacat', cat ? cat[kind] : '0');
  p.set('LH_ItemCondition', cond==='new' ? '1000' : '3000');
  if(S.bin) p.set('LH_BIN','1'); if(S.world) p.set('LH_PrefLoc','2');
  if(loU) p.set('_udlo', Math.round(loU*st.rate)); if(hiU) p.set('_udhi', Math.round(hiU*st.rate));
  return `https://www.ebay.${st.dom}/sch/i.html?${p}`;
}
const gsearch = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
const IBAY_CID = {phone:13, laptop:7, tablet:226, watch:793, camera:10, audio:51, console:107, pc:1};
const ibay = (q, kind, sub) => 'https://ibay.com.mv/index.php?' + new URLSearchParams({page:'search', s_res:'GO', quick:'1', q, stype:'all', cid: sub==='Drone' ? 468 : (IBAY_CID[kind]||0)});
const fbm = q => 'https://www.facebook.com/marketplace/search/?query=' + encodeURIComponent(q);

/* ---------- phone scoring ---------- */
const PRIOS = [
  {id:'camera',  em:'📸', n:'Camera'},
  {id:'battery', em:'🔋', n:'Battery life'},
  {id:'speed',   em:'🎮', n:'Speed & gaming'},
  {id:'small',   em:'🤏', n:'Small & light'},
  {id:'big',     em:'📺', n:'Big screen'},
  {id:'updates', em:'🛡️', n:'Long updates'},
  {id:'value',   em:'💸', n:'Best value'},
];
function pMetric(p, k){
  switch(k){
    case 'camera': return p.cam; case 'battery': return p.bat; case 'speed': return p.perf;
    case 'small': return clamp(100 - (p.scr-5.8)*45 - (p.w-150)*0.45);
    case 'big': return clamp((p.scr-6.0)*95);
    case 'updates': return clamp((p.upd-YEAR)*14);
  } return 0;
}
const avg3 = p => (p.perf+p.cam+p.bat)/3;
function rankPhones({budget, src, prio, brand, exclude, mustDiffBrand, sameBrand}){
  const out = [];
  for(const p of PHONES){
    if(exclude && p.id===exclude) continue;
    if(p.upd < YEAR) continue;
    if(brand==='apple' && p.b!=='Apple') continue;
    if(brand==='android' && p.os!=='android') continue;
    if(!['any','apple','android'].includes(brand) && p.b!==brand) continue;
    if(mustDiffBrand && p.b===mustDiffBrand) continue;
    if(sameBrand && p.b!==sameBrand) continue;
    const price = priceFor(p, src, 'phone'); if(price==null || price > budget) continue;
    const ms = prio.filter(k=>k!=='value').map(k=>pMetric(p,k));
    let q = ms.length ? 0.4*avg3(p) + 0.6*(ms.reduce((a,b)=>a+b,0)/ms.length) : avg3(p);
    if(prio.includes('value')) q = q*0.7 + clamp(avg3(p)*Math.min(1.6, budget/price)*0.62)*0.3;
    q += 4*(1-price/budget);
    out.push({p, price, q, used: !p.usd || (src!=='official' && src!=='local' && landed(usedUsd(p),'phone') <= (p.usd?landed(p.usd,'phone'):1e9))});
  }
  out.sort((a,b)=>b.q-a.q);
  const top = out[0]?.q || 1;
  out.forEach(r=> r.match = Math.round(clamp(r.q,0,100)));
  return out;
}
function whyPhone(p, prio){
  const w = [], n = [];
  const T = {camera:[90,'Excellent camera',75,'Good camera','Camera is only average'], battery:[88,'Battery easily lasts all day',75,'Good battery life','Battery is average'],
    speed:[90,'Top speed for gaming',72,'Fast enough for most games','Not great for heavy games'], small:[70,`Compact and light (${p.w} g)`,55,'Easy to hold','Big and heavy'],
    big:[70,`Big ${p.scr}" screen`,45,`${p.scr}" screen`,'Smaller screen'], updates:[84,`Updates until ${p.upd}`,56,`Updates until ${p.upd}`,`Updates end in ${p.upd}`]};
  prio.forEach(k=>{ if(!T[k]) return; const m=pMetric(p,k), t=T[k]; if(m>=t[0]) w.push(t[1]); else if(m>=t[2]) w.push(t[3]); else n.push(t[4]); });
  if(prio.includes('value')) w.push('Strong value for the price');
  if(p.fold) w.push('Foldable'); if(p.pen) w.push('Built-in S Pen');
  if(p.b==='Google') n.push('Not sold officially in Maldives');
  return {w:w.slice(0,3), n:n.slice(0,2)};
}

/* ---------- switching notes ---------- */
function switchNotes(a, b){
  const N = [];
  if(a.b===b.b){ N.push(['🤝', `Same brand: everything feels familiar, and your ${a.b==='Apple'?'Apple Watch, AirPods and iCloud':'account, watch and accessories'} keep working.`]); return N; }
  if(a.os==='ios' && b.os==='android'){
    N.push(['💬','iMessage and FaceTime won\'t work. Viber and WhatsApp (what most people here use) move over fine.']);
    N.push(['⌚','An Apple Watch won\'t pair with Android. AirPods still work, minus some extras.']);
    N.push(['📲','Move photos and contacts with the "Switch to Android" app. WhatsApp chats can be transferred.']);
    N.push(['💰','Paid iPhone apps don\'t carry over.']);
    N.push(['⚡','You usually get faster charging and more ways to customise.']);
  } else if(a.os==='android' && b.os==='ios'){
    N.push(['📲','Use Apple\'s "Move to iOS" app. WhatsApp chats can be moved too.']);
    N.push(['⌚','Galaxy / Wear OS watches won\'t work with iPhone.']);
    N.push(['🎨','Less customisation (home screen, default apps, file handling).']);
    N.push(['💵','iPhones keep resale value better, so you get more back when you sell.']);
  } else {
    N.push(['🔁','Your Google account, apps, photos and WhatsApp move over easily.']);
    if(a.b==='Samsung') N.push(['✏️','Samsung extras like DeX, Good Lock, Samsung Health and S Pen (Ultra) won\'t be there.']);
    if(a.b==='Samsung' && b.b==='Google') N.push(['🧼','Pixel has cleaner software with no duplicate apps.']);
  }
  if(b.b==='Samsung') N.push(['🛠️','Samsung has an official service centre in Malé.']);
  if(b.b==='Google') N.push(['⚠️','Pixel isn\'t officially sold here: warranty repairs usually mean shipping it abroad.']);
  if(['Xiaomi','Oppo','vivo','Realme','Honor'].includes(b.b)) N.push(['📢','The software comes with extra apps and some ads you may want to turn off. Very fast charging.']);
  return N;
}
function diffLines(a, b){
  const L = [], pct = Math.round((b.perf/a.perf-1)*100);
  if(pct>=8) L.push(['up','⚡',`Higher editorial speed rating`]); else if(pct<=-8) L.push(['down','⚡',`Lower editorial speed rating`]); else L.push(['','⚡','Similar speed']);
  const dc = b.cam-a.cam; L.push(dc>=10?['up','📸','Much better camera']:dc>=4?['up','📸','Better camera']:dc<=-6?['down','📸','Weaker camera']:['','📸','Similar camera']);
  const db = b.bat-a.bat; L.push(db>=12?['up','🔋','Much longer battery life']:db>=5?['up','🔋','Longer battery life']:db<=-6?['down','🔋','Shorter battery life']:['','🔋','Similar battery life']);
  const ds = +(b.scr-a.scr).toFixed(1); if(Math.abs(ds)>=0.2) L.push([ds>0?'':'', '📱', `${Math.abs(ds)}" ${ds>0?'bigger':'smaller'} screen (${b.scr}")`]);
  const dw = b.w-a.w; if(Math.abs(dw)>=12) L.push([dw<0?'up':'down','⚖️', `${Math.abs(dw)} g ${dw>0?'heavier':'lighter'}`]);
  if(b.upd>a.upd) L.push(['up','🛡️', `Updates until ${b.upd}${a.upd<YEAR?` (yours have ended)`:` (yours: ${a.upd})`}`]);
  if(b.hz>a.hz) L.push(['up','🌀', `Smoother ${b.hz}Hz screen (yours: ${a.hz}Hz)`]);
  if(b.chg>=a.chg*1.6) L.push(['up','🔌', `Faster charging (${b.chg}W vs ${a.chg}W)`]);
  return L;
}

/* ---------- laptops scoring ---------- */
const LUSES = [
  {id:'school',  em:'🎒', n:'School & browsing'},
  {id:'office',  em:'💼', n:'Office work'},
  {id:'creative',em:'🎨', n:'Photo & video editing'},
  {id:'gaming',  em:'🎮', n:'Gaming'},
  {id:'code',    em:'👨‍💻', n:'Programming'},
];
function lMetric(l,k){ return {cpu:l.cpu, gpu:l.gpu, ram:clamp(l.ram/32*100), hrs:clamp(l.hrs/20*100), kg:clamp((2.5-l.kg)/1.3*100), ssd:clamp(l.ssd/1000*100)}[k]; }
const LW = {school:{cpu:.25,hrs:.4,kg:.25,ssd:.1}, office:{cpu:.35,hrs:.3,kg:.2,ram:.15}, creative:{cpu:.35,gpu:.25,ram:.25,ssd:.15}, gaming:{gpu:.65,cpu:.25,ram:.1}, code:{cpu:.45,ram:.3,hrs:.15,ssd:.1}};
function rankLaptops({budget, src, use, size, os}){
  const out = [];
  for(const l of LAPTOPS){
    if(os!=='any' && l.os!==os) continue;
    const price = priceFor(l, src, 'laptop'); if(price==null || price > budget) continue;
    let q = Object.entries(LW[use]).reduce((a,[k,w])=>a+lMetric(l,k)*w, 0);
    if(use==='gaming' && l.gpu<50) q -= 30;
    if(size==='light') q = q*0.75 + lMetric(l,'kg')*0.25;
    if(size==='big') q = q*0.8 + (l.scr>=15?100:30)*0.2;
    q += 4*(1-price/budget);
    out.push({p:l, price, q});
  }
  out.sort((a,b)=>b.q-a.q); const top = out[0]?.q||1;
  out.forEach(r=>r.match = Math.round(clamp(r.q,0,100)));
  return out;
}
function whyLaptop(l, use){
  const w=[], n=[];
  if(l.cpu>=85) w.push('Very fast processor'); else if(l.cpu>=65) w.push('Quick for everyday work');
  if(l.gpu>=70) w.push('Strong graphics for games'); else if(use==='gaming' && l.gpu>=50) w.push('Plays most games at 1080p');
  if(l.hrs>=15) w.push(`Battery up to ${l.hrs} hrs`); else if(l.hrs<=6) n.push(`Short battery (~${l.hrs} hrs)`);
  if(l.kg<=1.35) w.push(`Light (${l.kg} kg)`); else if(l.kg>=2.1) n.push(`Heavy (${l.kg} kg)`);
  if(l.ram<=8) n.push('Only 8GB RAM');
  if(use==='gaming' && l.os==='mac') n.push('Many PC games don\'t run on Mac');
  return {w:w.slice(0,3), n:n.slice(0,2)};
}

/* =====================================================================
   VIEWS
   ===================================================================== */
const V = {open:null,screen:null};
function screenKey(){
  if(G.calc)return 'calculator';
  if(G.detail)return 'detail:'+G.detail.kind+':'+G.detail.id;
  if(G.tab==='pc')return 'pc:'+S.step+':'+(S.tab||'');
  const kind=G.tab==='phones'?'phone':G.tab==='laptops'?'laptop':isCat(G.tab)?G.tab:null;
  return G.tab+(kind?':'+stOf(kind).view:'')+(G.tab==='quiz'?':'+(G.quiz?.kind||'')+':'+(G.quiz?.ans?.length||0):'');
}
function animateScreen(){
  const next=screenKey();
  if(next===V.screen){app.classList.remove('screen-enter');return;}
  V.screen=next; app.classList.remove('screen-enter');
  void app.offsetWidth; app.classList.add('screen-enter');
}
function motionFeedback(action,kind,id){
  if(!['twatch','tcmp'].includes(action))return;
  const el=[...app.querySelectorAll('[data-g]')].find(x=>x.dataset.g===action&&x.dataset.k===kind&&x.dataset.v===id);
  if(!el)return;
  el.classList.add('action-pop');
  el.addEventListener('animationend',()=>el.classList.remove('action-pop'),{once:true});
}
function route(){
  applyTheme();
  const navOn = ['home','browse','pc','saved'].includes(G.tab) ? G.tab : ['phones','laptops',...CAT_ORDER].includes(G.tab) ? 'browse' : 'more';
  $('#savedBtn').querySelector('.dot')?.remove(); if(G.watch.length) $('#savedBtn').insertAdjacentHTML('beforeend','<span class="dot"></span>');
  document.querySelectorAll('#nav button').forEach(b=>{b.classList.toggle('on', b.dataset.nav===navOn); if(b.dataset.nav===navOn)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  $('#nav').style.setProperty('--nav-index',Math.max(0,['home','browse','pc','saved','more'].indexOf(navOn)));
  if(G.tab==='pc'){ $('#cmpbar').innerHTML=''; render(); enhanceAccess(app); return; }
  let h;
  if(G.calc) h = viewCalc();
  else if(G.detail) h = viewDetail();
  else if(G.tab==='browse') h = viewBrowseHome();
  else if(G.tab==='phones') h = viewPhones();
  else if(G.tab==='laptops') h = viewLaptops();
  else if(G.tab==='saved') h = viewSaved();
  else if(G.tab==='more') h = viewMore();
  else if(G.tab==='quiz') h = viewQuiz();
  else if(G.tab==='credit') h = viewCredit();
  else if(G.tab==='shops') h = viewShops();
  else if(G.tab==='plans') h = viewPlans();
  else if(G.tab==='resale') h = viewResale();
  else if(G.tab==='directory') h = viewDirectory();
  else if(G.tab==='web') h = viewWeb();
  else if(isCat(G.tab)) h = viewCat(G.tab);
  else h = viewHome();
  app.innerHTML = h; enhanceAccess(app);
  animateScreen();
  if(G.tab!=='quiz') iconize(app);
  renderCmpBar(); iconize($('#cmpbar'));
  applyLang(app); applyLang($('#nav')); applyLang($('#cmpbar'));
  if(G.tab==='phones' && !G.detail && !G.calc && G.phone.view==='upgrade' && G.phone.upStep===0) renderMyList();
  if(G.tab==='credit' && !G.detail && !G.calc) creditUpdate();
}
function nav(tab){ G.tab=tab; G.detail=null; G.calc=null; gsave(); route(); window.scrollTo({top:0}); }
function renderCmpBar(){
  const kind = G.tab==='phones' ? 'phone' : G.tab==='laptops' ? 'laptop' : isCat(G.tab) ? G.tab : null;
  const n = kind ? cmpArr(kind).length : 0;
  const inCmp = kind && !G.detail && !G.calc && stOf(kind).view==='compare';
  const word = kind && isCat(kind) ? 'item' : kind;
  $('#cmpbar').innerHTML = n && !inCmp ? `<div class="cmpbar">${ic('scale')} ${n} ${word}${n>1?'s':''} selected <button data-g="gocmp" data-k="${kind}">Compare now</button></div>` : '';
}

/* ---------- home ---------- */
// Image-led discovery using existing catalog products, not invented offers.
const HOME_CATEGORIES = [
  ['phones','phone','Phones','ip16p','phone'],
  ['laptops','laptop','Laptops','mba13m4','laptop'],
  ['camera','camera','Cameras','a7iv','camera'],
  ['tablet','tablet','Tablets','ipad11','tablet'],
  ['watch','watch','Watches','aw10','watch'],
  ['audio','audio','Audio','wh5','audio'],
  ['console','console','Consoles','ps5','console'],
  ['pc',null,'PC Builder',null,'monitor']
];
function categoryPhoto(kind,id,ico){
  const p=kind&&getItem(kind,id);
  return p?imgTag(p,kind).replace(/alt="[^"]*"/,'alt=""'):ic(ico);
}
function categoryTiles(){
  return '<div class="shop-categories">'+HOME_CATEGORIES.map(([tab,kind,name,id,ico])=>{
    const count=kind?allProducts().filter(x=>x.kind===kind).length:0;
    return `<button class="shop-category ${tab==='pc'?'pc-category':''}" data-g="browsecat" data-v="${tab}" data-k="${kind||''}"><div class="category-photo">${categoryPhoto(kind,id,ico)}</div><div class="category-copy"><b>${name}</b><small>${count?count+' models':'Build a rig'}</small></div>${ic('chev','category-arrow')}</button>`;
  }).join('')+'</div>';
}
function shopSearch(){
  return `<button class="shop-search" data-g="search" aria-label="Search all products">${ic('search')}<span>Search any device or model</span></button>`;
}
function toolTile(g,v,icon,title,desc){
  return `<button class="shopping-tool" data-g="${g}" data-v="${v}"><span class="tool-icon">${ic(icon)}</span><span class="tool-body"><b>${title}</b><small>${desc}</small></span>${ic('chev','tool-arrow')}</button>`;
}
function viewBrowseHome(){
  return `<section class="page-intro"><h1>Browse devices</h1><p>Explore ${allProducts().length} catalog models across seven categories.</p></section>${shopSearch()}${categoryTiles()}<section class="browse-tools"><h2>Need help choosing?</h2>${toolTile('nav','quiz','sparkles','Find my device','Get a recommendation based on your needs')}</section>`;
}
function viewHome(){
  const recent=(G.recent||[]).map(r=>({p:getItem(r.kind,r.id),kind:r.kind})).filter(x=>x.p).slice(0,8);
  const saved=G.watch.map(w=>({p:getItem(w.kind,w.id),kind:w.kind})).filter(x=>x.p).slice(0,8);
  const picks=[['phone','ip16'],['phone','s25u'],['laptop','mba13m4'],['camera','a7iv'],['audio','wh5'],['console','ps5']].map(([kind,id])=>({kind,p:getItem(kind,id)})).filter(x=>x.p);
  const dataNote=EBAY?.status==='ok'?'eBay data available':'eBay estimates only';
  const recentCatalog=allProducts().filter(x=>x.p.usd&&x.p.y>=YEAR-1).sort((a,b)=>(b.p.y*12+(b.p.m||6))-(a.p.y*12+(a.p.m||6))).slice(0,8);
  return `<div class="storefront">
    <section class="shop-welcome">
      <div class="welcome-copy"><h1>Find the right tech.</h1><p>Compare Malé asking prices and import costs before you buy.</p><button class="welcome-action" data-g="nav" data-v="quiz">Find my device ${ic('arrow')}</button></div>
      <div class="welcome-visual" aria-hidden="true"><span class="hero-orbit"></span><span class="hero-spark spark-a">✦</span><span class="hero-spark spark-b">✦</span><div class="welcome-photo wp-laptop">${categoryPhoto('laptop','mba13m4','laptop')}</div><div class="welcome-photo wp-phone">${categoryPhoto('phone','ip16p','phone')}</div></div>
    </section>
    ${shopSearch()}
    <div class="home-shortcuts">
      ${toolTile('nav','shops','store','Compare prices','Local and imported')}
      ${toolTile('calc','','calc','Import calculator','Budget the total cost')}
    </div>
    <section class="home-section"><div class="sechead"><h2>Shop by category</h2><button data-g="nav" data-v="browse">All categories ${ic('chev')}</button></div>${categoryTiles()}</section>
    ${recent.length?`<section class="home-section"><div class="sechead"><h2>Continue browsing</h2><button data-g="clearrecent">Clear</button></div><div class="hscroll">${recent.map(x=>miniCard(x.p,x.kind)).join('')}</div></section>`:''}
    ${picks.length?`<section class="home-section"><div class="sechead"><h2>Explore devices</h2><button data-g="nav" data-v="browse">Browse all ${ic('chev')}</button></div><div class="home-products">${picks.map(x=>homeProduct(x.p,x.kind)).join('')}</div></section>`:''}
    <section class="home-section"><div class="sechead"><h2>Buying tools</h2><button data-g="nav" data-v="more">All tools ${ic('chev')}</button></div><div class="tool-grid">
      ${toolTile('upgrade','','refresh','Upgrade my phone','Compare with your current phone')}
      ${toolTile('nav','resale','coins','Device resale value','Find used asking prices')}
      ${toolTile('nav','credit','card','Monthly payments','Estimate instalment costs')}
      ${toolTile('tips','','shield','Buy used safely','Checklist before you pay')}
    </div></section>
    ${(G.plans||[]).length?`<section class="home-section"><div class="sechead"><h2>Saving plans</h2><button data-g="nav" data-v="plans">See all ${ic('chev')}</button></div>${planCard(G.plans[0])}</section>`:''}
    ${saved.length?`<section class="home-section"><div class="sechead"><h2>Saved devices</h2><button data-g="nav" data-v="saved">See all ${ic('chev')}</button></div><div class="hscroll">${saved.map(x=>miniCard(x.p,x.kind)).join('')}</div></section>`:''}
    ${recentCatalog.length?`<section class="home-section"><div class="sechead"><h2>Recent catalog entries</h2></div><div class="hscroll">${recentCatalog.map(x=>miniCard(x.p,x.kind)).join('')}</div></section>`:''}
    ${discStrip()}
    <div class="data-status">${ic('info')} <span>Catalog prices are estimates or dated asking prices. ${esc(dataNote)}.</span></div>
  </div>`;
}
function homeProduct(p,kind){
  const r=prices(p,kind), x=[r.official,r.ebayNew,r.local,r.localUsed,r.used].filter(v=>v&&!v.stale).sort((a,b)=>a.v-b.v)[0]||r.newBest||r.lowest;
  return `<button class="feature-product" data-g="open" data-k="${kind}" data-v="${p.id}"><div class="feature-image">${imgTag(p,kind)}</div><div class="feature-info"><span class="feature-brand">${esc(p.b)}</span><b>${esc(p.n)}</b><strong>${x?mvr(x.v):'Price unavailable'}</strong><small>${x?esc(x.lab)+' · '+esc(priceProvenance(x)):'Check sellers'}</small></div></button>`;
}

function openTips(){
  sheet(`<h3>🛡️ Buying used safely</h3><p class="small mute" style="margin:0 0 10px">A few minutes of checking saves a lot of trouble.</p>
  <ol class="small" style="padding-left:18px;line-height:1.7;margin:0">
    <li><b>Seller feedback</b>: on eBay pick 98%+ positive with many sales. Use <b>eBay Money Back Guarantee</b> items.</li>
    <li><b>Check it ships to the Maldives</b>, or use a forwarder. Add shipping and 8% GST: use the calculator.</li>
    <li><b>Battery health</b>: ask for a screenshot (iPhone: Settings → Battery). 85%+ is good.</li>
    <li><b>Not locked</b>: listing should say "Unlocked" and "Clean IMEI". Avoid "iCloud locked", "FRP locked" or "blacklisted".</li>
    <li><b>US carrier phones</b>: some are locked to AT&T/Verizon. Choose "Factory unlocked".</li>
    <li><b>Grade</b>: "Excellent / Very good refurbished" from big sellers is often better than private sellers.</li>
    <li><b>In Malé (Facebook Marketplace)</b>: meet in public, test calls, camera, Face ID/fingerprint, charging port and both SIMs before paying.</li>
    <li><b>eSIM-only US iPhones</b> (iPhone 14 and newer) have no SIM tray. Check that Dhiraagu/Ooredoo eSIM suits you.</li>
  </ol><button class="btn pri big" style="margin-top:16px" data-close>Got it</button>`);
}

/* ---------- phones ---------- */
function viewPhones(){
  const ph = G.phone, n = G.cmp.phone.length;
  const seg = `<div class="seg">${[['find',ic('sparkles')+'Find'],['upgrade',ic('refresh')+'Upgrade'],['browse',ic('search')+'Search'],['compare',ic('scale')+`Compare${n?` (${n})`:''}`]].map(([v,t])=>`<button class="${ph.view===v?'on':''}" data-g="pview" data-v="${v}">${t}</button>`).join('')}</div>`;
  if(ph.view==='upgrade') return seg + viewUpgrade();
  if(ph.view==='browse') return `<div class="catalog-heading"><button class="back" data-g="nav" data-v="browse">${ic('chevL')} Categories</button><h1>Phones</h1></div>` + seg + viewBrowse('phone');
  if(ph.view==='compare') return seg + cmpAdder('phone') + viewCompare('phone');
  if(ph.results) return seg + viewPhoneResults();
  return seg + `
    <h1>Find your next phone</h1><p class="lead">Three quick questions.</p>
    ${discStrip('phone')}
    ${comingSoonStrip('phone')}
    <h3>1 · Your budget</h3>
    ${budgetBox('phone', ph.budget, [3000,5000,8000,12000,18000,25000,35000], 2000, 40000)}
    <h2 style="font-size:17px">2 · Where do you want to buy?</h2>
    ${srcTiles(ph.src,'psrc')}
    <h2 style="font-size:17px">3 · What matters most? <span class="mute small">(pick up to 3)</span></h2>
    <div class="tiles">${PRIOS.map(x=>`<button class="tile ${ph.prio.includes(x.id)?'on':''}" data-g="prio" data-v="${x.id}"><span class="em">${x.em}</span><b>${x.n}</b></button>`).join('')}</div>
    <details class="more" ${ph.brand!=='any'?'open':''}><summary>Brand preference</summary>
      <div class="chips" style="margin-top:10px;flex-wrap:wrap">${[['any','Any brand'],['apple','iPhone'],['android','Any Android'],['Samsung','Samsung'],['Google','Pixel'],['Xiaomi','Xiaomi / Redmi'],['OnePlus','OnePlus']].map(([v,t])=>`<button class="chip ${ph.brand===v?'on':''}" data-g="pbrand" data-v="${v}">${t}</button>`).join('')}</div>
    </details>
    <div class="go"><button class="btn pri big" data-g="pfind">Show my matches →</button></div>`;
}
function budgetBox(kind, val, presets, min, max){
  return `<div class="card pad">
    <div class="bigmoney"><span class="u">MVR</span><input type="number" inputmode="numeric" id="bud_${kind}" value="${val}" step="500"></div>
    <input type="range" id="budr_${kind}" min="${min}" max="${max}" step="500" value="${Math.min(max,val)}">
    <div class="pills">${presets.map(v=>`<button class="pill ${val==v?'on':''}" data-g="bpreset" data-k="${kind}" data-v="${v}">${(v/1000)}k</button>`).join('')}</div>
    <div class="hint">≈ ${usd(val/G.rate)} at MVR ${G.rate}/$</div></div>`;
}
function srcTiles(cur, act, k=''){
  return `<div class="tiles two">${[['any','🔎','Best price anywhere','New or used'],['local','🏬','Malé shop (new)','iBay prices, local warranty'],['official','🌐','Order from abroad','Official store, shipped'],['used','🛒','Used (eBay or iBay)','Cheapest, some risk']]
    .map(([v,e,t,d])=>`<button class="tile ${cur===v?'on':''}" data-g="${act}" data-k="${k}" data-v="${v}"><span class="em">${e}</span><b>${t}</b><span>${d}</span></button>`).join('')}</div>`;
}
function recCard(r, kind, extra=''){
  const p = r.p, w = kind==='phone' ? whyPhone(p, G.phone.prio) : whyLaptop(p, G.laptop.use);
  const lab = priceInfo(p, kind==='phone'?G.phone.src:G.laptop.src, kind).s;
  return `<div class="card rec" data-g="open" data-k="${kind}" data-v="${p.id}">
    <div class="im">${imgTag(p,kind)}</div>
    <div class="body"><div class="top2"><b>${esc(p.n)}</b><span class="tag good" style="margin:0">${r.match}/100</span></div>
      <div style="font-weight:800;margin-top:2px">${mvr(r.price)} <span class="tiny mute" style="font-weight:600">${lab}</span></div>
      <ul class="why">${w.w.map(x=>`<li>${esc(x)}</li>`).join('')}${w.n.map(x=>`<li class="neg">${esc(x)}</li>`).join('')}${(()=>{ const u=soonFor(kind,p.id); return u?`<li class="neg">Successor expected in ${soonWhen(u).range}</li>`:''; })()}</ul>${extra}</div></div>`;
}
function viewPhoneResults(){
  const ph = G.phone, R = rankPhones({budget:ph.budget, src:ph.src, prio:ph.prio, brand:ph.brand});
  return `<button class="back" data-g="pback">‹ Change answers</button>
    <h1>Your top matches</h1><p class="lead">Up to ${mvr(ph.budget)} · ${({any:'new or used',local:'new',official:'ordered from abroad',used:'used on eBay'})[ph.src]} · ${ph.prio.map(k=>PRIOS.find(x=>x.id===k).n.toLowerCase()).join(', ')||'all-round'}</p>
    ${R.length ? R.slice(0,8).map(r=>recCard(r,'phone')).join('') : `<div class="card empty">Nothing fits that budget. Try raising it, or choose "Used on eBay".</div>`}
    <div class="note info">Prices include shipping (~$${G.shipPhone}) and 8% GST at MVR ${G.rate}/$. Malé shop prices are often higher; tap a phone to check the shops.</div>`;
}

/* upgrade flow */
function viewUpgrade(){
  const ph = G.phone, my = ph.my && findP(ph.my);
  if(ph.upStep===0 || !my) return `<h1>Which phone do you have now?</h1><p class="lead">We'll show what you gain by upgrading.</p>
    <input class="search" id="myq" placeholder="🔍  Search, e.g. iPhone 13, A54, Redmi Note" value="${esc(ph.myq)}"><div class="card list" id="mylist"></div>`;
  if(ph.upStep===1) return `<button class="back" data-g="upstep" data-v="0">‹ Change phone</button>
    <div class="card pad row" style="margin:8px 0 6px"><div style="width:52px">${imgTag(my,'phone')}</div><div><div class="tiny mute">Your phone</div><b>${esc(my.n)}</b><div class="tiny mute">${my.y} · updates ${my.upd<YEAR?'<span style="color:var(--bad)">ended '+my.upd+'</span>':'until '+my.upd}</div></div></div>
    <h2>What do you want to be better?</h2>
    <div class="tiles">${[['battery','🔋','Battery dies too fast'],['speed','🐢','It feels slow'],['camera','📸','Better photos'],['updates','🛡️','Updates / security'],['big','📺','Bigger screen'],['small','🤏','Smaller & lighter']].map(([v,e,t])=>`<button class="tile ${ph.pains.includes(v)?'on':''}" data-g="pain" data-v="${v}"><span class="em">${e}</span><b>${t}</b></button>`).join('')}</div>
    <h2>Brand</h2>
    <div class="tiles three">${[['stay','🤝',`Stay with ${my.b}`],['open','🔀','Open to anything'],['switch','🆕','Try a different brand']].map(([v,e,t])=>`<button class="tile ${ph.stay===v?'on':''}" data-g="ustay" data-v="${v}"><span class="em">${e}</span><b>${t}</b></button>`).join('')}</div>
    <h2>Budget</h2>${budgetBox('up', ph.upBudget, [4000,7000,10000,15000,20000,30000], 2000, 40000)}
    <div style="margin-top:12px">${srcTiles(ph.upSrc,'usrc')}</div>
    <div class="go"><button class="btn pri big" data-g="upstep" data-v="2">Show my upgrades →</button></div>`;
  // results
  const prio = ph.pains.length ? ph.pains : ['speed','camera','battery'];
  const resale = ib('phone',my.id)?.used?.med || (usedUsd(my)||40)*G.rate;
  const base = {budget:ph.upBudget, src:ph.upSrc, prio, brand:'any', exclude:my.id};
  const better = r => avg3(r.p) >= avg3(my)+4 || prio.some(k=>pMetric(r.p,k) >= pMetric(my,k)+8);
  const same = rankPhones({...base, sameBrand:my.b}).filter(better);
  const diff = rankPhones({...base, mustDiffBrand:my.b}).filter(better);
  const used = rankPhones({...base, src:'used'}).filter(better);
  const picks = [];
  const add = (r, label) => { if(r && !picks.some(x=>x.r.p.id===r.p.id)) picks.push({r,label}); };
  if(ph.stay!=='switch') add(same[0], `Best ${my.b} upgrade`);
  if(ph.stay!=='stay') add(diff[0], 'Best if you switch brand');
  add((ph.stay==='stay'?used.filter(r=>r.p.b===my.b):ph.stay==='switch'?used.filter(r=>r.p.b!==my.b):used)[0], 'Best value (used)');
  const rest = (ph.stay==='stay'?same:ph.stay==='switch'?diff:[...same,...diff].sort((a,b)=>b.q-a.q)).filter(r=>!picks.some(x=>x.r.p.id===r.p.id)).slice(0,3);
  const card = (r,label) => {
    const d = diffLines(my, r.p), sw = switchNotes(my, r.p);
    return `<div class="card pad" style="margin-bottom:12px">
      ${label?`<span class="tag info" style="margin:0 0 8px">${label}</span>`:''}
      <div class="row" data-g="open" data-k="phone" data-v="${r.p.id}" style="cursor:pointer"><div style="width:70px;height:84px;display:grid;place-items:center">${imgTag(r.p,'phone')}</div>
        <div style="flex:1"><b style="font-size:17px">${esc(r.p.n)}</b><div style="font-weight:800">${mvr(r.price)}</div><div class="tiny mute">${priceInfo(r.p, ph.upSrc, 'phone').s}</div>
        <div class="small" style="margin-top:4px">Upgrade cost after selling yours: <b>~${mvr(Math.max(0, r.price - resale))}</b></div></div><div class="mute">${ic('chev')}</div></div>
      <div class="diff">${d.map(([c,i,t])=>`<div class="${c}"><span class="i">${i}</span><span>${esc(t)}</span></div>`).join('')}</div>${soonNote('phone',r.p.id)}
      <details class="more" style="margin-top:10px"><summary>What changes if you switch${my.b===r.p.b?'':` from ${esc(my.b)}`}</summary>
        <div class="diff">${sw.map(([i,t])=>`<div><span class="i">${i}</span><span>${esc(t)}</span></div>`).join('')}</div></details>
    </div>`;
  };
  return `<button class="back" data-g="upstep" data-v="1">${ic('chevL')} Change answers</button>
    <h1>Upgrades from your ${esc(my.n)}</h1>
    <p class="lead">Your phone sells for about <b>${mvr(resale)}</b> used${ib('phone',my.id)?.used?' (iBay Malé asking price)':' (estimate)'}. That's taken off the upgrade cost below.</p>
    ${picks.length ? picks.map(x=>card(x.r,x.label)).join('') : `<div class="card empty">No clear upgrade in this budget. Try a higher budget or "Used on eBay".</div>`}
    ${rest.length ? `<h2>Also worth a look</h2>${rest.map(r=>card(r,'')).join('')}` : ''}`;
}
function renderMyList(){
  const el = $('#mylist'); if(!el) return;
  const q = G.phone.myq||'';
  const list = PHONES.filter(p=>matchQ(p,q)).sort((a,b)=>a.b.localeCompare(b.b) || (b.y*12+b.m)-(a.y*12+a.m));
  el.innerHTML = list.map(p=>`<div class="item" data-g="pickmy" data-v="${p.id}"><div style="width:40px;height:48px;display:grid;place-items:center;flex:none">${imgTag(p,'phone')}</div><div><b>${esc(p.n)}</b><span>${esc(p.b)} · ${p.y}</span></div><div class="arr">›</div></div>`).join('')
    || '<div class="empty">Not in the list yet. Pick the closest model.</div>';
}

/* browse (phones & laptops) */
/* search box on the Compare tab: add any model without going through Browse */
function cmpAdder(kind){
  const n = cmpArr(kind).length;
  return `<div class="card" style="padding:12px;margin-bottom:12px"><input class="search" id="cq_${kind}" placeholder="➕  Search any model to add (${n}/3)" style="margin:0" autocomplete="off"><div class="list" id="cqr_${kind}"></div></div>`;
}
function renderCq(kind, q){
  const el = $('#cqr_'+kind); if(!el) return;
  if(!qNorm(q)){ el.innerHTML=''; return; }
  const all = kind==='phone'?PHONES:kind==='laptop'?LAPTOPS:catItems(kind), on = cmpArr(kind);
  const list = all.filter(p=>matchQ(p,q)).slice(0,8);
  el.innerHTML = list.map(p=>`<div class="item" data-g="tcmp" data-k="${kind}" data-v="${p.id}" style="padding:10px 6px"><div style="width:40px;height:44px;display:grid;place-items:center;flex:none">${imgTag(p,kind)}</div><div class="grow"><b>${esc(p.n)}</b><span class="small mute">${esc(p.b)} · ${p.y}</span></div><span class="tag ${on.includes(p.id)?'good':''}">${on.includes(p.id)?'✓ Added':'+ Add'}</span></div>`).join('') || `<div class="small mute" style="padding:10px 4px">No match. Try fewer words, e.g. "s24" or "16 pro".</div>`;
}
/* forgiving search: ignores spaces, case, brackets; "+" = plus; matches ids like s25u / ip16pm too */
function qNorm(s){ return String(s||'').toLowerCase().replace(/\+/g,' plus ').replace(/["()'’.,\-_/]/g,' ').replace(/\bip(?=\d)/g,'iphone ').replace(/\s+/g,' ').trim(); }
/* typo-tolerant fallback: each word may be 1-2 letters off (approximate substring match) */
function fuzzIn(tok, hay){
  const k = tok.length<=3 ? 0 : tok.length<=6 ? 1 : 2; if(!k) return hay.includes(tok);
  let prev = new Array(hay.length+1).fill(0);
  for(let i=1;i<=tok.length;i++){ const cur=[i]; for(let j=1;j<=hay.length;j++) cur[j]=Math.min(prev[j]+1, cur[j-1]+1, prev[j-1]+(tok[i-1]===hay[j-1]?0:1)); if(i===tok.length) return Math.min(...cur)<=k; prev=cur; }
  return false;
}
function fuzzyQ(p, q){
  q = qNorm(q); if(!q) return true;
  const sq = qNorm(p.b+' '+p.n+' '+(p.sub||'')+' '+(p.os==='ios'?'apple iphone ios':'')).replace(/ /g,'');
  return q.split(' ').every(t => fuzzIn(t, sq));
}
function matchQ(p, q){
  q = qNorm(q); if(!q) return true;
  const hay = qNorm(p.b+' '+p.n+' '+(p.sub||'')+' '+(p.os==='ios'?'apple iphone ios':'')), sq = hay.replace(/ /g,''), id = String(p.id).toLowerCase();
  const qs = q.replace(/ /g,'');
  if(sq.includes(qs) || id===qs || id.startsWith(qs)&&qs.length>2) return true;
  return q.split(' ').every(t => sq.includes(t) || id===t);
}
function viewBrowse(kind){
  const st = G[kind], list0 = kind==='phone' ? PHONES : LAPTOPS;
  const brands = ['All', ...new Set(list0.map(p=>p.b))];
  const q = (st.q||'').trim();
  const r0 = searchList(list0, q, st, p=>(st.fb==='All'||p.b===st.fb), kind); let list = r0.list; const note = r0.note;
  const pr = p => bestPriceV(p,kind) ?? 1e9;
  const sorts = kind==='phone' ? {new:(a,b)=>(b.y*12+(b.m||6))-(a.y*12+(a.m||6)), low:(a,b)=>pr(a)-pr(b), high:(a,b)=>pr(b)-pr(a), cam:(a,b)=>b.cam-a.cam, bat:(a,b)=>b.bat-a.bat, perf:(a,b)=>b.perf-a.perf}
    : {new:(a,b)=>b.y-a.y, low:(a,b)=>pr(a)-pr(b), high:(a,b)=>pr(b)-pr(a), perf:(a,b)=>b.cpu-a.cpu, gpu:(a,b)=>b.gpu-a.gpu, bat:(a,b)=>b.hrs-a.hrs};
  list.sort(sorts[st.sort] || sorts.new);
  const opts = kind==='phone' ? [['new','Newest'],['low','Price: low to high'],['high','Price: high to low'],['cam','Best camera'],['bat','Best battery'],['perf','Fastest']]
    : [['new','Newest'],['low','Price: low to high'],['high','Price: high to low'],['perf','Fastest'],['gpu','Best for gaming'],['bat','Longest battery']];
  return browseShell(kind, st, `Search ${kind==='phone'?'phones':'laptops'} by name or model`, brands, list.length, opts) + note
    + `<div class="plist">${list.map(p=>gridCard(p,kind)).join('') || browseEmpty(kind, q)}</div>` + (q && list.length ? webRow(q) : '');
}
/* compare */
function viewCompare(kind){
  const ids = G.cmp[kind], items = ids.map(id=>getItem(kind,id)).filter(Boolean);
  if(!items.length) return `<div class="card empty"><div class="ei">${ic('scale')}</div><b>Nothing to compare yet</b><div class="small" style="margin-top:4px">Search above, or tick <b>Compare</b> on up to 3 ${kind}s while browsing.</div><button class="btn pri" style="margin-top:12px" data-g="${kind==='phone'?'pview':'lview'}" data-v="browse">Browse ${kind}s</button></div>`;
  const specs = kind==='phone' ? [
    ['grp','Display & design'], ['Screen', p=>p.scr+'"', null], ['Refresh rate', p=>p.hz+'Hz', p=>p.hz], ['Weight', p=>p.w+' g', p=>-p.w], ['Released', p=>p.y, null],
    ['Extras', p=>[p.fold&&'Foldable',p.pen&&'S Pen'].filter(Boolean).join(', ')||'—', null],
    ['grp','Performance & battery'], ['Speed', p=>p.perf, p=>p.perf], ['Camera', p=>p.cam, p=>p.cam], ['Battery', p=>p.bat, p=>p.bat], ['Charging', p=>p.chg+'W', p=>p.chg],
    ['grp','Support'], ['Updates until', p=>p.upd, p=>p.upd], ['Service in Maldives', p=>SERVICE[p.b]?'Yes':p.b==='Google'?'No official':'Limited', null],
  ] : [
    ['grp','Display & design'], ['System', p=>({mac:'macOS',win:'Windows',chrome:'ChromeOS'})[p.os], null], ['Screen', p=>p.scr+'"', null], ['Weight', p=>p.kg+' kg', p=>-p.kg], ['Released', p=>p.y, null],
    ['grp','Performance'], ['Processor', p=>p.cpu, p=>p.cpu], ['Graphics', p=>p.gpu, p=>p.gpu], ['RAM', p=>p.ram+'GB', p=>p.ram], ['Storage', p=>p.ssd>=1000?p.ssd/1000+'TB':p.ssd+'GB', p=>p.ssd], ['Battery', p=>'~'+p.hrs+' hrs', p=>p.hrs],
  ];
  return cmpHeads(kind, items) + cmpTable(kind, items, [...cmpPriceRows(kind), ...specs]) + cmpSummary(kind, items)
  + (kind==='phone'&&items.length>=2 ? `<div class="card pad" style="margin-top:12px"><h3>Switching between these</h3><div class="diff">${switchNotes(items[0],items[1]).map(([i,t])=>`<div><span class="i">${i}</span><span>${esc(t)}</span></div>`).join('')}</div></div>`:'')
  + `<div class="tiny mute" style="margin-top:10px">Speed, camera and battery are relative scores out of 100. ✓ marks the best in each row.</div>`;
}

/* ---------- laptops ---------- */
function viewLaptops(){
  const lp = G.laptop, n = G.cmp.laptop.length;
  const seg = `<div class="seg">${[['find',ic('sparkles')+'Find'],['browse',ic('search')+'Search'],['compare',ic('scale')+`Compare${n?` (${n})`:''}`]].map(([v,t])=>`<button class="${lp.view===v?'on':''}" data-g="lview" data-v="${v}">${t}</button>`).join('')}</div>`;
  if(lp.view==='browse') return `<div class="catalog-heading"><button class="back" data-g="nav" data-v="browse">${ic('chevL')} Categories</button><h1>Laptops</h1></div>` + seg + viewBrowse('laptop');
  if(lp.view==='compare') return seg + cmpAdder('laptop') + viewCompare('laptop');
  if(lp.results){
    const R = rankLaptops(lp);
    return seg + `<button class="back" data-g="lback">‹ Change answers</button><h1>Your top matches</h1>
      <p class="lead">Up to ${mvr(lp.budget)} · ${LUSES.find(u=>u.id===lp.use).n.toLowerCase()}</p>
      ${R.length ? R.slice(0,8).map(r=>recCard(r,'laptop')).join('') : `<div class="card empty">Nothing fits. Try a higher budget or "Used on eBay".</div>`}
      <div class="note info">Laptop prices vary a lot by configuration. Shown: base model, incl. ~$${G.shipLaptop} shipping and 8% GST.</div>`;
  }
  return seg + `<h1>Find your laptop</h1><p class="lead">Tell us how you'll use it.</p>
    ${comingSoonStrip('laptop')}
    <h3>1 · What's it for?</h3>
    <div class="tiles">${LUSES.map(u=>`<button class="tile ${lp.use===u.id?'on':''}" data-g="luse" data-v="${u.id}"><span class="em">${u.em}</span><b>${u.n}</b></button>`).join('')}</div>
    <h2 style="font-size:17px">2 · Budget</h2>${budgetBox('laptop', lp.budget, [6000,9000,12000,16000,20000,28000,40000], 4000, 50000)}
    <h2 style="font-size:17px">3 · Where to buy</h2>${srcTiles(lp.src,'lsrc')}
    <details class="more" ${lp.size!=='any'||lp.os!=='any'?'open':''}><summary>Size and system</summary>
      <label class="f">Size</label><div class="chips" style="flex-wrap:wrap">${[['any','No preference'],['light','Light & thin'],['big','Big screen']].map(([v,t])=>`<button class="chip ${lp.size===v?'on':''}" data-g="lsize" data-v="${v}">${t}</button>`).join('')}</div>
      <label class="f">System</label><div class="chips" style="flex-wrap:wrap">${[['any','Any'],['mac','Mac'],['win','Windows'],['chrome','Chromebook']].map(([v,t])=>`<button class="chip ${lp.os===v?'on':''}" data-g="los" data-v="${v}">${t}</button>`).join('')}</div>
    </details>
    <div class="go"><button class="btn pri big" data-g="lfind">Show my matches →</button></div>`;
}

/* ---------- detail ---------- */
function viewDetail(){
  const {kind, id} = G.detail, p = getItem(kind,id); if(!p){ G.detail=null; return viewHome(); }
  if(isCat(kind)) return catDetail(kind, p);
  const isP = kind==='phone', u = usedUsd(p,kind), w = G.watch.some(x=>x.kind===kind && x.id===id), c = G.cmp[kind].includes(id);
  const q = p.n.replace(/\s*\(.*?\)\s*/g,' ').trim();
  const my = isP && G.phone.my && G.phone.my!==id ? findP(G.phone.my) : null;
  const off = OFFICIAL[p.b] && isP ? OFFICIAL[p.b] : OFFICIAL_LAPTOP[p.b] || gsearch(p.b+' official store');
  const tags = isP ? [p.fold&&'Foldable', p.pen&&'S Pen', p.hz>=120&&`${p.hz}Hz screen`, `${p.scr}"`, `${p.chg}W charging`, p.upd-YEAR>=6&&`Updates to ${p.upd}`].filter(Boolean)
    : [({mac:'macOS',win:'Windows',chrome:'ChromeOS'})[p.os], `${p.scr}"`, `${p.kg} kg`, `${p.ram}GB RAM`, `~${p.hrs} hrs battery`];
  const pros = [], cons = [];
  if(isP){
    if(p.perf>=90) pros.push('Top-tier speed'); if(p.cam>=90) pros.push('Excellent camera'); if(p.bat>=88) pros.push('Great battery life');
    if(p.upd-YEAR>=6) pros.push('Long software support'); if(p.chg>=60) pros.push('Very fast charging'); if(p.w<=175) pros.push('Light in the hand'); if(p.pen) pros.push('Built-in S Pen'); if(p.fold) pros.push('Folds out to a big screen');
    if(p.hz<=60) cons.push('60Hz screen (less smooth)'); if(p.bat<65) cons.push('Weak battery'); if(p.chg<=20) cons.push('Slow charging'); if(p.w>=225) cons.push('Heavy');
    if(p.upd<=YEAR+1) cons.push(p.upd<YEAR?'No more updates':'Updates end soon'); if(p.cam<60) cons.push('Basic camera'); if(p.b==='Google') cons.push('No official sales/service in Maldives');
  } else {
    if(p.cpu>=85) pros.push('Very fast'); if(p.gpu>=70) pros.push('Handles modern games'); if(p.hrs>=15) pros.push('All-day battery'); if(p.kg<=1.35) pros.push('Light to carry'); if(p.ram>=32) pros.push('Lots of RAM');
    if(p.ram<=8) cons.push('Only 8GB RAM'); if(p.hrs<=6) cons.push('Short battery life'); if(p.kg>=2.1) cons.push('Heavy'); if(p.os==='mac') cons.push('Limited PC game support'); if(p.ssd<=256) cons.push('Small storage');
  }
  if(!pros.length) pros.push('Solid all-rounder for the price'); if(!cons.length) cons.push('Nothing major');
  const bars = isP ? [['Speed',p.perf],['Camera',p.cam],['Battery',p.bat]] : [['Processor',p.cpu],['Graphics',p.gpu],['Battery',lMetric(p,'hrs')],['Portability',lMetric(p,'kg')]];
  return `<button class="back" data-g="close">${ic('chevL')} Back</button>
  <div class="card dhero"><div class="detail-intro"><div class="im">${imgTag(p,kind)}</div><div class="detail-identity">
    <div class="detail-brand">${esc(p.b)} · ${p.y}</div><h1>${esc(p.n)}</h1>
    <div class="detail-tags">${tags.slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div></div>
    ${priceSummary(p,kind)}
    <div class="dacts">
      <button class="btn sm ${w?'pri':''}" data-g="twatch" data-k="${kind}" data-v="${id}">${ic('heart')} ${w?'Saved':'Save'}</button>
      <button class="btn sm ${c?'pri':''}" data-g="tcmp" data-k="${kind}" data-v="${id}">${ic('scale')} ${c?'In compare':'Compare'}</button>
      <button class="btn sm pri shop-primary" data-g="shoppick" data-k="${kind}" data-v="${id}">${ic('store')} Compare shops</button>
      <button class="btn sm" data-g="plan" data-k="${kind}" data-v="${id}">${ic('wallet')} ${planFor(kind,id)?'Saving plan':'Save up for this'}</button>
      ${my?`<button class="btn sm" data-g="vsmine" data-v="${id}">${ic('refresh')} vs my ${esc(my.n)}</button>`:''}
    </div>${goodTime(kind,p)}${soonNote(kind,id)}</div>
  ${storageBlock(kind,p)}
  <details class="detail-group" open><summary>Current and recent listings</summary>
  ${listingsBlock(kind,id)}
  ${ebayListingsBlock(kind,id)}</details>

  ${finishBlock(p)}
  <details class="detail-group"><summary>Other shops and buying links</summary>
  <div class="sources">
    <div class="card src"><div class="h"><span class="em">🏬</span><b>Malé shops</b><div class="p">${(()=>{ const i=ib(kind,id), x=i?.new||i?.used; return x?`<small>${i.new?'new':'used'} on iBay</small>~${mvr(x.med)}`:'<small>live listings</small>iBay'; })()}</div></div>${ibayBlock(kind,id)}
      <div class="small mute" style="margin-top:6px">See real asking prices from Malé shops and sellers on iBay (new and used), or check the shops directly. Watch out for copies and "for parts" phones at very low prices.</div>
      <div class="acts"><a class="btn sm ink" target="_blank" rel="noopener" href="${ibay(q,kind)}">iBay Malé prices ↗</a>${isP?`<a class="btn sm" target="_blank" rel="noopener" href="${gsearch('site:dhiraagu.com.mv '+q)}">Dhiraagu</a><a class="btn sm" target="_blank" rel="noopener" href="${gsearch('site:ooredoo.mv '+q)}">Ooredoo</a>`:''}
        <a class="btn sm" target="_blank" rel="noopener" href="${gsearch(q+' price Maldives MVR')}">Malé shops</a>
        <a class="btn sm" target="_blank" rel="noopener" href="${fbm(q)}">Facebook Marketplace</a></div>
      ${isP && SERVICE[p.b] ? `<div class="note info">🛠️ ${esc(SERVICE[p.b])}</div>` : isP ? `<div class="note info">🛠️ ${esc(SERVICE.default)}</div>` : ''}
    </div>
    <div class="card src"><div class="h"><span class="em">🌐</span><b>Official store</b><div class="p">${p.usd?`<small>${usd(p.usd)}${p.ap?' approx':''} · delivered</small>${mvr(landed(p.usd,kind))}`:'<small>no longer sold new</small>—'}</div></div>
      ${p.usd?`<div class="small mute" style="margin-top:6px">${usd(p.usd)} = ${mvr(p.usd*G.rate)}, plus ~$${ship(kind)} shipping and 8% GST.${p.ap?' This brand isn\'t sold officially in the US, so the price is approximate.':''}</div>`:''}
      <div class="acts"><a class="btn sm" target="_blank" rel="noopener" href="${off}">Official site ↗</a>${p.usd?`<button class="btn sm" data-g="calc" data-u="${p.usd}" data-k="${kind}">🧮 Exact import cost</button>`:''}</div></div>
    <div class="card src"><div class="h"><span class="em">🛒</span><b>eBay</b><div class="p">${eb(kind,id)?.used?`<small>cheapest used · delivered</small>${mvr(landedTot(eb(kind,id).used.low))}`:u?`<small>used ≈ ${usd(u)} · delivered</small>${mvr(landed(u,kind))}`:'<small>too new for used deals</small>New only'}</div></div>
      <div class="acts"><a class="btn sm ink" target="_blank" rel="noopener" href="${ebayLink(q+(isP?' unlocked':''),'used',kind, u?u*0.6:0, u?u*1.5:0)}">Used on eBay ↗</a>
        <a class="btn sm" target="_blank" rel="noopener" href="${ebayLink(q+(isP?' unlocked':''),'new',kind)}">New on eBay ↗</a>${u?`<button class="btn sm" data-g="calc" data-u="${u}" data-k="${kind}">🧮 Import cost</button>`:''}</div>
      ${isP?`<div class="tiny mute" style="margin-top:8px">Tip: look for "Factory unlocked", clean IMEI and battery health 85%+. <a href="#" data-g="tips">Checklist</a></div>`:''}</div>
  </div></details>

  ${historyBlock(kind,id)}
  ${reportsBlock(kind,p)}
  <h2>How good is it?</h2>
  <div class="card pad">${(()=>{ const s = isP ? specOf(id) : null;
      if(isP) return `<dl class="specs" style="margin-bottom:14px">${s?`<dt>Chip</dt><dd>${esc(s.chip)}</dd><dt>RAM</dt><dd>${s.ram} GB</dd><dt>Storage from</dt><dd>${gbLabel(s.store)}</dd><dt>Main camera</dt><dd>${s.cam} MP</dd>${s.batt?`<dt>Battery</dt><dd>${s.batt.toLocaleString()} mAh</dd>`:''}`:''}<dt>Screen</dt><dd>${p.scr}" · ${p.hz}Hz</dd><dt>Weight</dt><dd>${p.w} g</dd><dt>Charging</dt><dd>${p.chg}W</dd><dt>Updates until</dt><dd>${p.upd}</dd></dl>${s?'':`<div class="tiny mute" style="margin:-6px 0 12px">Full spec sheet: <a target="_blank" rel="noopener" href="${gsearch('gsmarena '+p.n+' specs')}">GSMArena ↗</a></div>`}`;
      return `<dl class="specs" style="margin-bottom:14px"><dt>System</dt><dd>${({mac:'macOS',win:'Windows',chrome:'ChromeOS'})[p.os]}</dd><dt>RAM</dt><dd>${p.ram} GB</dd><dt>Storage</dt><dd>${p.ssd>=1000?p.ssd/1000+' TB':p.ssd+' GB'}</dd><dt>Screen</dt><dd>${p.scr}"</dd><dt>Weight</dt><dd>${p.kg} kg</dd><dt>Battery</dt><dd>~${p.hrs} hrs</dd></dl>`; })()}
    <div class="bars">${bars.map(([t,v])=>`<div class="barrow"><span>${t}</span><div class="t"><i style="width:${v}%"></i></div><b>${Math.round(v)}</b></div>`).join('')}</div>
    <div class="proscons" style="margin-top:14px"><div><b class="up">👍 Good</b><ul>${pros.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><b class="down">👎 Not so good</b><ul>${cons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
    <div class="tiny mute" style="margin-top:10px">Scores are editorial ratings out of 100, not laboratory benchmarks. Specifications and update dates need manufacturer confirmation.</div></div>
  ${my?`<div id="vsmine"></div>`:''}
  ${tcoBlock(kind, p, (prices(p,kind).newBest||prices(p,kind).lowest)?.v)}
  ${creditSnippet((prices(p,kind).newBest||prices(p,kind).lowest)?.v)}`;
}
function vsMine(id){
  const my = findP(G.phone.my), p = findP(id), el = $('#vsmine'); if(!el) return;
  el.innerHTML = `<h2>Compared with your ${esc(my.n)}</h2><div class="card pad"><div class="diff">${diffLines(my,p).map(([c,i,t])=>`<div class="${c}"><span class="i">${i}</span><span>${esc(t)}</span></div>`).join('')}</div>
    <h3 style="margin-top:14px">If you switch</h3><div class="diff">${switchNotes(my,p).map(([i,t])=>`<div><span class="i">${i}</span><span>${esc(t)}</span></div>`).join('')}</div></div>`;
  el.scrollIntoView({behavior:'smooth'});
}

/* ---------- calculator ---------- */
const CURR = {USD:['US dollar','$'], EUR:['Euro','€'], GBP:['British pound','£'], AED:['UAE dirham','AED '], INR:['Indian rupee','₹'], CNY:['Chinese yuan','¥'], SGD:['Singapore dollar','S$']};
const CURR_DEF = {EUR:18.0, GBP:20.5, AED:4.2, INR:0.18, CNY:2.15, SGD:11.9};
function viewCalc(){
  const c = G.calc; c.cur = c.cur||'USD'; c.gstPct = c.gstPct ?? 8;
  const sym = CURR[c.cur][1];
  return `<button class="back" data-g="closecalc">${ic('chevL')} Back</button>
  <h1>Import cost calculator</h1><p class="lead">What it really costs to bring something into the Maldives, with every line shown.</p>
  <div class="card pad calc">
    <div class="rowf"><div><label class="f" style="margin-top:0" for="c_cur">Currency</label><select id="c_cur">${Object.entries(CURR).map(([k,[n]])=>`<option value="${k}" ${c.cur===k?'selected':''}>${k} · ${n}</option>`).join('')}</select></div>
      <div><label class="f" style="margin-top:0" for="c_rate">MVR per 1 ${c.cur}</label><input class="field" type="number" step="0.01" inputmode="decimal" id="c_rate" value="${c.rate}"></div></div>
    <div class="tiny mute" style="margin-top:6px">${c.cur==='USD'?`Default comes from Settings (now ${G.rate}).`:'Pre-filled with an approximate rate.'} Rates change, so type the rate you'll actually pay.</div>
    <div class="rowf"><div><label class="f" for="c_price">Item price (${sym.trim()})</label><input class="field" type="number" inputmode="decimal" id="c_price" value="${c.price||''}" placeholder="e.g. 699"></div>
      <div><label class="f" for="c_ship">Shipping (${sym.trim()})</label><input class="field" type="number" inputmode="decimal" id="c_ship" value="${c.ship??''}"></div></div>
    <div class="rowf"><div><label class="f" for="c_duty">Customs duty %</label><input class="field" type="number" step="1" inputmode="decimal" id="c_duty" value="${c.duty}"></div>
      <div><label class="f" for="c_gstp">GST %</label><input class="field" type="number" step="0.5" inputmode="decimal" id="c_gstp" value="${c.gstPct}"></div></div>
    <label class="switch" style="border:0;padding-bottom:0"><span>Charge GST</span><input type="checkbox" id="c_gst" ${c.gst?'checked':''}></label>
    <label class="f" for="c_local">Malé shop price, to compare (MVR, optional)</label><input class="field" type="number" inputmode="numeric" id="c_local" value="${c.local||''}" placeholder="e.g. 15999">
    <div class="res" id="c_res" aria-live="polite"></div>
    <div class="tiny mute" style="margin-top:10px">How it's worked out: duty on CIF (item + shipping), then GST on CIF + duty. Phones and laptops are often 0% duty; other electronics can be 5 to 10%. Small personal parcels may clear without tax. These are your inputs, not official rulings, so check with Maldives Customs for big purchases.</div>
  </div>`;
}
function calcUpdate(){
  const c = G.calc; if(!c) return;
  const v = id => parseFloat($('#'+id)?.value);
  c.price = v('c_price')||0; c.ship = isNaN(v('c_ship'))?0:v('c_ship'); c.rate = v('c_rate')||0; c.duty = isNaN(v('c_duty'))?0:v('c_duty'); c.gst = $('#c_gst').checked; c.local = v('c_local')||0;
  c.gstPct = isNaN(v('c_gstp')) ? 8 : Math.max(0, v('c_gstp'));
  gsave();
  const el = $('#c_res');
  if(!(c.rate>0)){ el.innerHTML = '<div class="small" style="color:var(--bad)">Enter an exchange rate above 0.</div>'; return; }
  const cif = (c.price + c.ship) * c.rate, duty = cif*c.duty/100, gst = c.gst ? (cif+duty)*c.gstPct/100 : 0, tot = cif+duty+gst;
  const line = (a,b,cls='')=>`<div class="line ${cls}"><span>${a}</span><b>${b}</b></div>`;
  let cmp = '';
  if(c.local && c.price){ const d = c.local - tot; cmp = `<div class="note ${d>0?'good':'warn'}" style="margin-top:12px">${d>0?`Importing saves about <b>${mvr(d)}</b> (${Math.round(d/c.local*100)}%) vs the Malé shop, before any warranty difference.`:`The Malé shop is cheaper by about <b>${mvr(-d)}</b>, and usually comes with local warranty.`}</div>`; }
  el.innerHTML = c.price ? `<div class="small mute">Estimated landed cost</div><div class="big">${mvr(tot)}</div>
    ${line(`Item (${CURR[c.cur][1]}${c.price.toLocaleString()} × ${c.rate})`, mvr(c.price*c.rate))}${line('Shipping', mvr(c.ship*c.rate))}${line(`Duty (${c.duty}%)`, mvr(duty))}${line(`GST (${c.gst?c.gstPct:0}%)`, mvr(gst))}${line('Total', mvr(tot),'tot')}${cmp}` : '<div class="small mute">Enter a price to see the total.</div>';
}

/* ---------- saved ---------- */
function viewSaved(){
  const sv = G.savedView;
  const seg = `<div class="seg">${[['watch',ic('heart')+`Saved (${G.watch.length})`],['pcs',ic('monitor')+`PC builds (${S.saved.length})`]].map(([v,t])=>`<button class="${sv===v?'on':''}" data-g="sview" data-v="${v}">${t}</button>`).join('')}</div>`;
  if(sv==='pcs') return seg + (S.saved.length ? S.saved.map((s,i)=>{ const q=partsOf(s.build); return `<div class="card sv"><b>${esc(s.name)}<div class="small mute">${q.cpu?esc(shortCpu(q.cpu)):''} · ${q.gpu?esc(shortGpu(q.gpu)):''}</div></b><button class="btn sm" data-g="openpc" data-v="${i}">Open</button></div>`; }).join('') : `<div class="card empty">No saved PC builds yet.<br><br><button class="btn pri" data-g="nav" data-v="pc">Build a PC</button></div>`);
  if(!G.watch.length) return seg + `<div class="card empty"><div class="ei">${ic('heart')}</div><b>Nothing saved yet</b><div class="small" style="margin-top:4px">Tap <b>Save</b> on any product to keep it here, and note the prices you see in shops.</div><button class="btn pri" style="margin-top:12px" data-g="nav" data-v="phones">Browse phones</button></div>`;
  const kinds = [...new Set(G.watch.map(w=>w.kind))].filter(k=>G.watch.filter(w=>w.kind===k).length>=2);
  return seg + (kinds.length?`<div class="wrapflex" style="margin-bottom:12px">${kinds.map(k=>`<button class="btn sm" data-g="cmpsaved" data-k="${k}">${ic('scale')} Compare saved ${KIND_NAME(k).toLowerCase()}</button>`).join('')}</div>`:'') + G.watch.map((w,i)=>{
    const p = getItem(w.kind,w.id); if(!p) return '';
    const low = w.notes.length ? Math.min(...w.notes.map(n=>n.price)) : null;
    const pl = priceLabel(p,w.kind);
    return `<div class="card wl"><div class="h" data-g="open" data-k="${w.kind}" data-v="${p.id}" style="cursor:pointer">${imgTag(p,w.kind)}<div style="flex:1"><b>${esc(p.n)}</b><div class="tiny mute">${(()=>{ const r=prices(p,w.kind), x=r.newBest||r.lowest; return x?`${mvr(x.v)} · ${x.kind==='listed'?'listed in Malé':'estimate'}`:'No price data'; })()}</div>${changeBadge(w.kind,p.id)}${low?`<div class="small" style="color:var(--good);font-weight:700">Lowest you've seen: ${mvr(low)}</div>`:''}</div><span class="mute">›</span></div>
      ${w.notes.length?`<div class="pricelog">${w.notes.slice().reverse().map(n=>`<div><span>${esc(n.where||'—')} <span class="tiny mute">${new Date(n.date).toLocaleDateString()}</span></span><b>${mvr(n.price)}</b></div>`).join('')}</div>`:''}
      ${V.open===i?`<div class="form" style="grid-template-columns:1fr 1fr"><input type="number" inputmode="numeric" id="wn_price" placeholder="Price (MVR)"><input type="text" id="wn_where" placeholder="Where? e.g. shop name, eBay"><div class="formacts"><button class="btn pri sm" data-g="wnsave" data-v="${i}">Save price</button><button class="btn sm link" data-g="wnclose">Cancel</button></div></div>`
        :`<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" data-g="wnopen" data-v="${i}">＋ Note a price</button><button class="btn sm link" data-g="wdel" data-v="${i}">Remove</button></div>`}</div>`;
  }).join('');
}

/* ---------- settings / theme / sheet ---------- */
function sheet(html, options={}){
  const d=document.createElement('div'); d.className='sheet app-sheet'+(options.fullscreen?' settings-sheet':'');
  d.innerHTML = `<div class="in"><header class="sheet-header"><button type="button" data-close class="sheet-back" aria-label="Back to previous screen">${ic('chevL')}<span>Back</span></button><h3 class="sheet-title"></h3>${options.fullscreen?'<button type="button" class="sheet-done" data-close>Done</button>':'<button type="button" class="sheet-done sheet-x" aria-label="Close dialog" data-close>'+ic('x')+'</button>'}</header><div class="sheet-body">${html}</div></div>`;
  const heading=d.querySelector('.sheet-body > h3:first-child');
  const title=options.title||heading?.textContent||'Details';
  d.querySelector('.sheet-title').textContent=title;
  if(heading)heading.remove();
  document.body.appendChild(d);
  document.body.classList.add('sheet-open');
  dialogAccess(d,title);
  let closed=false;
  const close=()=>{
    if(closed)return;
    closed=true; d.remove();
  };
  d.addEventListener('click',e=>{
    if(e.target===d||e.target.closest('[data-close]')){close();return;}
    const t=e.target.closest('[data-g]');if(t){close();onG(t,e);}
  });
  const obs=new MutationObserver(()=>{
    if(d.isConnected)return;
    obs.disconnect();
    if(!document.querySelector('.app-sheet'))document.body.classList.remove('sheet-open');
    options.onClose?.();
  });
  obs.observe(document.body,{childList:true});
  return d;
}
function resolvedTheme(){ return G.theme==='auto' ? (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light') : G.theme; }
function applyTheme(){
  const t = resolvedTheme(); document.documentElement.dataset.theme = t; document.documentElement.dataset.motion=G.motion==='reduce'?'reduce':'full';
  $('#themeColor').setAttribute('content', t==='dark'?'#101D21':'#F4F5F2');
}
function openPrefs(){
  const d = sheet(`<section class="settings-group"><h4>Appearance</h4>
    <label class="f">Theme</label>
    <div class="seg" style="position:static;margin:0">${[['auto','Auto'],['light',ic('sun')+' Light'],['dark',ic('moon')+' Dark']].map(([v,t])=>`<button class="${G.theme===v?'on':''}" data-theme-set="${v}" aria-pressed="${G.theme===v}">${t}</button>`).join('')}</div>
    <label class="f">Animations</label>
    <div class="seg" style="position:static;margin:0">${[['full',ic('sparkles')+' Full'],['reduce','Reduced']].map(([v,t])=>`<button class="${G.motion===v?'on':''}" data-motion-set="${v}" aria-pressed="${G.motion===v}">${t}</button>`).join('')}</div>
    <div class="tiny mute" style="margin-top:6px">Your device's reduced-motion preference is always respected.</div>
    <label class="f">Language</label>
    <div class="seg" style="position:static;margin:0">${[['en','English'],['dv','ދިވެހި']].map(([v,t])=>`<button class="${(G.lang||'en')===v?'on':''}" data-lang-set="${v}" aria-pressed="${(G.lang||'en')===v}">${t}</button>`).join('')}</div>
    <div class="tiny mute" style="margin-top:4px">Dhivehi covers the main screens and menus; product details stay in English.</div>
    </section><section class="settings-group"><h4>Prices &amp; shipping</h4>
    <label class="f">Live prices server</label>
    <input class="field" id="p_live" placeholder="https://….workers.dev" value="${esc(G.liveApi||'')}" autocomplete="off">
    <div class="tiny mute" style="margin-top:4px">${LIVE_API_DEFAULT?'Built in already; only change this if told to.':'Paste the Worker address here to switch on live iBay and eBay prices.'}</div>
    <label class="f">Dollar rate (MVR per $1)</label>
    <input class="field" type="number" step="0.01" id="p_rate" value="${G.rate}">
    <div class="pills" style="justify-content:flex-start"><button class="pill" data-rate="15.42">Official 15.42</button><button class="pill" data-rate="18.5">Bank card ~18.5</button><button class="pill" data-rate="20">Market ~20</button></div>
    <div class="row" style="margin-top:4px"><div class="grow"><label class="f">Phone shipping ($)</label><input class="field" type="number" id="p_sp" value="${G.shipPhone}"></div><div class="grow"><label class="f">Laptop shipping ($)</label><input class="field" type="number" id="p_sl" value="${G.shipLaptop}"></div></div>
    </section><section class="settings-group"><h4>Marketplace</h4>
    <label class="f">eBay site</label>
    <select id="p_site">${Object.entries(SITES).map(([k,v])=>`<option value="${k}" ${S.site===k?'selected':''}>${v.n}</option>`).join('')}</select>
    <div style="height:8px"></div>
    <label class="switch"><span>Buy It Now only<div class="tiny mute">Hide eBay auctions</div></span><input type="checkbox" id="p_bin" ${S.bin?'checked':''}></label>
    <label class="switch"><span>Sellers worldwide<div class="tiny mute">Include items from other countries</div></span><input type="checkbox" id="p_world" ${S.world?'checked':''}></label>
    </section><button class="btn full" data-about>${ic('info')} About this guide</button>`,
    {title:'Settings',fullscreen:true,onClose:()=>route()});
  d.querySelector('[data-about]').onclick = ()=>{ d.remove(); openAbout({onClose:openPrefs}); };
  d.querySelectorAll('[data-lang-set]').forEach(b=>b.onclick=()=>{ G.lang=b.dataset.langSet; gsave(); d.querySelectorAll('[data-lang-set]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));}); });
  d.querySelectorAll('[data-motion-set]').forEach(b=>b.onclick=()=>{ G.motion=b.dataset.motionSet; gsave(); applyTheme(); d.querySelectorAll('[data-motion-set]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));}); });
  d.querySelectorAll('[data-theme-set]').forEach(b=>b.onclick=()=>{ G.theme=b.dataset.themeSet; gsave(); applyTheme(); d.querySelectorAll('[data-theme-set]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b));}); });
  d.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{ d.querySelector('#p_rate').value=b.dataset.rate; G.rate=+b.dataset.rate; gsave(); });
  d.querySelector('#p_rate').onchange = e=>{ G.rate = parseFloat(e.target.value)||15.42; gsave(); };
  d.querySelector('#p_live').onchange = e=>{ const v=e.target.value.trim(); try{const u=new URL(v);G.liveApi=u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash?u.href.replace(/\/+$/,''):'';}catch{G.liveApi='';} gsave(); toast(G.liveApi?'Live prices switched on':'Live prices off'); };
  d.querySelector('#p_sp').onchange = e=>{ G.shipPhone = Math.max(0,+e.target.value||0); gsave(); };
  d.querySelector('#p_sl').onchange = e=>{ G.shipLaptop = Math.max(0,+e.target.value||0); gsave(); };
  d.querySelector('#p_site').onchange = e=>{ const rate=site().rate; S.site=e.target.value; S.budget=Math.round(S.budget/rate*site().rate); S.gBudget=Math.round(S.gBudget/rate*site().rate); save(); };
  d.querySelector('#p_bin').onchange = e=>{ S.bin=e.target.checked; save(); };
  d.querySelector('#p_world').onchange = e=>{ S.world=e.target.checked; save(); };
}

/* =====================================================================
   EVENTS
   ===================================================================== */
function toggle(arr, v, max){ const i = arr.indexOf(v); if(i>=0) arr.splice(i,1); else { arr.push(v); if(max && arr.length>max) arr.shift(); } }
function onG(el, e){
  const a = el.dataset.g, v = el.dataset.v, k = el.dataset.k;
  if(el.tagName==='A' && a!=='tips') return;
  if(e && el.tagName==='A') e.preventDefault();
  const ph = G.phone, lp = G.laptop;
  switch(a){
    case 'nav': nav(v); return;
    case 'upgrade': G.tab='phones'; ph.view='upgrade'; ph.upStep = ph.my?1:0; G.detail=null; break;
    case 'calc': G.calc = {price:el.dataset.u?Math.round(+el.dataset.u):'', ship:el.dataset.k?ship(el.dataset.k):30, rate:G.rate, duty:G.duty, gst:true, local:''}; gsave(); route(); calcUpdate(); window.scrollTo({top:0}); return;
    case 'closecalc': G.calc=null; break;
    case 'tips': openTips(); return;
    case 'browsecat': { if(v==='pc'){nav('pc');return;} if(k==='phone'||k==='laptop'||isCat(k)){stOf(k).view='browse';nav(v);return;} break; }
    case 'pview': ph.view=v; if(v==='upgrade' && ph.my && ph.upStep===0) ph.upStep=1; G.detail=null; break;
    case 'lview': lp.view=v; G.detail=null; break;
    case 'psrc': ph.src=v; gsave(); document.querySelectorAll('[data-g=psrc]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'usrc': ph.upSrc=v; gsave(); document.querySelectorAll('[data-g=usrc]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'lsrc': lp.src=v; gsave(); document.querySelectorAll('[data-g=lsrc]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'prio': toggle(ph.prio, v, 3); gsave(); document.querySelectorAll('[data-g=prio]').forEach(t=>t.classList.toggle('on', ph.prio.includes(t.dataset.v))); return;
    case 'pbrand': ph.brand=v; break;
    case 'bpreset': budSet(k, +v); break;
    case 'cview': cs(k).view=v; G.detail=null; break;
    case 'cuse': cs(k).use=v; gsave(); document.querySelectorAll('[data-g=cuse]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'cpos': cs(k).pos=v; break;
    case 'csrc': cs(k).src=v; gsave(); document.querySelectorAll('[data-g=csrc]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'cfind': cs(k).results=true; break;
    case 'cback': cs(k).results=false; break;
    case 'csub': cs(k).sub=v; break;
    case 'credit': G.creditFrom = {tab:G.tab, detail:G.detail?{...G.detail}:null}; G.credit = Object.assign(G.credit||{}, el.dataset.u?{price:+el.dataset.u, down:0}:{}); G.tab='credit'; G.detail=null; G.calc=null; break;
    case 'qpick': G.quiz={kind:v, ans:[]}; break;
    case 'qans': G.quiz.ans.push(+v); break;
    case 'qback': G.quiz.ans.pop(); break;
    case 'qreset': G.quiz=null; break;
    case 'qretake': G.quiz.ans=[]; break;
    case 'qshare': { const t = app.querySelector('h1')?.innerText||''; const m = app.querySelectorAll('h1')[1]?.innerText||''; copy(`I'm "${t}" and my perfect match is the ${m}! Take the quiz: ${location.href.split('#')[0]}`, 'Result copied, paste it anywhere'); return; }
    case 'crset': G.credit[k] = +v; gsave(); creditUpdate(); return;
    case 'pfind': ph.results=true; break;
    case 'pback': ph.results=false; break;
    case 'pickmy': ph.my=v; ph.upStep=1; break;
    case 'upstep': ph.upStep=+v; break;
    case 'pain': toggle(ph.pains, v); gsave(); el.classList.toggle('on'); return;
    case 'ustay': ph.stay=v; gsave(); document.querySelectorAll('[data-g=ustay]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'luse': lp.use=v; gsave(); document.querySelectorAll('[data-g=luse]').forEach(t=>t.classList.toggle('on',t===el)); return;
    case 'lsize': lp.size=v; break;
    case 'los': lp.os=v; break;
    case 'lfind': lp.results=true; break;
    case 'lback': lp.results=false; break;
    case 'fb': stOf(k).fb=v; break;
    case 'open': addRecent(k,v); G.detail={kind:k,id:v}; G.calc=null; gsave(); route(); window.scrollTo({top:0}); return;
    case 'search': openSearch(); return;
    case 'discopen': openDisc(+v); return;
    case 'livecheck': liveCheck(k, v); return;
    case 'weblookup': G.webFrom={tab:G.tab, detail:G.detail}; G.web={q:v}; G.tab='web'; G.detail=null; break;
    case 'webback': { const f=G.webFrom; G.tab=f?.tab&&f.tab!=='web'?f.tab:'home'; G.detail=f?.detail||null; break; }
    case 'stor': { G.stor=G.stor||{}; G.stor[k+':'+v]=+el.dataset.gb; break; }
    case 'plan': { const p=getItem(k,v); const ex=planFor(k,v); if(ex){ nav('plans'); return; } planSheet(k, v, (prices(p,k).newBest||prices(p,k).lowest)?.v || 10000); return; }
    case 'plandep': { const inp=$('#pd_'+k+'_'+v); const a=+inp?.value; if(!(a>0)) return toast('Enter an amount'); const pl=planFor(k,v); pl.saved+=a; toast(pl.saved>=pl.target?'Goal reached!':'Savings added'); break; }
    case 'plandel': G.plans=(G.plans||[]).filter(x=>!(x.kind===k&&x.id===v)); break;
    case 'report': reportSheet(k, v); return;
    case 'sharecmp': shareCompare(k); return;
    case 'install': installSheet(); return;
    case 'dirf': G.dirF=v; break;
    case 'rspick': G.resale={...(G.resale||{}), kind:k, id:v}; break;
    case 'rsclear': G.resale.id=null; break;
    case 'rscond': G.resale.cond=v; break;
    case 'rsupgrade': G.phone.my=v; G.phone.upStep=1; G.phone.view='upgrade'; G.tab='phones'; break;
    case 'lang': G.lang=v; break;
    case 'settings': openPrefs(); return;
    case 'about': openAbout(); return;
    case 'clearrecent': G.recent=[]; break;
    case 'fpb': stOf(k).pb=v; break;
    case 'fsf': { const s=stOf(k); s.sf=s.sf||[]; toggle(s.sf, v); break; }
    case 'fclear': { const s=stOf(k); s.pb='all'; s.sf=[]; s.q=''; s.fb='All'; if(s.sub) s.sub='All'; break; }
    case 'shoppick': G.shops={kind:k,id:v,q:(G.shops||{}).q||''}; G.tab='shops'; G.detail=null; G.calc=null; break;
    case 'shopclear': G.shops.id=null; break;
    case 'cmpsaved': { const ids=G.watch.filter(w=>w.kind===k).map(w=>w.id).slice(0,3); cmpArr(k).splice(0, cmpArr(k).length, ...ids); G.tab=KIND_TAB(k); stOf(k).view='compare'; G.detail=null; break; }
    case 'crback': { const f=G.creditFrom; G.tab=f?.tab||'home'; G.detail=f?.detail||null; break; }
    case 'close': G.detail=null; break;
    case 'tcmp': { e&&e.stopPropagation(); const arr=cmpArr(k); if(arr.includes(v)) arr.splice(arr.indexOf(v),1); else { if(arr.length>=3){ toast('Compare up to 3 at a time'); return; } arr.push(v); toast('Added to compare'); } break; }
    case 'gocmp': stOf(k).view='compare'; G.detail=null; break;
    case 'twatch': { const i=G.watch.findIndex(x=>x.kind===k&&x.id===v); if(i>=0){ G.watch.splice(i,1); toast('Removed from saved'); } else { G.watch.unshift({kind:k,id:v,notes:[],added:Date.now()}); toast('Saved'); } if(e) e.stopPropagation(); break; }
    case 'vsmine': vsMine(v); return;
    case 'sview': G.savedView=v; break;
    case 'wnopen': V.open=+v; break;
    case 'wnclose': V.open=null; break;
    case 'wnsave': { const price=parseFloat($('#wn_price').value); if(!(price>0)) return toast('Enter the price'); G.watch[+v].notes.push({price, where:$('#wn_where').value.trim(), date:Date.now()}); V.open=null; toast('Price noted'); break; }
    case 'wdel': G.watch.splice(+v,1); break;
    case 'openpc': { const s=S.saved[+v]; S.build=structuredClone(s.build); S.listings=structuredClone(s.listings||{}); S.step='result'; S.tab='parts'; save(); nav('pc'); return; }
    default: return;
  }
  gsave(); route(); motionFeedback(a,k,v);
  if(['open','pfind','lfind','upstep','pickmy','gocmp','pview','lview','pback','lback','close','closecalc','cfind','cback','cview','credit','shoppick','shopclear','crback','cmpsaved','webback','weblookup','rspick','rsclear','rsupgrade','qpick','qans','qback','qreset','qretake'].includes(a)) window.scrollTo({top:0});
}
app.addEventListener('click', e=>{ if(G.tab==='pc') return;
  const f = e.target.closest('[data-focus]'); if(f){ const t=$('#'+f.dataset.focus); if(t){ t.focus(); t.scrollIntoView({block:'center',behavior:'smooth'}); } return; }
  const el = e.target.closest('[data-g]'); if(el) onG(el,e); });
$('#cmpbar').addEventListener('click', e=>{ const el=e.target.closest('[data-g]'); if(el) onG(el,e); });
$('#nav').addEventListener('click', e=>{ const b=e.target.closest('[data-nav]'); if(b) nav(b.dataset.nav); });
$('#home').onclick = ()=> nav('home');
$('#settingsBtn').onclick = openPrefs;
$('#savedBtn').onclick = ()=> nav('saved');
$('#searchBtn').onclick = ()=> openSearch();
$('#home').onkeydown = e=>{ if(e.key==='Enter') nav('home'); };
document.addEventListener('keydown', e=>{ if(document.querySelector('.app-sheet'))return; if(e.key==='/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); openSearch(); } });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', ()=>{ if(G.theme==='auto') applyTheme(); });
app.addEventListener('input', e=>{
  if(G.tab==='pc') return;
  const id = e.target.id, val = e.target.value;
  const bud = id.match(/^bud(r?)_(\w+)$/);
  if(bud){ const k = bud[2]; budSet(k, Math.max(0, +val||0)); gsave(); const bv = budGet(k);
    const other = bud[1] ? $('#bud_'+k) : $('#budr_'+k); if(other) other.value = bv;
    const box = e.target.closest('.card'); box.querySelectorAll('.pill').forEach(p=>p.classList.toggle('on', +p.dataset.v===bv));
    box.querySelector('.hint').textContent = `≈ ${usd(bv/G.rate)} at MVR ${G.rate}/$`; return; }
  if(id==='cr_price' || id==='cr_income'){ G.credit[id==='cr_price'?'price':'income'] = val; gsave(); creditUpdate(); return; }
  if(id==='myq'){ G.phone.myq=val; gsave(); renderMyList(); return; }
  if(id==='rsq'){ G.resale.q=val; gsave(); const r=$('#rsres'); if(r){ r.innerHTML=resaleResults(val); iconize(r); } return; }
  if(e.target.dataset.tco){ tcoInput(e.target); return; }
  if(e.target.dataset.planm){ const [k,v]=e.target.dataset.planm.split(':'); const pl=planFor(k,v); if(pl){ pl.monthly=Math.max(0,+val||0); gsave(); } return; }
  if(id==='shq'){ G.shops.q=val; gsave(); const r=$('#shres'); if(r){ r.innerHTML=shopsResults(val); iconize(r); } return; }
  if(id==='cr_down'){ G.credit.down = val; gsave(); creditUpdate(); return; }
  const cq = id.match(/^cq_(\w+)$/); if(cq){ renderCq(cq[1], val); return; }
  const bq = id.match(/^bq_(\w+)$/);
  if(bq){ stOf(bq[1]).q = val; gsave(); const pos=e.target.selectionStart; route(); const s=$('#'+id); s.focus(); s.setSelectionRange(pos,pos); return; }
  if(id.startsWith('c_')) calcUpdate();
});
app.addEventListener('change', e=>{
  if(G.tab==='pc') return;
  const so = e.target.id.match(/^sort_(\w+)$/); if(so){ stOf(so[1]).sort = e.target.value; gsave(); route(); }
  if(e.target.id==='c_gst') calcUpdate();
  if(e.target.id==='c_cur'){ const c=G.calc; c.cur=e.target.value; c.rate = c.cur==='USD' ? G.rate : (CURR_DEF[c.cur]||1); gsave(); route(); calcUpdate(); }
});

// Keep keyboard navigation available for legacy delegated click surfaces.
function enhanceAccess(root){
  root.querySelectorAll('[data-g],[data-act],.sov .it').forEach(el=>{
    if(!el.matches('button,a,input,select,textarea,summary') && !el.querySelector('button,a,input,select,textarea,summary')){
      el.setAttribute('role','button'); el.tabIndex=0;
    }else if(!el.matches('button,a,input,select,textarea,summary')&&el.matches('[data-g="open"]')){
      el.setAttribute('role','link');el.tabIndex=0;
    }
  });
  root.querySelectorAll('input:not([aria-label]):not([aria-labelledby]),select:not([aria-label]):not([aria-labelledby])').forEach(el=>{
    if(el.labels?.length)return;
    const prev=el.previousElementSibling;
    el.setAttribute('aria-label',el.placeholder|| (prev?.matches('label')?prev.textContent:el.id.replace(/[_-]/g,' '))||'Input');
  });
}
function dialogAccess(d,label){
  const previous=document.activeElement;
  d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',label);
  const focusable=()=>[...d.querySelectorAll('button:not([disabled]),a[href],input,select,textarea,[tabindex="0"]')].filter(el=>el.getClientRects().length);
  enhanceAccess(d);
  d.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();d.remove();}
    if(e.key==='Tab'){const els=focusable();if(!els.length){e.preventDefault();return;}if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus();}}
  });
  const obs=new MutationObserver(()=>{if(!d.isConnected){obs.disconnect();if(previous?.isConnected)previous.focus();}else enhanceAccess(d);});
  obs.observe(document.body,{childList:true,subtree:true});
  queueMicrotask(()=>focusable()[0]?.focus());
}
document.addEventListener('keydown',e=>{
  const el=e.target;
  if((e.key==='Enter'||e.key===' ')&&el.matches('[role="button"][tabindex="0"],[role="link"][tabindex="0"]')&&!el.matches('button,a')){e.preventDefault();el.click();}
});
/* ---------- boot ---------- */
if(window.__pcShared) G.tab='pc';
if(!['home','browse','phones','laptops','pc','saved','more','credit','quiz','shops','plans','resale','directory','web',...CAT_ORDER].includes(G.tab)) G.tab='home';
gsave(); route(); if(G.calc) calcUpdate();
setTimeout(()=>discoverNew(), 1500);
const catalogKeys=new Set(allProducts().map(x=>x.kind+':'+x.p.id));
async function loadFeeds(){
  const read=async name=>{const r=await fetch('data/'+name+'.json?d='+new Date().toISOString().slice(0,10),{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);return r.json();};
  const [ebay,ibay,history,reports]=await Promise.allSettled(['ebay','ibay','history','reports'].map(read));
  if(ebay.status==='fulfilled') EBAY=DataQuality.feed(ebay.value,'ebay',catalogKeys);
  if(ibay.status==='fulfilled') IBAY=DataQuality.feed(ibay.value,'ibay',catalogKeys);
  if(history.status==='fulfilled'&&Array.isArray(history.value?.s)) HIST=history.value;
  if(reports.status==='fulfilled'&&reports.value?.items) REPORTS=reports.value;
  if(G.tab!=='pc'){
    if(document.activeElement?.matches('input,textarea,select')) document.activeElement.addEventListener('blur',()=>{if(G.tab!=='pc')route();},{once:true});
    else route();
  }
}
loadFeeds();
