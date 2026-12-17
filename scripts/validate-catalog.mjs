// Schema checks only: a passing product is not independently fact-checked.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const ctx=vm.createContext({esc:s=>s});
vm.runInContext(fs.readFileSync('assets/catalog.js','utf8')+'\n;globalThis.catalog=[...PHONES.map(p=>({kind:"phone",p})),...LAPTOPS.map(p=>({kind:"laptop",p})),...ITEMS.map(p=>({kind:p.cat,p}))];',ctx);
const seen=new Set(), failures=[], review=[];
for(const {kind,p} of ctx.catalog){
  const key=kind+':'+p.id;
  const errors=[];
  if(!/^[a-z0-9_-]+$/i.test(p.id)||seen.has(key))errors.push('missing/duplicate identifier');
  seen.add(key);
  if(typeof p.n!=='string'||!p.n.trim()||typeof p.b!=='string'||!p.b.trim())errors.push('missing name/brand');
  if(!Number.isInteger(p.y)||p.y<1990||p.y>new Date().getFullYear()+2)errors.push('invalid release year');
  if(p.m!=null&&(!Number.isInteger(p.m)||p.m<1||p.m>12))errors.push('invalid release month');
  if(!Number.isFinite(p.launch)||p.launch<=0)errors.push('missing/invalid launch price');
  if(p.usd!=null&&p.usd!==0&&(!Number.isFinite(p.usd)||p.usd<=0))errors.push('invalid catalog price');
  const metrics=kind==='phone'?['perf','cam','bat']:kind==='laptop'?['cpu','gpu']:Object.keys(p.sc||{});
  for(const m of metrics){const v=kind==='phone'||kind==='laptop'?p[m]:p.sc[m];if(!Number.isFinite(v)||v<0||v>100)errors.push('invalid '+m+' rating');}
  if(kind==='phone'&&(!Number.isFinite(p.scr)||p.scr<=0||!Number.isFinite(p.w)||p.w<=0))errors.push('invalid screen/weight');
  if(kind==='laptop'&&(!Number.isFinite(p.ram)||p.ram<=0||!Number.isFinite(p.ssd)||p.ssd<=0))errors.push('invalid RAM/storage');
  if(errors.length)failures.push({key,errors});
  review.push({key,name:p.n,status:'unverified',reason:'No dated product-level manufacturer source recorded in legacy catalog'});
}
console.log('Catalog:',seen.size,'unique entries;',failures.length,'structural issues;',review.length,'pending independent specification review.');
if(failures.length)console.log(JSON.stringify(failures,null,2));
assert.equal(failures.length,0,'Catalog has structural errors');
