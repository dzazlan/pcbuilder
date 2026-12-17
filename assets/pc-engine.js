/* =====================================================================
   CATALOG: prices = typical used eBay price in USD (estimate).
   g = gaming score, m = multi-core score, tdp = watts (CPU: max boost draw)
   ===================================================================== */
const CPUS = [
  {id:'i3-12100f', n:'Intel Core i3-12100F', s:'LGA1700', mem:['DDR4','DDR5'], g:45, m:30, tdp:89, p:60,  igpu:false, cool:true},
  {id:'i5-12400',  n:'Intel Core i5-12400',  s:'LGA1700', mem:['DDR4','DDR5'], g:57, m:45, tdp:117,p:105, igpu:true,  cool:true},
  {id:'i5-12400f', n:'Intel Core i5-12400F', s:'LGA1700', mem:['DDR4','DDR5'], g:57, m:45, tdp:117,p:85,  igpu:false, cool:true},
  {id:'i5-13400f', n:'Intel Core i5-13400F', s:'LGA1700', mem:['DDR4','DDR5'], g:61, m:55, tdp:148,p:115, igpu:false, cool:true},
  {id:'i5-12600k', n:'Intel Core i5-12600K', s:'LGA1700', mem:['DDR4','DDR5'], g:66, m:60, tdp:150,p:120, igpu:true,  cool:false},
  {id:'i5-13600k', n:'Intel Core i5-13600K', s:'LGA1700', mem:['DDR4','DDR5'], g:77, m:78, tdp:181,p:170, igpu:true,  cool:false},
  {id:'i5-14600k', n:'Intel Core i5-14600K', s:'LGA1700', mem:['DDR4','DDR5'], g:79, m:80, tdp:181,p:195, igpu:true,  cool:false},
  {id:'i7-12700k', n:'Intel Core i7-12700K', s:'LGA1700', mem:['DDR4','DDR5'], g:74, m:75, tdp:190,p:165, igpu:true,  cool:false},
  {id:'i7-13700k', n:'Intel Core i7-13700K', s:'LGA1700', mem:['DDR4','DDR5'], g:85, m:92, tdp:253,p:235, igpu:true,  cool:false},
  {id:'i7-14700k', n:'Intel Core i7-14700K', s:'LGA1700', mem:['DDR4','DDR5'], g:87, m:100,tdp:253,p:285, igpu:true,  cool:false},
  {id:'i9-13900k', n:'Intel Core i9-13900K', s:'LGA1700', mem:['DDR4','DDR5'], g:90, m:112,tdp:253,p:330, igpu:true,  cool:false},
  {id:'r5-3600',   n:'AMD Ryzen 5 3600',     s:'AM4', mem:['DDR4'], g:40, m:35, tdp:88, p:45,  igpu:false, cool:true},
  {id:'r5-5500',   n:'AMD Ryzen 5 5500',     s:'AM4', mem:['DDR4'], g:47, m:40, tdp:88, p:55,  igpu:false, cool:true},
  {id:'r5-5600g',  n:'AMD Ryzen 5 5600G',    s:'AM4', mem:['DDR4'], g:48, m:42, tdp:88, p:85,  igpu:true,  cool:true, apu:true},
  {id:'r5-5600',   n:'AMD Ryzen 5 5600',     s:'AM4', mem:['DDR4'], g:55, m:44, tdp:88, p:75,  igpu:false, cool:true},
  {id:'r7-5700x',  n:'AMD Ryzen 7 5700X',    s:'AM4', mem:['DDR4'], g:59, m:58, tdp:88, p:110, igpu:false, cool:false},
  {id:'r7-5800x3d',n:'AMD Ryzen 7 5800X3D',  s:'AM4', mem:['DDR4'], g:74, m:58, tdp:142,p:230, igpu:false, cool:false},
  {id:'r5-7600',   n:'AMD Ryzen 5 7600',     s:'AM5', mem:['DDR5'], g:70, m:60, tdp:88, p:150, igpu:true,  cool:true},
  {id:'r7-7700x',  n:'AMD Ryzen 7 7700X',    s:'AM5', mem:['DDR5'], g:76, m:76, tdp:142,p:210, igpu:true,  cool:false},
  {id:'r7-7800x3d',n:'AMD Ryzen 7 7800X3D',  s:'AM5', mem:['DDR5'], g:92, m:74, tdp:120,p:330, igpu:true,  cool:false},
  {id:'r7-9800x3d',n:'AMD Ryzen 7 9800X3D',  s:'AM5', mem:['DDR5'], g:100,m:84, tdp:162,p:450, igpu:true,  cool:false},
  {id:'r9-7950x',  n:'AMD Ryzen 9 7950X',    s:'AM5', mem:['DDR5'], g:88, m:125,tdp:230,p:410, igpu:true,  cool:false},
];
const GPUS = [
  {id:'none',      n:'No graphics card (use CPU graphics)', g:0, vram:0, tdp:0, p:0},
  {id:'gtx1650',   n:'NVIDIA GTX 1650 4GB',      g:24, vram:4, tdp:75, p:85,  nv:true},
  {id:'gtx1660s',  n:'NVIDIA GTX 1660 Super 6GB',g:32, vram:6, tdp:125,p:100, nv:true},
  {id:'rx6600',    n:'AMD RX 6600 8GB',          g:42, vram:8, tdp:132,p:145},
  {id:'rtx3060',   n:'NVIDIA RTX 3060 12GB',     g:45, vram:12,tdp:170,p:185, nv:true},
  {id:'rx6650xt',  n:'AMD RX 6650 XT 8GB',       g:48, vram:8, tdp:180,p:175},
  {id:'rtx4060',   n:'NVIDIA RTX 4060 8GB',      g:52, vram:8, tdp:115,p:245, nv:true},
  {id:'rtx3060ti', n:'NVIDIA RTX 3060 Ti 8GB',   g:55, vram:8, tdp:200,p:210, nv:true},
  {id:'rx6700xt',  n:'AMD RX 6700 XT 12GB',      g:57, vram:12,tdp:230,p:230},
  {id:'rtx4060ti', n:'NVIDIA RTX 4060 Ti 8GB',   g:58, vram:8, tdp:160,p:300, nv:true},
  {id:'rtx3070',   n:'NVIDIA RTX 3070 8GB',      g:61, vram:8, tdp:220,p:250, nv:true},
  {id:'rx6800',    n:'AMD RX 6800 16GB',         g:68, vram:16,tdp:250,p:300},
  {id:'rtx3080',   n:'NVIDIA RTX 3080 10GB',     g:73, vram:10,tdp:320,p:350, nv:true},
  {id:'rtx4070',   n:'NVIDIA RTX 4070 12GB',     g:74, vram:12,tdp:200,p:430, nv:true},
  {id:'rx7800xt',  n:'AMD RX 7800 XT 16GB',      g:77, vram:16,tdp:263,p:410},
  {id:'rtx3090',   n:'NVIDIA RTX 3090 24GB',     g:80, vram:24,tdp:350,p:650, nv:true},
  {id:'rtx4070s',  n:'NVIDIA RTX 4070 Super 12GB',g:83,vram:12,tdp:220,p:510, nv:true},
  {id:'rtx5070',   n:'NVIDIA RTX 5070 12GB',     g:86, vram:12,tdp:250,p:530, nv:true},
  {id:'rx7900xt',  n:'AMD RX 7900 XT 20GB',      g:89, vram:20,tdp:315,p:570},
  {id:'rtx4070tis',n:'NVIDIA RTX 4070 Ti Super 16GB',g:91,vram:16,tdp:285,p:680, nv:true},
  {id:'rtx4080s',  n:'NVIDIA RTX 4080 Super 16GB',g:101,vram:16,tdp:320,p:850, nv:true},
  {id:'rx7900xtx', n:'AMD RX 7900 XTX 24GB',     g:103,vram:24,tdp:355,p:780},
  {id:'rtx5080',   n:'NVIDIA RTX 5080 16GB',     g:113,vram:16,tdp:360,p:1000,nv:true},
  {id:'rtx4090',   n:'NVIDIA RTX 4090 24GB',     g:126,vram:24,tdp:450,p:1550,nv:true},
];
const MOBOS = [
  {id:'b450',  n:'B450 motherboard (AM4)',          s:'AM4', mem:'DDR4', t:1, p:55},
  {id:'b550',  n:'B550 motherboard (AM4)',          s:'AM4', mem:'DDR4', t:2, p:85},
  {id:'a620',  n:'A620 motherboard (AM5)',          s:'AM5', mem:'DDR5', t:1, p:85},
  {id:'b650',  n:'B650 motherboard (AM5)',          s:'AM5', mem:'DDR5', t:2, p:125},
  {id:'x670',  n:'X670 motherboard (AM5)',          s:'AM5', mem:'DDR5', t:3, p:190},
  {id:'b660d4',n:'B660 DDR4 motherboard (LGA1700)', s:'LGA1700', mem:'DDR4', t:1, p:80},
  {id:'z690d4',n:'Z690 DDR4 motherboard (LGA1700)', s:'LGA1700', mem:'DDR4', t:2, p:130},
  {id:'b760d5',n:'B760 DDR5 motherboard (LGA1700)', s:'LGA1700', mem:'DDR5', t:1, p:115},
  {id:'z790d5',n:'Z790 DDR5 motherboard (LGA1700)', s:'LGA1700', mem:'DDR5', t:2, p:170},
];
const RAMS = [
  {id:'d4-8',  n:'8GB DDR4-3200 (1×8)',   mem:'DDR4', gb:8,  p:15},
  {id:'d4-16', n:'16GB DDR4-3200 (2×8)',  mem:'DDR4', gb:16, p:28},
  {id:'d4-32', n:'32GB DDR4-3600 (2×16)', mem:'DDR4', gb:32, p:52},
  {id:'d4-64', n:'64GB DDR4-3200 (2×32)', mem:'DDR4', gb:64, p:105},
  {id:'d5-16', n:'16GB DDR5-6000 (2×8)',  mem:'DDR5', gb:16, p:48},
  {id:'d5-32', n:'32GB DDR5-6000 (2×16)', mem:'DDR5', gb:32, p:85},
  {id:'d5-64', n:'64GB DDR5-6000 (2×32)', mem:'DDR5', gb:64, p:170},
];
const SSDS = [
  {id:'ssd500', n:'500GB NVMe SSD', gb:500,  p:30},
  {id:'ssd1t',  n:'1TB NVMe SSD',   gb:1000, p:50},
  {id:'ssd2t',  n:'2TB NVMe SSD',   gb:2000, p:95},
  {id:'ssd4t',  n:'4TB NVMe SSD',   gb:4000, p:210},
];
const PSUS = [
  {id:'psu450', n:'450W 80+ Bronze PSU', w:450, p:35},
  {id:'psu550', n:'550W 80+ Bronze PSU', w:550, p:45},
  {id:'psu650', n:'650W 80+ Gold PSU',   w:650, p:60},
  {id:'psu750', n:'750W 80+ Gold PSU',   w:750, p:75},
  {id:'psu850', n:'850W 80+ Gold PSU',   w:850, p:95},
  {id:'psu1000',n:'1000W 80+ Gold PSU',  w:1000,p:135},
];
const CASES = [
  {id:'case1', n:'Budget mATX/ATX case',           p:40},
  {id:'case2', n:'Airflow mid-tower case (ATX)',    p:65},
  {id:'case3', n:'Premium airflow case (ATX)',      p:105},
];
const COOLERS = [
  {id:'stock', n:'Stock cooler (included with CPU)', p:0, max:120},
  {id:'air1',  n:'Single-tower air cooler',          p:22, max:150},
  {id:'air2',  n:'Dual-tower air cooler',            p:38, max:220},
  {id:'aio360',n:'360mm AIO liquid cooler',          p:85, max:300},
];
const SLOTS = [
  {k:'cpu',   n:'Processor',     i:'🧠', list:CPUS},
  {k:'cooler',n:'CPU cooler',    i:'❄️', list:COOLERS},
  {k:'mobo',  n:'Motherboard',   i:'🔌', list:MOBOS},
  {k:'ram',   n:'Memory',        i:'🧮', list:RAMS},
  {k:'gpu',   n:'Graphics card', i:'🎮', list:GPUS},
  {k:'ssd',   n:'Storage',       i:'💽', list:SSDS},
  {k:'psu',   n:'Power supply',  i:'⚡', list:PSUS},
  {k:'case',  n:'Case',          i:'🗄️', list:CASES},
];
// eBay search keywords per part
const Q = {
  cpu: c => c.n.replace(/^Intel Core /,'Intel ').replace(/^AMD /,'') + ' CPU',
  gpu: g => g.n.replace(/^(NVIDIA|AMD) /,'') .replace(/ (\d+GB)$/,' $1') + ' graphics card',
  mobo:m => ({b450:'B450 ATX motherboard AM4',b550:'B550 motherboard AM4',a620:'A620 motherboard AM5',b650:'B650 motherboard AM5',x670:'X670 motherboard AM5',
              b660d4:'B660 DDR4 motherboard LGA1700',z690d4:'Z690 DDR4 motherboard',b760d5:'B760 DDR5 motherboard',z790d5:'Z790 DDR5 motherboard'})[m.id],
  ram: r => `${r.gb}GB ${r.mem} ${r.mem==='DDR4'?'3200':'6000'} desktop RAM kit`,
  ssd: s => `${s.gb>=1000?(s.gb/1000)+'TB':s.gb+'GB'} NVMe M.2 SSD`,
  psu: p => `${p.w}W ATX power supply ${p.w>=650?'80+ Gold modular':'80+ Bronze'}`,
  case:c => ({case1:'mid tower ATX PC case',case2:'airflow mid tower ATX case mesh',case3:'Lian Li Fractal NZXT ATX case'})[c.id],
  cooler:c => ({stock:'',air1:'CPU tower air cooler 120mm',air2:'Thermalright Peerless Assassin dual tower cooler',aio360:'360mm AIO liquid CPU cooler'})[c.id],
};

/* Games: g = GPU score needed for 60fps @1080p high; c = CPU score for 60fps; gb = install size */
const GAMES = [
  {id:'fortnite', n:'Fortnite',            g:30, c:33, gb:50,  vram:4},
  {id:'valorant', n:'Valorant',            g:14, c:22, gb:40,  vram:2},
  {id:'cs2',      n:'Counter-Strike 2',    g:26, c:30, gb:85,  vram:4},
  {id:'mc',       n:'Minecraft (shaders)', g:36, c:36, gb:10,  vram:4},
  {id:'roblox',   n:'Roblox',              g:12, c:20, gb:5,   vram:2},
  {id:'lol',      n:'League of Legends',   g:10, c:20, gb:25,  vram:2},
  {id:'apex',     n:'Apex Legends',        g:33, c:35, gb:75,  vram:4},
  {id:'cod',      n:'Call of Duty / Warzone',g:44,c:42,gb:150, vram:6},
  {id:'gtav',     n:'GTA V',               g:24, c:30, gb:120, vram:4},
  {id:'rdr2',     n:'Red Dead Redemption 2',g:48,c:40, gb:150, vram:6},
  {id:'cp2077',   n:'Cyberpunk 2077',      g:46, c:45, gb:70,  vram:6},
  {id:'elden',    n:'Elden Ring',          g:36, c:36, gb:60,  vram:6, cap:60},
  {id:'bg3',      n:"Baldur's Gate 3",     g:42, c:46, gb:150, vram:6},
  {id:'wukong',   n:'Black Myth: Wukong',  g:56, c:44, gb:130, vram:6},
  {id:'starfield',n:'Starfield',           g:55, c:55, gb:125, vram:8},
  {id:'fc',       n:'EA Sports FC',        g:30, c:30, gb:100, vram:4},
  {id:'msfs',     n:'MS Flight Simulator 2024',g:60,c:62,gb:150,vram:8},
  {id:'xplane',   n:'X-Plane 12',          g:50, c:58, gb:80,  vram:8},
  {id:'forza',    n:'Forza Horizon 5',     g:34, c:36, gb:110, vram:6},
  {id:'helldivers',n:'Helldivers 2',       g:44, c:50, gb:80,  vram:6},
  {id:'marvelr',  n:'Marvel Rivals',       g:42, c:42, gb:70,  vram:6},
  {id:'pubg',     n:'PUBG',                g:30, c:38, gb:40,  vram:4},
];
/* Software: minimum scores for a smooth experience */
const APPS = [
  {id:'office', n:'Office / web / school', gpu:0,  cpu:30, multi:25, ram:8,  gb:50},
  {id:'ps',     n:'Photoshop / Lightroom', gpu:20, cpu:45, multi:45, ram:32, gb:60},
  {id:'video',  n:'Premiere / DaVinci (4K)',gpu:45,cpu:55, multi:70, ram:32, gb:500, vram:8},
  {id:'blender',n:'Blender 3D',            gpu:50, cpu:50, multi:70, ram:32, gb:100, vram:8, nv:true},
  {id:'cad',    n:'AutoCAD / SketchUp',    gpu:28, cpu:60, multi:40, ram:16, gb:50},
  {id:'obs',    n:'Streaming with OBS',    gpu:42, cpu:58, multi:55, ram:32, gb:100, nv:true},
  {id:'unreal', n:'Unreal Engine / game dev',gpu:58,cpu:65,multi:80, ram:64, gb:500, vram:8},
  {id:'ai',     n:'Local AI (LLMs, image gen)',gpu:55,cpu:45,multi:45,ram:32,gb:500, vram:12, nv:true},
  {id:'code',   n:'Programming / VMs',     gpu:0,  cpu:50, multi:65, ram:32, gb:250},
];
const SITES = {
  com:   {n:'eBay.com (US)',   dom:'com',    sym:'$',  code:'USD', rate:1,    cat:{part:'175673', pc:'179'}},
  couk:  {n:'eBay.co.uk (UK)', dom:'co.uk',  sym:'£',  code:'GBP', rate:0.79, cat:{part:'175673', pc:'179'}},
  de:    {n:'eBay.de (DE)',    dom:'de',     sym:'€',  code:'EUR', rate:0.92},
  au:    {n:'eBay.com.au (AU)',dom:'com.au', sym:'A$', code:'AUD', rate:1.53},
  ca:    {n:'eBay.ca (CA)',    dom:'ca',     sym:'C$', code:'CAD', rate:1.38},
};

/* =====================================================================
   STATE
   ===================================================================== */
const KEY = 'rigscout.v1';
const DEF = {mode:'budget', budget:1000, useFor:'gaming', gBudget:0, games:['fortnite','cp2077'], apps:[], res:'1080', fps:'60', headroom:false,
  cond:'used', site:'com', bin:true, world:true, view:'both',
  locks:{cpu:'auto', gpu:'auto', ram:'auto', ssd:'auto'},
  build:null, listings:{}, prebuilts:[], saved:[], step:'start', tab:'parts'};
let S = load();
function load(){
  let s = {};
  try{ s = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){}
  return Object.assign(structuredClone(DEF), s, {locks:Object.assign({}, DEF.locks, s.locks||{})});
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

const $ = s => document.querySelector(s);
const byId = (list,id) => list.find(x => x.id === id);
const site = () => SITES[S.site] || SITES.com;
const condMul = () => S.cond === 'new' ? 1.3 : S.cond === 'any' ? 1.05 : 1;
const est = item => Math.round((item.p||0) * condMul());           // USD
const fmt = usd => { const s=site(); const v=usd*s.rate; return s.sym + (v>=1000? Math.round(v).toLocaleString() : Math.round(v)); };
const toUsd = local => local / site().rate;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),2200); }

/* =====================================================================
   ENGINE
   ===================================================================== */
function partsOf(b){ b=b||{}; return {cpu:byId(CPUS,b.cpu), cooler:byId(COOLERS,b.cooler), mobo:byId(MOBOS,b.mobo), ram:byId(RAMS,b.ram),
  gpu:byId(GPUS,b.gpu), ssd:byId(SSDS,b.ssd), psu:byId(PSUS,b.psu), case:byId(CASES,b.case)}; }
const gpuScore = (gpu,cpu) => gpu && gpu.id!=='none' ? gpu.g : (cpu && cpu.igpu ? (cpu.apu ? 11 : 6) : 0);
function effScore(cpu,gpu){ const G=gpuScore(gpu,cpu); return Math.round(Math.min(G, cpu.g*1.35)*0.75 + G*0.25); }
function wattsNeeded(cpu,gpu){ return (cpu.tdp + (gpu?gpu.tdp:0) + 90) * 1.25; }
function pickPsu(cpu,gpu){ const need=wattsNeeded(cpu,gpu); return PSUS.find(p=>p.w>=need) || PSUS[PSUS.length-1]; }
function pickCooler(cpu){ return COOLERS.find(c => (c.id!=='stock' || cpu.cool) && c.max >= cpu.tdp) || COOLERS[COOLERS.length-1]; }
function pickMobo(cpu,mem){
  const opts = MOBOS.filter(m=>m.s===cpu.s && m.mem===mem).sort((a,b)=>a.p-b.p);
  if(!opts.length) return null;
  const want = cpu.p >= 300 ? 3 : cpu.p >= 160 ? 2 : 1;
  return opts.filter(m=>m.t<=want).pop() || opts[0];
}
function pickRam(mem,gb){ return RAMS.filter(r=>r.mem===mem && r.gb>=gb).sort((a,b)=>a.gb-b.gb)[0] || RAMS.filter(r=>r.mem===mem).pop(); }
function pickSsd(gb){ return SSDS.find(s=>s.gb>=gb) || SSDS[SSDS.length-1]; }
function pickCase(total,gpu){ return total < 2000 ? (total < 750 && (!gpu || gpu.tdp < 250) ? CASES[0] : CASES[1]) : CASES[2]; }

function makeBuild(cpu, mem, gpu, ramGb, ssdGb, ramId, ssdId){
  const mobo = pickMobo(cpu,mem); if(!mobo) return null;
  const ram = ramId ? byId(RAMS,ramId) : pickRam(mem, ramGb);
  if(!ram || ram.mem!==mem) return null;
  const ssd = ssdId ? byId(SSDS,ssdId) : pickSsd(ssdGb);
  if(!ssd) return null;
  const psu = pickPsu(cpu,gpu), cooler = pickCooler(cpu);
  const sub = est(cpu)+est(gpu)+est(mobo)+est(ram)+est(ssd)+est(psu)+est(cooler);
  const cs = cooler.id==='aio360' ? CASES[2] : pickCase(sub,gpu);
  return {cpu:cpu.id, cooler:cooler.id, mobo:mobo.id, ram:ram.id, gpu:gpu.id, ssd:ssd.id, psu:psu.id, case:cs.id};
}
function estTotal(b){ const p=partsOf(b); return Object.values(p).reduce((a,x)=>a+(x?est(x):0),0); }

/* fps estimate for a game */
const RESMUL = {'1080':1, '1440':1.45, '2160':2.5};
function fpsFor(game, cpu, gpu, res){
  const G = gpuScore(gpu,cpu); if(!G) return 0;
  const gf = 60 * G / (game.g * RESMUL[res]);
  const cf = 60 * Math.pow(cpu.g / game.c, 1.6);
  let f = Math.min(gf, cf);
  if(game.cap) f = Math.min(f, game.cap);
  return Math.max(0, Math.min(400, Math.round(f)));
}

/* requirements from games/apps mode */
function requirements(){
  const games = S.games.map(id=>byId(GAMES,id)).filter(Boolean);
  const apps = S.apps.map(id=>byId(APPS,id)).filter(Boolean);
  const head = S.headroom ? 1.25 : 1;
  const vramRes = S.res==='2160' ? 4 : S.res==='1440' ? 2 : 0;
  const r = {games, apps, fps:+S.fps*head, cpu:0, multi:0, gpu:0, vram:0, nv:false, ram:16, gb:150};
  games.forEach(g=>{ r.vram=Math.max(r.vram, g.vram+vramRes); r.gb+=g.gb; if(g.id==='msfs'||g.id==='starfield') r.ram=32; });
  apps.forEach(a=>{ r.cpu=Math.max(r.cpu,a.cpu*head); r.multi=Math.max(r.multi,a.multi*head); r.gpu=Math.max(r.gpu,a.gpu*head);
    r.vram=Math.max(r.vram,a.vram||0); r.nv = r.nv || !!a.nv; r.ram=Math.max(r.ram,a.ram); r.gb+=a.gb; });
  if(!games.length && apps.length && apps.every(a=>a.ram<=8)) r.ram = 16;
  return r;
}
function meets(cpu,gpu,ram,ssd,r){
  const fails = [];
  r.games.forEach(g=>{ const target = g.cap ? Math.min(r.fps,g.cap) : r.fps; if(fpsFor(g,cpu,gpu,S.res) < target) fails.push(g.n); });
  const G = gpuScore(gpu,cpu);
  if(r.games.length && gpu.id!=='none' && gpu.vram < r.vram) fails.push(`${r.vram}GB VRAM`);
  if(r.games.length && gpu.id==='none' && r.vram>2) fails.push('a graphics card');
  if(G < r.gpu) fails.push('GPU power');
  if(r.vram && r.apps.some(a=>a.vram) && (gpu.vram||0) < Math.max(...r.apps.map(a=>a.vram||0))) fails.push('VRAM');
  if(r.nv && r.apps.length && r.gpu>0 && !gpu.nv) fails.push('NVIDIA (CUDA) GPU');
  if(cpu.g < r.cpu || cpu.m < r.multi) fails.push('CPU power');
  if(ram.gb < r.ram) fails.push(`${r.ram}GB RAM`);
  if(!ssd || ssd.gb < r.gb) fails.push(`${r.gb}GB storage`);
  return fails;
}

function solve(){
  const locks = S.mode==='specs' ? S.locks : {cpu:'auto',gpu:'auto',ram:'auto',ssd:'auto'};
  const cpus = locks.cpu==='auto' ? CPUS : CPUS.filter(c=>c.id===locks.cpu);
  const gpus = locks.gpu==='auto' ? GPUS : GPUS.filter(g=>g.id===locks.gpu);
  const r = requirements();
  const usd = S.mode==='budget' ? toUsd(S.budget) : S.mode==='games' && S.gBudget>0 ? toUsd(S.gBudget) : Infinity;
  let ramGb, ssdGb;
  if(S.mode==='budget'){
    ramGb = usd < 650 ? 16 : usd < 2600 ? 32 : 64;
    if(S.useFor==='work' && usd>=1400) ramGb = 64;
    ssdGb = usd < 500 ? 500 : usd < 1400 ? 1000 : usd < 3000 ? 2000 : 4000;
  } else if(S.mode==='games'){
    ramGb = r.ram; ssdGb = r.gb;
  } else { ramGb = 32; ssdGb = 1000; }
  const ramLock = locks.ram!=='auto' ? locks.ram : null, ssdLock = locks.ssd!=='auto' ? locks.ssd : null;

  const cands = [];
  for(const cpu of cpus) for(const mem of cpu.mem) for(const gpu of gpus){
    if(gpu.id==='none' && !cpu.igpu) continue;
    if(ramLock && byId(RAMS,ramLock)?.mem !== mem) continue;
    const b = makeBuild(cpu, mem, gpu, ramGb, ssdGb, ramLock, ssdLock); if(!b) continue;
    if(checkCompat(b).some(i=>i.t==='bad')) continue;
    const cost = estTotal(b), eff = effScore(cpu,gpu), ram = byId(RAMS,b.ram);
    const w = S.useFor==='work' ? 0.6 : S.useFor==='balanced' ? 0.25 : 0.06;
    let obj = eff + cpu.m*w + (ram.gb>=32?1.5:0);
    if(S.useFor==='work' && S.mode==='budget') obj = eff*0.5 + cpu.m*0.9 + ram.gb/16;
    cands.push({b, cpu, gpu, ram, cost, eff, obj, mem, fails: meets(cpu,gpu,ram,byId(SSDS,b.ssd),r)});
  }
  if(!cands.length) return {build:null};
  const byObj = (a,b)=> b.obj-a.obj || a.cost-b.cost;
  let pick, note='', status='ok';

  if(S.mode==='budget'){
    const inB = cands.filter(c=>c.cost<=usd).sort(byObj);
    if(inB.length){
      pick = inB[0];
      if(usd - pick.cost > 800) note = `That's the fastest build in the catalog, so ${fmt(usd-pick.cost)} of your budget is left over. Consider a nicer monitor, case or more storage.`;
    } else { pick = cands.sort((a,b)=>a.cost-b.cost)[0]; status='over'; note='Your budget is below the cheapest working build in the catalog.'; }
  } else if(S.mode==='games'){
    if(!r.games.length && !r.apps.length){ pick = cands.filter(c=>c.cost<=1000).sort(byObj)[0] || cands.sort((a,b)=>a.cost-b.cost)[0]; note='Pick some games or apps to tailor the build.'; status='idle'; }
    else{
      const ok = cands.filter(c=>!c.fails.length);
      if(!ok.length){ pick = cands.sort((a,b)=>a.fails.length-b.fails.length || b.eff-a.eff)[0]; status='short';
        note = 'Nothing in the catalog fully reaches that target. This is the closest. Try a lower FPS or resolution.'; }
      else if(usd<Infinity){
        const inB = ok.filter(c=>c.cost<=usd).sort(byObj);
        if(inB.length) pick = inB[0];
        else { pick = ok.sort((a,b)=>a.cost-b.cost)[0]; status='over'; note='Running these at your target costs more than your max budget. This is the cheapest build that does.'; }
      } else pick = ok.sort((a,b)=>a.cost-b.cost || b.obj-a.obj)[0];
    }
  } else { // specs
    const bal = c => { const G=gpuScore(c.gpu,c.cpu); return G/(c.cpu.g*1.35); };
    let pool = cands;
    if(locks.cpu==='auto' && locks.gpu!=='auto'){ const p=pool.filter(c=>bal(c)<=1.0); if(p.length) pool=p; pick = pool.sort((a,b)=>a.cost-b.cost)[0]; }
    else if(locks.gpu==='auto' && locks.cpu!=='auto'){ const p=pool.filter(c=>bal(c)>=0.7 && c.gpu.id!=='none'); if(p.length) pool=p; pick = pool.sort((a,b)=>a.cost-b.cost)[0]; }
    else if(locks.gpu==='auto' && locks.cpu==='auto'){ const p=pool.filter(c=>c.cost<=toUsd(1000)).sort(byObj); pick = p[0] || pool.sort((a,b)=>a.cost-b.cost)[0]; note='Pick a CPU or GPU to anchor the build. Showing a balanced ~'+fmt(1000)+' build.'; }
    else pick = pool.sort((a,b)=>a.cost-b.cost)[0];
  }
  return {build: pick.b, status, note};
}

function checkCompat(b){
  const p = partsOf(b), issues = [];
  for(const [s,part] of Object.entries(p)) if(!part) issues.push({t:'bad',s,m:'Missing or unknown '+s+' selection.'});
  if(issues.length) return issues;
  if(p.cpu.s !== p.mobo.s) issues.push({t:'bad', s:'mobo', m:`${p.cpu.n} needs a ${p.cpu.s} motherboard.`});
  if(!p.cpu.mem.includes(p.mobo.mem)) issues.push({t:'bad', s:'mobo', m:`${p.cpu.n} doesn't support ${p.mobo.mem}.`});
  if(p.ram.mem !== p.mobo.mem) issues.push({t:'bad', s:'ram', m:`This motherboard takes ${p.mobo.mem}, not ${p.ram.mem}.`});
  if(p.gpu.id==='none' && !p.cpu.igpu) issues.push({t:'bad', s:'gpu', m:`${p.cpu.n} has no built-in graphics. You need a graphics card.`});
  const need = Math.round(wattsNeeded(p.cpu,p.gpu));
  if(p.psu.w < need) issues.push({t:'bad', s:'psu', m:`This build wants about ${need}W. Pick a bigger power supply.`});
  if(p.cooler.id==='stock' && !p.cpu.cool) issues.push({t:'bad', s:'cooler', m:`${p.cpu.n} doesn't come with a cooler.`});
  else if(p.cooler.max < p.cpu.tdp) issues.push({t:'warn', s:'cooler', m:`This cooler may run hot with a ${p.cpu.tdp}W CPU.`});
  if(p.ram.gb < 16) issues.push({t:'warn', s:'ram', m:'8GB is tight for modern games. 16GB is recommended.'});
  if(p.gpu.tdp >= 300 && p.case.id==='case1') issues.push({t:'warn', s:'case', m:'Big hot GPU: check it fits, an airflow case is better.'});
  if(p.cooler.id==='aio360' && p.case.id==='case1') issues.push({t:'warn',s:'case',m:'A 360 mm radiator may not fit this budget case.'});
  if(p.cooler.id==='stock' && S.cond!=='new') issues.push({t:'warn',s:'cooler',m:'Confirm the seller includes the stock cooler and mounting hardware.'});
  issues.push({t:'warn', s:'mobo', m:'Exact board required: confirm CPU support / BIOS version, RAM capacity and NVMe slots.'});
  issues.push({t:'warn', s:'case', m:'Confirm board form factor, GPU length, cooler height or radiator clearance.'});
  issues.push({t:'warn', s:'psu', m:'Confirm exact PSU quality, GPU power connectors and manufacturer wattage recommendation.'});
  issues.push({t:'warn', s:'cooler', m:'Confirm socket mounting kit and cooling capacity for sustained CPU boost.'});
  return issues;
}
function validBuild(b){return !!b && Object.values(partsOf(b)).every(Boolean);}
function cleanListings(b, listings){return Object.fromEntries(Object.entries(listings||{}).filter(([k,v])=>SLOTS.some(s=>s.k===k) && v && v.part===b?.[k] && DataQuality.url(v.url,'ebay') && DataQuality.finite(v.usd,0.01)).map(([k,v])=>[k,{part:v.part,url:DataQuality.url(v.url,'ebay'),usd:v.usd,title:String(v.title||'').slice(0,200)}]));}


/* =====================================================================
   EBAY LINKS
   ===================================================================== */
function ebayUrl(q, loUsd, hiUsd, kind){
  const st = site();
  const p = new URLSearchParams();
  p.set('_nkw', q);
  p.set('_sacat', (st.cat && st.cat[kind]) || '0');
  if(S.cond==='used') p.set('LH_ItemCondition','3000');
  else if(S.cond==='new') p.set('LH_ItemCondition','1000');
  else p.set('LH_ItemCondition','1000|1500|2000|2500|3000');
  if(S.bin) p.set('LH_BIN','1');
  if(S.world) p.set('LH_PrefLoc','2');
  if(loUsd) p.set('_udlo', Math.round(loUsd*st.rate));
  if(hiUsd) p.set('_udhi', Math.round(hiUsd*st.rate));
  p.set('_sop','15'); // price + shipping: lowest first
  return `https://www.ebay.${st.dom}/sch/i.html?${p.toString()}`;
}
function partSearch(slotKey, item){
  if(!item || item.id==='none' || item.id==='stock') return null;
  const q = Q[slotKey](item); const e = est(item);
  const lo = slotKey==='cpu'||slotKey==='gpu' ? e*0.55 : 0;
  return ebayUrl(q, lo, e*1.6, 'part');
}
const shortGpu = g => g && g.id!=='none' ? g.n.replace(/^(NVIDIA|AMD) /,'').replace(/ \d+GB$/,'') : 'integrated graphics';
const shortCpu = c => c.n.replace(/^Intel Core /,'').replace(/^AMD Ryzen /,'Ryzen ');
const ebayItemId = url => { const m = String(url).match(/\/itm\/(?:[^\/]+\/)?(\d{9,15})/) || String(url).match(/[?&]item=(\d{9,15})/); return m ? m[1] : null; };
