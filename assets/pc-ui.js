const app = $('#app');

function rebuild(){
  const r = solve();
  if(!r.build){ toast('No compatible build found. Check your locked parts.'); return false; }
  S.build = r.build; LAST = {status:r.status, note:r.note};
  S.listings = Object.fromEntries(Object.entries(S.listings).filter(([k,v])=>v && S.build && v.part===S.build[k]));
  save(); return true;
}
let LAST = {status:'ok', note:''};
function go(step){ S.step = step; UI.open=null; UI.pbForm=false; save(); render(); window.scrollTo({top:0,behavior:'smooth'}); }

function render(){
  if(S.step==='result' && !validBuild(S.build)) S.step='start';
  app.innerHTML = S.step==='start' ? viewStart() : S.step==='ask' ? viewAsk() : viewResult(); if(typeof enhanceAccess==='function')enhanceAccess(app); if(typeof iconize==="function") iconize(app);
  if(S.step==='ask' && S.mode==='games') renderGameTiles();
}

/* ---------- start ---------- */
function viewStart(){
  return `
  <section class="builder-banner"><div><h1>Build your next PC.</h1><p>Choose a starting point for a compatible parts list and estimated budget.</p></div><div class="builder-emblem">${ic('monitor')}</div></section>
  <h2>How do you want to build?</h2>
  <div class="choices">
    <button class="choice" data-act="mode" data-v="budget"><div class="em">${ic('wallet')}</div><div><b>I have a budget</b><span>Get the best PC for your money</span></div><div class="arr">›</div></button>
    <button class="choice" data-act="mode" data-v="games"><div class="em">${ic('console')}</div><div><b>I want to play certain games</b><span>Or run software like Blender or Premiere</span></div><div class="arr">›</div></button>
    <button class="choice" data-act="mode" data-v="specs"><div class="em">${ic('wrench')}</div><div><b>I know which parts I want</b><span>Pick a processor or graphics card, we fill in the rest</span></div><div class="arr">›</div></button>
  </div>
  ${S.build ? `<div style="margin-top:16px;text-align:center"><button class="btn link" data-act="step" data-v="result">Back to my last build →</button></div>`:''}
  ${S.saved.length ? `<div class="saved"><h2>Your saved builds</h2>${S.saved.map((s,i)=>{ const q=partsOf(s.build);
    return `<div class="card sv"><b>${esc(s.name)}<div class="small mute">${q.cpu?esc(shortCpu(q.cpu)):''} · ${q.gpu?esc(shortGpu(q.gpu)):''} · ${fmt(realTotal(s.build,s.listings||{}).sum)}</div></b>
      <button class="btn sm" data-act="loadsaved" data-v="${i}">Open</button><button class="btn sm link" data-act="delsaved" data-v="${i}">Delete</button></div>`;}).join('')}</div>`:''}`;
}

/* ---------- ask ---------- */
function viewAsk(){
  const back = `<button class="back" data-act="step" data-v="start">‹ Back</button>`;
  if(S.mode==='budget') return `${back}
    <h1>How much do you want to spend?</h1>
    <p class="lead">For the whole PC. You'll still need a monitor, keyboard and mouse.</p>
    <div class="card pad">
      <div class="bigmoney"><span>${site().sym}</span><input type="number" inputmode="numeric" id="budget" value="${S.budget}" min="200" step="50"></div>
      <input type="range" id="budgetRange" min="250" max="4000" step="50" value="${Math.min(4000,S.budget)}">
      <div class="pills">${PRESETS.map(v=>{ const loc=Math.round(v*site().rate/50)*50; return `<button class="pill ${S.budget==loc?'on':''}" data-act="preset" data-v="${loc}">${site().sym}${loc.toLocaleString()}</button>`;}).join('')}</div>
      <div class="hint" id="budgetHint">${budgetHint()}</div>
    </div>
    <h2>What's it for?</h2>
    <div class="tiles three">${USES.map(u=>`<button class="tile ${S.useFor===u.id?'on':''}" data-act="use" data-v="${u.id}"><span class="em">${u.em}</span><b>${u.n}</b><span>${u.d}</span></button>`).join('')}</div>
    <div class="go"><button class="btn pri big" data-act="go">Show my PC →</button></div>`;

  if(S.mode==='games') return `${back}
    <h1>What do you want to play?</h1>
    <p class="lead">Pick the games you play and we will estimate the parts needed.</p>
    <input class="search" id="gameFilter" placeholder="🔍  Search games">
    <div class="tiles" id="gameTiles"></div>
    <details class="more" ${S.apps.length?'open':''}><summary>Also use it for apps (editing, 3D, AI…)</summary>
      <div class="tiles" style="margin-top:12px">${APPS.map(a=>`<button class="tile ${S.apps.includes(a.id)?'on':''}" data-act="app" data-v="${a.id}"><span class="em">${EMOJI[a.id]||'🧩'}</span><b>${esc(a.n)}</b></button>`).join('')}</div>
    </details>
    <h2>How should games look?</h2>
    <div class="tiles">${LOOKS.map(l=>`<button class="tile ${S.res===l.res&&S.fps===l.fps?'on':''}" data-act="look" data-v="${l.id}"><span class="em">${l.em}</span><b>${l.n}</b><span>${l.d}</span></button>`).join('')}</div>
    <details class="more" ${S.gBudget>0||S.headroom?'open':''}><summary>Set a max budget or future-proof it</summary>
      <label class="f">Max budget <span class="mute small">(leave empty to get the cheapest PC that runs it)</span></label>
      <input class="field" type="number" inputmode="numeric" id="gBudget" placeholder="No limit" value="${S.gBudget||''}">
      <label class="switch" style="border:0"><span>Extra power for future games <span class="mute small">(+25%)</span></span><input type="checkbox" id="headroom" ${S.headroom?'checked':''}></label>
    </details>
    <div class="go"><button class="btn pri big" data-act="go" ${!S.games.length&&!S.apps.length?'disabled style="opacity:.5"':''}>${!S.games.length&&!S.apps.length?'Pick at least one game':'Show my PC →'}</button></div>`;

  // specs
  return `${back}
    <h1>Which parts do you want?</h1>
    <p class="lead">Pick a processor, a graphics card, or both. We'll match everything else so it all fits.</p>
    <div class="card pad">
      <label class="f" style="margin-top:0">🧠 Processor (CPU)</label>
      <select id="lockCpu"><option value="auto">Choose for me</option>${CPUS.map(c=>`<option value="${c.id}" ${S.locks.cpu===c.id?'selected':''}>${esc(c.n)} — about ${fmt(est(c))}</option>`).join('')}</select>
      <label class="f">🎮 Graphics card (GPU)</label>
      <select id="lockGpu"><option value="auto">Choose for me</option>${GPUS.filter(g=>g.id!=='none').map(g=>`<option value="${g.id}" ${S.locks.gpu===g.id?'selected':''}>${esc(g.n)} — about ${fmt(est(g))}</option>`).join('')}</select>
      <details class="more" ${S.locks.ram!=='auto'||S.locks.ssd!=='auto'?'open':''}><summary>Memory and storage</summary>
        <label class="f">🧮 Memory (RAM)</label>
        <select id="lockRam"><option value="auto">Choose for me</option>${RAMS.map(r=>`<option value="${r.id}" ${S.locks.ram===r.id?'selected':''}>${esc(r.n)}</option>`).join('')}</select>
        <label class="f">💽 Storage</label>
        <select id="lockSsd"><option value="auto">Choose for me</option>${SSDS.map(r=>`<option value="${r.id}" ${S.locks.ssd===r.id?'selected':''}>${esc(r.n)}</option>`).join('')}</select>
      </details>
    </div>
    <div class="go"><button class="btn pri big" data-act="go">Show my PC →</button></div>`;
}
function budgetHint(){
  const u = toUsd(S.budget);
  return u < 450 ? '👍 Good for Fortnite, Roblox, Valorant and other light games at 1080p'
    : u < 800 ? '👍 Plays most games smoothly at 1080p'
    : u < 1400 ? '🔥 High settings at 1080p, good at 1440p'
    : u < 2500 ? '🔥 Great at 1440p, can do 4K'
    : '🚀 High-end 4K gaming and heavy creative work';
}
function renderGameTiles(){
  const el = $('#gameTiles'); if(!el) return;
  const f = ($('#gameFilter')?.value||'').toLowerCase();
  el.innerHTML = GAMES.filter(g=>!f || g.n.toLowerCase().includes(f)).map(g=>
    `<button class="tile ${S.games.includes(g.id)?'on':''}" data-act="game" data-v="${g.id}"><span class="em">${EMOJI[g.id]||'🎮'}</span><b>${esc(g.n)}</b></button>`).join('')
    || '<div class="mute">No games match.</div>';
}

/* ---------- result ---------- */
function tierText(eff){
  return eff>=95?'top-tier 4K gaming PC': eff>=75?'high-end 1440p / 4K gaming PC': eff>=55?'great 1440p gaming PC': eff>=40?'solid 1080p gaming PC': eff>=25?'entry-level 1080p gaming PC':'everyday PC for work, school and light games';
}
function viewResult(){
  const b = S.build, p = partsOf(b), issues = checkCompat(b), r = requirements();
  const rt = realTotal(b,S.listings), cnt = countable(b), eff = effScore(p.cpu,p.gpu);
  const bad = issues.filter(i=>i.t==='bad').length;
  const budgetUsd = S.mode==='budget' ? toUsd(S.budget) : S.mode==='games' && S.gBudget>0 ? toUsd(S.gBudget) : 0;
  const games = r.games.length ? r.games : ['fortnite','cod','cp2077','msfs'].map(id=>byId(GAMES,id));
  const target = S.mode==='games' ? +S.fps : 60, res = S.mode==='games' ? S.res : '1080';
  const fails = meets(p.cpu,p.gpu,p.ram,p.ssd,r);
  const badges = [];
  badges.push(bad ? `<span class="badge bad">⛔ ${bad} part${bad>1?'s':''} don't fit</span>` : `<span class="badge good">✓ Basic checks passed · verify exact models</span>`);
  if(budgetUsd) badges.push(rt.sum<=budgetUsd ? `<span class="badge good">✓ ${fmt(budgetUsd-rt.sum)} under budget</span>` : `<span class="badge warn">${fmt(rt.sum-budgetUsd)} over budget</span>`);
  if(S.mode==='games' && (r.games.length||r.apps.length)) badges.push(fails.length ? `<span class="badge warn">Falls short on ${esc(fails.slice(0,2).join(', '))}</span>` : `<span class="badge good">✓ Estimated performance meets targets</span>`);
  if(rt.n) badges.push(`<span class="badge">${rt.n} of ${cnt} real listings added</span>`);

  const plays = games.map(g=>{ const f=fpsFor(g,p.cpu,p.gpu,res), t=g.cap?Math.min(target,g.cap):target, c=f>=t?'good':f>=t*0.75?'warn':'bad';
    return `<div class="play ${c}"><b>${EMOJI[g.id]||''} ${esc(g.n)}</b><div class="f">~${f} <small>fps</small></div></div>`; }).join('')
   + r.apps.map(a=>{ const G=gpuScore(p.gpu,p.cpu); const ok = G>=a.gpu && p.cpu.g>=a.cpu && p.cpu.m>=a.multi && p.ram.gb>=a.ram && (!a.vram||(p.gpu.vram||0)>=a.vram);
    return `<div class="play ${ok?'good':'warn'}"><b>${EMOJI[a.id]||''} ${esc(a.n)}</b><div class="f" style="font-size:17px">${ok?'Smooth':'Struggles'}</div></div>`; }).join('');

  const nCmp = 1 + S.saved.length + S.prebuilts.length;
  return `
  <button class="back" data-act="step" data-v="ask">‹ Change my answers</button>
  <div class="card hero">
    <div class="k">Estimated PC parts subtotal</div>
    <div class="price">${fmt(rt.sum)}</div>
    <div class="small mute">${rt.n===cnt?'using your listings':rt.n?'part estimate, part your listings':'estimated, '+(S.cond==='new'?'new':'used')+' parts'}</div>
    <p class="verdict">A <b>${tierText(eff)}</b> with ${esc(shortCpu(p.cpu))} and ${p.gpu.id==='none'?'built-in graphics':esc(shortGpu(p.gpu))}.</p>
    <div class="badges">${badges.join('')}</div>
    ${LAST.note?`<div class="note info" style="text-align:left">${esc(LAST.note)}</div>`:''}
    <div class="plays">${plays}</div>
    <div class="small mute" style="text-align:left">${S.mode==='games'?`At ${res==='2160'?'4K':res+'p'}, high settings`:'At 1080p, high settings'}. Rough estimates.</div>
    <div class="heroacts">
      <button class="btn sm" data-act="save">💾 Save</button>
      <button class="btn sm" data-act="share">🔗 Share</button>
      <button class="btn sm" data-act="copy">📋 Copy list</button>
    </div>
  </div>
  <div class="tabs">
    <button class="${S.tab==='parts'?'on':''}" data-act="tab" data-v="parts">Parts list</button>
    <button class="${S.tab==='prebuilt'?'on':''}" data-act="tab" data-v="prebuilt">Ready-made PCs</button>
    <button class="${S.tab==='compare'?'on':''}" data-act="tab" data-v="compare">Compare${nCmp>1?` (${nCmp})`:''}</button>
  </div>
  ${S.tab==='parts' ? tabParts(p,issues,rt,cnt) : S.tab==='prebuilt' ? tabPrebuilt(p,rt) : tabCompare(p,rt,games,res)}`;
}

function tabParts(p,issues,rt,cnt){
  return `<p class="small mute" style="margin:0 0 12px">Tap <b>Find on eBay</b> or <b>iBay</b> (Malé sellers) to see real listings for each part. Found a good one? Tap <b>I found one</b> and paste the link to use its real price.</p>`
  + SLOTS.map(s=>{
    const it = p[s.k], L = S.listings[s.k], has = L && L.part===it.id;
    const skip = it.id==='none' || it.id==='stock';
    const url = partSearch(s.k,it), open = UI.open && UI.open.slot===s.k ? UI.open.kind : null;
    const its = issues.filter(i=>i.s===s.k);
    return `<div class="card part">
      <div class="row1"><div class="em">${s.i}</div>
        <div class="what"><span>${s.n}</span><b>${esc(it.n)}</b></div>
        <div class="pr ${has?'real':''}">${skip?'<small>included</small>':has?fmt(L.usd)+'<small>your listing</small>':'~'+fmt(est(it))+'<small>typical</small>'}</div></div>
      ${has?`<div class="found">✓ <a href="${esc(L.url)}" target="_blank" rel="noopener">${esc(L.title||'Your eBay listing')}</a><button class="btn sm link" data-act="unlist" data-v="${s.k}">Remove</button></div>`:''}
      <div class="acts">
        ${url?`<a class="btn ebay sm" href="${url}" target="_blank" rel="noopener">Find on eBay ↗</a>`:''}
        ${url?`<a class="btn sm" href="${ibay(Q[s.k](it).replace(/ (CPU|graphics card)$/,''),'pc')}" target="_blank" rel="noopener">iBay ↗</a>`:''}
        ${url&&!has?`<button class="btn sm" data-act="found" data-v="${s.k}">I found one</button>`:''}
        <button class="btn sm link" data-act="change" data-v="${s.k}">${open==='change'?'Done':'Change'}</button>
      </div>
      ${open==='change'?`<select data-swap="${s.k}">${s.list.map(x=>`<option value="${x.id}" ${x.id===it.id?'selected':''}>${esc(x.n)}${x.p?' — ~'+fmt(est(x)):''}</option>`).join('')}</select>`:''}
      ${open==='found'?`<div class="form"><input class="full" type="url" id="lfUrl" placeholder="Paste the eBay listing link"><input type="number" inputmode="decimal" id="lfPrice" placeholder="Price + shipping (${site().sym})" step="0.01"><button class="btn pri sm" data-act="savefound" data-v="${s.k}">Save</button><div class="formacts"><button class="btn sm link" data-act="cancel">Cancel</button></div></div>`:''}
      ${its.map(i=>`<div class="note ${i.t}">${i.t==='bad'?'⛔':'⚠️'} ${esc(i.m)}</div>`).join('')}
    </div>`;
  }).join('')
  + `<div class="card totalbar"><span class="mute">Total ${rt.n?`<span class="small">(${rt.n}/${cnt} real prices)</span>`:''}</span><b>${fmt(rt.sum)}</b></div>`;
}

function tabPrebuilt(p,rt){
  const eT = estTotal(S.build), g = shortGpu(p.gpu), c = shortCpu(p.cpu);
  const items = p.gpu.id==='none'
    ? [{t:`Desktops with ${c}`, q:`desktop pc ${c}`, lo:0, hi:eT*1.3}, {t:`Desktops around ${fmt(eT)}`, q:'desktop pc', lo:eT*0.7, hi:eT*1.2}]
    : [{t:`Same graphics card (${g})`, q:`gaming pc ${g}`, lo:eT*0.5, hi:eT*1.3},
       {t:`${g} + ${c}`, q:`gaming pc ${g} ${c.split(' ').slice(-1)[0]}`, lo:eT*0.55, hi:eT*1.25},
       {t:`Any gaming PC around ${fmt(eT)}`, q:'gaming pc desktop', lo:eT*0.75, hi:eT*1.15}];
  return `<p class="small mute" style="margin:0">Don't want to build it yourself? These searches find complete PCs with about the same power.</p>
    <div class="searches">${items.map(i=>`<a class="btn ebay" href="${ebayUrl(i.q,i.lo,i.hi,'pc')}" target="_blank" rel="noopener"><span>🔍 ${esc(i.t)}</span><span>${fmt(i.lo)}–${fmt(i.hi)}</span></a>`).join('')}</div>
    ${UI.pbForm ? pbFormHtml() : `<button class="btn" style="width:100%" data-act="pbopen">＋ I found one: add it to compare</button>`}
    ${S.prebuilts.map((pb,i)=>{ const cpu=byId(CPUS,pb.cpu), gpu=byId(GPUS,pb.gpu), e=cpu&&gpu?effScore(cpu,gpu):null, me=effScore(p.cpu,p.gpu), d=pb.usd-rt.sum;
      return `<div class="card pb"><div class="t"><b>${esc(pb.title||'Ready-made PC')}</b><span style="font-weight:800">${fmt(pb.usd)}</span></div>
        <div class="m">${cpu?esc(shortCpu(cpu)):'CPU ?'} · ${gpu?esc(shortGpu(gpu)):'GPU ?'} · ${pb.ram}GB RAM</div>
        <div class="m">${d>=0?`${fmt(d)} more than building it`:`<b style="color:var(--good)">${fmt(-d)} cheaper</b> than building it`}${e!=null?` · ${e>me?'<b style="color:var(--good)">faster</b>':e===me?'same speed':'slower'}`:''}</div>
        <div class="acts" style="display:flex;gap:8px;margin-top:10px"><a class="btn sm" href="${esc(pb.url)}" target="_blank" rel="noopener">Open listing ↗</a><button class="btn sm link" data-act="pbdel" data-v="${i}">Remove</button></div></div>`;}).join('')}`;
}
function pbFormHtml(){
  return `<div class="card pad"><b>Add a ready-made PC</b>
    <div class="form">
      <input class="full" type="url" id="pbUrl" placeholder="Paste the eBay listing link">
      <input class="full" type="text" id="pbTitle" placeholder="Name, e.g. Ryzen 5 RTX 3060 gaming PC">
      <input type="number" inputmode="decimal" id="pbPrice" placeholder="Price + shipping (${site().sym})">
      <select id="pbRam">${[8,16,32,64].map(x=>`<option value="${x}" ${x===16?'selected':''}>${x}GB RAM</option>`).join('')}</select>
      <select class="full" id="pbCpu"><option value="">Processor: not sure</option>${CPUS.map(c=>`<option value="${c.id}">${esc(c.n)}</option>`).join('')}</select>
      <select class="full" id="pbGpu"><option value="">Graphics card: not sure</option>${GPUS.map(g=>`<option value="${g.id}">${esc(g.n)}</option>`).join('')}</select>
      <div class="full small mute">We try to fill these in from the link. The closest match is fine.</div>
      <div class="formacts"><button class="btn pri" data-act="pbsave">Add to compare</button><button class="btn link" data-act="pbclose">Cancel</button></div>
    </div></div>`;
}
function guessParts(text){
  const t = ' '+text.toLowerCase().replace(/[^a-z0-9 ]/g,' ')+' ';
  const g = GPUS.filter(x=>x.id!=='none').sort((a,b)=>b.n.length-a.n.length).find(x=>{
    const core = x.n.replace(/^(NVIDIA|AMD) /,'').replace(/ \d+GB$/,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ');
    return t.includes(' '+core+' ') || t.includes(' '+core.replace(/ /g,'')+' ');
  });
  if(g) $('#pbGpu').value = g.id;
  const c = [...CPUS].sort((a,b)=>b.n.length-a.n.length).find(x=>{ const m=x.n.split(' ').pop().toLowerCase(); return t.includes(' '+m+' ') || t.includes(m.replace(/^(i\d)-/,'$1 ')+' '); });
  if(c) $('#pbCpu').value = c.id;
  const rm = t.match(/ (8|16|32|64) ?gb (ram|ddr|memory)/); if(rm) $('#pbRam').value = rm[1];
}

function tabCompare(p,rt,games,res){
  const opts = [{name:'Building it yourself', cost:rt.sum, cpu:p.cpu, gpu:p.gpu, ram:p.ram.gb}];
  S.saved.forEach(s=>{ const q=partsOf(s.build); if(q.cpu&&q.gpu) opts.push({name:'💾 '+s.name, cost:realTotal(s.build,s.listings||{}).sum, cpu:q.cpu, gpu:q.gpu, ram:q.ram.gb}); });
  S.prebuilts.forEach(pb=>opts.push({name:'🖥️ '+(pb.title||'Ready-made PC'), cost:pb.usd, cpu:byId(CPUS,pb.cpu), gpu:byId(GPUS,pb.gpu), ram:pb.ram, url:pb.url}));
  if(opts.length<2) return `<div class="card empty">Nothing to compare yet.<br><br>Add a ready-made PC you found, or save this build and try another budget.<br><br><button class="btn pri" data-act="tab" data-v="prebuilt">Find ready-made PCs</button></div>`;
  opts.forEach(o=>{ o.eff = o.cpu&&o.gpu ? effScore(o.cpu,o.gpu) : null; o.val = o.eff!=null ? o.eff/o.cost : null; });
  const maxEff = Math.max(...opts.map(o=>o.eff||0)), minCost = Math.min(...opts.map(o=>o.cost)), maxVal = Math.max(...opts.map(o=>o.val||0));
  const g0 = games[0];
  return `<div class="vs">${opts.map(o=>{
    const tags = []; if(o.val===maxVal&&o.val) tags.push('Best value'); if(o.eff===maxEff&&o.eff) tags.push('Fastest'); if(o.cost===minCost) tags.push('Cheapest');
    return `<div class="card vscard ${tags.includes('Best value')?'win':''}">
      <div class="h"><b>${o.url?`<a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.name)}</a>`:esc(o.name)}</b><span class="p">${fmt(o.cost)}</span></div>
      ${tags.length?`<div style="display:flex;gap:6px;margin-bottom:10px">${tags.map(t=>`<span class="crown">${t}</span>`).join('')}</div>`:''}
      <dl class="specs"><dt>Processor</dt><dd>${o.cpu?esc(shortCpu(o.cpu)):'?'}</dd><dt>Graphics</dt><dd>${o.gpu?esc(shortGpu(o.gpu)):'?'}</dd><dt>Memory</dt><dd>${o.ram}GB</dd>
      ${o.cpu&&o.gpu?`<dt>${esc(g0.n)}</dt><dd>~${fpsFor(g0,o.cpu,o.gpu,res)} fps</dd>`:''}</dl>
      <div class="meter"><i style="width:${o.eff?Math.round(o.eff/Math.max(maxEff,1)*100):0}%"></i></div>
      <div class="small mute" style="margin-top:4px">Power: ${o.eff??'?'}${o.eff?` · ${tierText(o.eff).replace(/ PC$/,'')}`:''}</div>
    </div>`;}).join('')}</div>`;
}

/* ---------- settings sheet ---------- */
function openSettings(){
  const d = document.createElement('div'); d.className='sheet';
  d.innerHTML = `<div class="in"><h3>eBay settings</h3><p class="small mute" style="margin:0 0 14px">These change the eBay searches and prices.</p>
    <label class="f" style="margin-top:0">Which eBay?</label>
    <select id="site">${Object.entries(SITES).map(([k,v])=>`<option value="${k}" ${S.site===k?'selected':''}>${v.n}</option>`).join('')}</select>
    <label class="f">Condition</label>
    <select id="cond"><option value="used">Used (cheapest)</option><option value="new">New only</option><option value="any">New or used</option></select>
    <div style="height:10px"></div>
    <label class="switch"><span>Buy It Now only<div class="small mute">Hide auctions</div></span><input type="checkbox" id="bin" ${S.bin?'checked':''}></label>
    <label class="switch"><span>Sellers worldwide<div class="small mute">Include items from other countries</div></span><input type="checkbox" id="world" ${S.world?'checked':''}></label>
    <button class="btn pri big" style="margin-top:14px" id="closeSheet">Done</button></div>`;
  document.body.appendChild(d);
  d.querySelector('#cond').value = S.cond;
  const close = ()=>{ d.remove(); render(); };
  d.onclick = e=>{ if(e.target===d) close(); };
  d.querySelector('#closeSheet').onclick = close;
  d.querySelector('#site').onchange = e=>{ const old=site().rate; S.site=e.target.value; const k=site().rate/old; S.budget=Math.round(S.budget*k/50)*50; S.gBudget=Math.round(S.gBudget*k/50)*50; save(); };
  d.querySelector('#cond').onchange = e=>{ S.cond=e.target.value; save(); };
  d.querySelector('#bin').onchange = e=>{ S.bin=e.target.checked; save(); };
  d.querySelector('#world').onchange = e=>{ S.world=e.target.checked; save(); };
}

/* ---------- helpers ---------- */
function realTotal(b, listings){
  const p = partsOf(b); let sum=0, n=0;
  for(const s of SLOTS){ const it=p[s.k]; if(!it || it.id==='none' || it.id==='stock') continue;
    const L = listings[s.k]; if(L && L.part===it.id){ sum += L.usd; n++; } else sum += est(it); }
  return {sum, n};
}
function countable(b){ const p=partsOf(b); return SLOTS.filter(s=>p[s.k] && p[s.k].id!=='none' && p[s.k].id!=='stock').length; }
function partsText(){
  const p = partsOf(S.build); const lines = ['My RigScout PC build',''];
  SLOTS.forEach(s=>{ const it=p[s.k]; if(!it||it.id==='none'||it.id==='stock') return; const L=S.listings[s.k];
    lines.push(`${s.n}: ${it.n} — ${L&&L.part===it.id ? fmt(L.usd)+'  '+L.url : '~'+fmt(est(it))+'  '+partSearch(s.k,it)}`); });
  lines.push('', 'Total: '+fmt(realTotal(S.build,S.listings).sum));
  return lines.join('\n');
}
async function copy(text,msg){ try{ await navigator.clipboard.writeText(text); toast(msg); }catch(e){ prompt('Copy this:', text); } }
function swapPart(k, val){
  if(!SLOTS.some(s=>s.k===k&&byId(s.list,val)))return;
  S.build[k] = val;
  if(k==='cpu'){
    const cpu=byId(CPUS,val), mobo=byId(MOBOS,S.build.mobo), ram=byId(RAMS,S.build.ram);
    if(mobo.s!==cpu.s || !cpu.mem.includes(mobo.mem)){ const mem = cpu.mem.includes(ram.mem)?ram.mem:cpu.mem[0]; S.build.mobo=pickMobo(cpu,mem).id; if(ram.mem!==mem) S.build.ram=pickRam(mem,ram.gb).id; }
    const cl=byId(COOLERS,S.build.cooler); if((cl.id==='stock'&&!cpu.cool) || cl.max<cpu.tdp) S.build.cooler=pickCooler(cpu).id;
  }
  if(k==='mobo'){ const m=byId(MOBOS,val), ram=byId(RAMS,S.build.ram); if(ram.mem!==m.mem) S.build.ram=pickRam(m.mem,ram.gb).id; }
  if(k==='cpu'||k==='gpu'){ const c=byId(CPUS,S.build.cpu), g=byId(GPUS,S.build.gpu); if(byId(PSUS,S.build.psu).w<wattsNeeded(c,g)) S.build.psu=pickPsu(c,g).id; }
  S.listings=cleanListings(S.build,S.listings); delete S.listings[k]; LAST={status:'ok',note:''}; save();
}

/* ---------- events ---------- */
app.addEventListener('click', e=>{
  if(G.tab!=='pc') return;
  const el = e.target.closest('[data-act]'); if(!el || el.disabled) return;
  const a = el.dataset.act, v = el.dataset.v;
  switch(a){
    case 'mode': S.mode=v; go('ask'); break;
    case 'step': go(v); break;
    case 'preset': S.budget=+v; save(); render(); break;
    case 'use': S.useFor=v; save(); render(); break;
    case 'game': S.games = S.games.includes(v)?S.games.filter(x=>x!==v):[...S.games,v]; save(); el.classList.toggle('on'); refreshGo(); break;
    case 'app': S.apps = S.apps.includes(v)?S.apps.filter(x=>x!==v):[...S.apps,v]; save(); el.classList.toggle('on'); refreshGo(); break;
    case 'look': { const l=LOOKS.find(x=>x.id===v); S.res=l.res; S.fps=l.fps; save(); document.querySelectorAll('[data-act=look]').forEach(t=>t.classList.toggle('on',t===el)); break; }
    case 'go': if(rebuild()){ S.tab='parts'; go('result'); } break;
    case 'tab': S.tab=v; UI.open=null; save(); render(); break;
    case 'found': case 'change': UI.open = UI.open && UI.open.slot===v && UI.open.kind===a ? null : {slot:v, kind:a}; render(); if(a==='found') setTimeout(()=>$('#lfUrl')?.focus(),0); break;
    case 'cancel': UI.open=null; render(); break;
    case 'unlist': delete S.listings[v]; save(); render(); break;
    case 'savefound': {
      const url=$('#lfUrl').value.trim(), price=parseFloat($('#lfPrice').value);
      if(!DataQuality.url(url,'ebay')) return toast('Paste a valid HTTPS eBay listing link');
      if(!(price>0)) return toast('Enter the price including shipping');
      const slug = decodeURIComponent((url.match(/\/itm\/([^\/]+)\/\d+/)||[])[1]||'').replace(/-/g,' ');
      S.listings[v] = {url, usd:toUsd(price), part:S.build[v], title:slug};
      UI.open=null; save(); render(); toast('Real price added ✓'); break; }
    case 'pbopen': UI.pbForm=true; render(); setTimeout(()=>{
        $('#pbUrl').focus();
        $('#pbUrl').addEventListener('input', ev=>{ const slug=decodeURIComponent((ev.target.value.match(/\/itm\/([^\/]+)\/\d+/)||[])[1]||'').replace(/-/g,' ');
          if(slug){ if(!$('#pbTitle').value) $('#pbTitle').value=slug; guessParts(slug); } });
        $('#pbTitle').addEventListener('input', ev=>guessParts(ev.target.value)); },0); break;
    case 'pbclose': UI.pbForm=false; render(); break;
    case 'pbsave': {
      const url=$('#pbUrl').value.trim(), price=parseFloat($('#pbPrice').value);
      if(!DataQuality.url(url,'ebay')) return toast('Paste a valid HTTPS eBay listing link');
      if(!(price>0)) return toast('Enter the price');
      S.prebuilts.push({url, title:$('#pbTitle').value.trim(), usd:toUsd(price), cpu:$('#pbCpu').value, gpu:$('#pbGpu').value, ram:+$('#pbRam').value});
      UI.pbForm=false; save(); render(); toast('Added. See the Compare tab'); break; }
    case 'pbdel': S.prebuilts.splice(+v,1); save(); render(); break;
    case 'save': { const p=partsOf(S.build); const name=prompt('Name this build', `${shortCpu(p.cpu)} + ${shortGpu(p.gpu)}`); if(!name) return;
      S.saved.unshift({name:name.slice(0,40), build:structuredClone(S.build), listings:structuredClone(S.listings), at:Date.now()}); save(); render(); toast('Saved ✓'); break; }
    case 'share': copy(location.href.split('#')[0]+'#b='+btoa(unescape(encodeURIComponent(JSON.stringify({b:S.build,l:S.listings,s:S.site,c:S.cond})))), 'Share link copied'); break;
    case 'copy': copy(partsText(), 'Parts list copied'); break;
    case 'loadsaved': { const s=S.saved[+v]; S.build=structuredClone(s.build); S.listings=structuredClone(s.listings||{}); LAST={status:'ok',note:''}; S.tab='parts'; go('result'); break; }
    case 'delsaved': if(confirm('Delete this saved build?')){ S.saved.splice(+v,1); save(); render(); } break;
  }
});
function refreshGo(){
  const b = document.querySelector('[data-act=go]'); if(!b) return;
  const none = !S.games.length && !S.apps.length;
  b.disabled = none; b.style.opacity = none?.5:1; b.textContent = none ? 'Pick at least one game' : 'Show my PC →';
}
app.addEventListener('input', e=>{
  if(G.tab!=='pc') return;
  const id = e.target.id;
  if(id==='budgetRange'){ S.budget=+e.target.value; $('#budget').value=S.budget; $('#budgetHint').textContent=budgetHint();
    document.querySelectorAll('[data-act=preset]').forEach(p=>p.classList.toggle('on', +p.dataset.v===S.budget)); save(); }
  if(id==='budget'){ S.budget=Math.max(0,+e.target.value||0); $('#budgetRange').value=Math.min(4000,S.budget); $('#budgetHint').textContent=budgetHint();
    document.querySelectorAll('[data-act=preset]').forEach(p=>p.classList.toggle('on', +p.dataset.v===S.budget)); save(); }
  if(id==='gameFilter') renderGameTiles();
  if(id==='gBudget'){ S.gBudget=Math.max(0,+e.target.value||0); save(); }
});
app.addEventListener('change', e=>{
  if(G.tab!=='pc') return;
  const id = e.target.id;
  if(id==='budget' && S.budget<200){ S.budget=200; render(); }
  if(id==='headroom'){ S.headroom=e.target.checked; save(); }
  if(['lockCpu','lockGpu','lockRam','lockSsd'].includes(id)){ S.locks[id.slice(4).toLowerCase()] = e.target.value; save(); }
  const sw = e.target.closest('[data-swap]'); if(sw){ swapPart(sw.dataset.swap, sw.value); render(); }
});

/* ---------- boot ---------- */
(function(){
  const m = location.hash.match(/#b=(.+)/);
  if(m){ try{ const d=JSON.parse(decodeURIComponent(escape(atob(m[1]))));
      if(validBuild(d.b)){ S.build=d.b; S.listings=cleanListings(d.b,d.l); if(Object.hasOwn(SITES,d.s)) S.site=d.s; if(['new','used','any'].includes(d.c)) S.cond=d.c; S.step='result'; S.tab='parts'; window.__pcShared=true; setTimeout(()=>toast('Shared build opened'),300); }
    }catch(e){}
    history.replaceState(null,'',location.pathname+location.search); }
  if(S.build && !validBuild(S.build)) S.build=null;
  S.listings=cleanListings(S.build,S.listings);
  S.saved=(Array.isArray(S.saved)?S.saved:[]).filter(x=>validBuild(x?.build)).map(x=>({...x,listings:cleanListings(x.build,x.listings)}));
  if(!['start','ask','result'].includes(S.step)) S.step='start';
  save();
})();
