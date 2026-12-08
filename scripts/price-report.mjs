// Turns an approved GitHub issue (from the price-report form) into an entry in data/reports.json.
import fs from 'node:fs';
const ev = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
const body = ev.issue?.body || '';
const field = name => { const m = body.match(new RegExp('### ' + name + '\\s+([\\s\\S]*?)(?=\\n### |$)')); return m ? m[1].trim() : ''; };
const k = field('Product code'), price = parseFloat(field('Price \\(MVR\\)').replace(/[^\d.]/g, ''));
const where = field('Where').slice(0, 80), cond = /used/i.test(field('Condition')) ? 'used' : 'new', shop = /shop/i.test(field('You are'));
if (!/^[a-z]+:[\w-]+$/.test(k) || !(price > 0) || !where) { console.log('Skipping: missing fields'); process.exit(0); }
let r = { items: [] }; try { r = JSON.parse(fs.readFileSync('data/reports.json', 'utf8')); } catch {}
r.items = r.items.filter(x => x.issue !== ev.issue.number);
r.items.unshift({ k, p: price, where, cond, shop, d: ev.issue.created_at, issue: ev.issue.number });
r.items = r.items.slice(0, 500); r.updated = new Date().toISOString();
fs.writeFileSync('data/reports.json', JSON.stringify(r, null, 1));
console.log('Added report', k, price);
