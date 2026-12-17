import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const files=[...html.matchAll(/<script defer src="([^"]+)"/g)].map(x=>x[1]);
const nodes=new Map();
function node(){
  return {innerHTML:'',textContent:'',style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},querySelector(){return null;},querySelectorAll(){return[];},addEventListener(){},setAttribute(){},removeAttribute(){},insertAdjacentHTML(){},matches(){return false;}};
}
const document={querySelector(s){if(!nodes.has(s))nodes.set(s,node());return nodes.get(s);},querySelectorAll(){return[];},documentElement:node(),activeElement:node(),addEventListener(){},createTreeWalker(){return {nextNode(){return false;}}}};
const context=vm.createContext({document,localStorage:{getItem(){return null;},setItem(){}},window:{scrollTo(){}},navigator:{},location:{hash:'',protocol:'http:',href:'http://localhost/'},history:{},NodeFilter:{SHOW_TEXT:4},matchMedia:()=>({matches:false,addEventListener(){}}),structuredClone,URL,URLSearchParams,AbortController,console,setTimeout(){},clearTimeout(){},fetch:async()=>({ok:false}),queueMicrotask});
const run=s=>vm.runInContext(s,context);
for(const file of files)vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});
assert.match(nodes.get('#app').innerHTML,/Find the right tech/);
assert.equal(run('allProducts().length'),run('PHONES.length+LAPTOPS.length+ITEMS.length'));
console.log('Catalog entries:',run('allProducts().length'));
assert.equal(run('DataQuality.matches("Apple iPhone 13 Pro Max unlocked","iPhone 13")'),false);
assert.equal(run('DataQuality.matches("Apple iPhone 13 unlocked 128GB","iPhone 13")'),true);
assert.equal(run('DataQuality.matches("iPhone 13 for parts","iPhone 13")'),false);
assert.equal(run('DataQuality.matches("iPhone 14 128GB","iPhone 13")'),false);
assert.equal(run('DataQuality.url("javascript:alert(1)","ebay")'),null);
assert.equal(run('DataQuality.url("https://ebay.com.evil.com/item","ebay")'),null);
assert.equal(run('DataQuality.stats({n:3,low:400,med:399},"ibay")'),null);
assert.equal(run('DataQuality.stale(null)'),true);
assert.equal(run('DataQuality.stale(new Date().toISOString())'),false);
assert.equal(run('DataQuality.stale("2020-01-01T00:00:00Z")'),true);
assert.equal(run('DataQuality.feed({updated:new Date().toISOString(),items:{"phone:ip13":{stale:true,new:{n:2,low:100,med:200}}}},"ibay",new Set(["phone:ip13"])).items["phone:ip13"].at'),null);
assert.equal(run('priceInfo(PHONES[0],"local","phone").v'),null);
const ibay=fs.readFileSync('data/ibay.json','utf8');
run('IBAY=DataQuality.feed('+ibay+',"ibay",catalogKeys)');
const e=JSON.parse(fs.readFileSync('data/ebay.json','utf8'));
assert.equal(e.status,'unavailable');
run('EBAY=DataQuality.feed('+JSON.stringify(e)+',"ebay",catalogKeys)');
for(const tab of ['home','browse','phones','laptops','camera','tablet','watch','audio','console','more','saved','credit','quiz','shops','plans','resale','directory','web','pc']){
  run('G.detail=null;G.calc=null;G.tab='+JSON.stringify(tab)+';route()');
  assert.ok(nodes.get('#app').innerHTML.length>100,tab);
}
assert.match(run('viewHome()'),/shop-welcome/);
assert.match(run('viewBrowseHome()'),/shop-category/);
for(const kind of ['phone','laptop','camera','tablet','watch','audio','console']){
  const code='(()=>{const kind='+JSON.stringify(kind)+'; const x=allProducts().find(x=>x.kind===kind);const tab=KIND_TAB(kind);onG({dataset:{g:"browsecat",v:tab,k:kind}},null);return stOf(kind).view==="browse" && G.tab===tab && gridCard(x.p,kind).includes("shop-product")})()';
  assert.ok(run(code),kind+' opens catalog and renders redesigned card');
}
for(const kind of ['phone','laptop','camera','tablet','watch','audio','console']){
  const rendered=run('(()=>{const x=allProducts().find(x=>x.kind==='+JSON.stringify(kind)+');G.tab="home";G.detail={kind:x.kind,id:x.p.id};return viewDetail()})()');
  assert.match(rendered,/Specifications: not independently verified/);
  assert.match(rendered,/price-panel/);
  assert.match(rendered,/detail-intro/);
  assert.equal((rendered.match(/<details\b/g)||[]).length,(rendered.match(/<\/details>/g)||[]).length,kind+' detail tags balanced');
}
assert.ok(run('solve().build'));
assert.equal(run('validBuild({cpu:CPUS[0].id})'),false);
assert.equal(run('checkCompat({cpu:CPUS[0].id}).some(i=>i.t==="bad")'),true);
assert.ok(run('(()=>{const b=solve().build;return checkCompat(b).filter(x=>x.t==="bad").length===0&&checkCompat(b).some(x=>x.t==="warn")})()'));
assert.ok(run('(()=>{const b=solve().build; b.mobo=MOBOS.find(x=>x.s!==partsOf(b).cpu.s).id;return checkCompat(b).some(x=>x.t==="bad")})()'));
assert.ok(run('(()=>{const b=solve().build,p=partsOf(b),r=requirements();r.gb=9999;return meets(p.cpu,p.gpu,p.ram,p.ssd,r).some(x=>x.includes("storage"))})()'));
assert.ok(run('(()=>{const b=solve().build;return Object.keys(cleanListings(b,{cpu:{part:b.cpu,usd:42,url:"https://evil.example"}})).length===0})()'));
run('G.tab="pc";S.build=solve().build;S.step="result";route()');
assert.match(nodes.get('#app').innerHTML,/Basic checks passed/);
assert.match(nodes.get('#app').innerHTML,/Estimated PC parts subtotal/);
assert.ok(run('rankPhones({budget:8000,src:"any",prio:["camera"],brand:"any"}).every(x=>x.price<=8000&&x.match<=100)'));
console.log('All regression checks passed (VM smoke test; not a browser rendering test).');
