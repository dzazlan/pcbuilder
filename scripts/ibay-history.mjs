// Appends the current data/ibay.json medians to data/history.json (one snapshot per collection date, newest last, max 104).
import fs from 'node:fs';
const ib = JSON.parse(fs.readFileSync('data/ibay.json', 'utf8'));
let h = { s: [] }; try { h = JSON.parse(fs.readFileSync('data/history.json', 'utf8')); } catch {}
const d = (ib.updated || new Date().toISOString()).slice(0, 10);
const p = {};
for (const [k, v] of Object.entries(ib.items || {})) { if(v.stale || (v.at&&v.at.slice(0,10)!==d))continue; const n = v.new?.med ?? null, u = v.used?.med ?? null; if (n || u) p[k] = [n, u]; }
h.s = h.s.filter(x => x.d !== d); h.s.push({ d, p }); h.s.sort((a, b) => a.d.localeCompare(b.d)); h.s = h.s.slice(-104);
fs.writeFileSync('data/history.json', JSON.stringify(h));
console.log('history snapshots:', h.s.length, 'items in latest:', Object.keys(p).length);
