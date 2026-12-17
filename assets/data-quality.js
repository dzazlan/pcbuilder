// Shared data validation for the browser, collectors and regression tests.
(function (root) {
  'use strict';
  const DAY = 86400000;
  const finite = (v, min = 0, max = 1e8) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
  const date = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(v) && Number.isFinite(Date.parse(v)) && Date.parse(v) <= Date.now() + DAY ? v : null;
  const stale = (at, days = 8) => !date(at) || Date.now() - Date.parse(at) > days * DAY;
  function url(value, source) {
    try {
      const u = new URL(value);
      const host = u.hostname.toLowerCase();
      const ebay = /^(?:[a-z0-9-]+\.)*ebay\.(?:com|co\.uk|de|com\.au|ca)$/.test(host);
      const ibay = host === 'ibay.com.mv' || host === 'www.ibay.com.mv';
      return u.protocol === 'https:' && !u.username && !u.password && !u.port && (source === 'ebay' ? ebay : source === 'ibay' ? ibay : true) ? u.href : null;
    } catch { return null; }
  }
  const words = s => String(s || '').normalize('NFKC').toLowerCase().replace(/\bpro\s*\+/g,'pro plus').replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d)([a-z])/g,'$1 $2').replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
  const variants = ['pro','max','plus','ultra','mini','fe','lite','air','neo','edge','fold','flip','se','oled','digital','slim'];
  function matches(title, query) {
    const t = words(title), q = words(query).filter(x => !['apple','samsung','google','the','unlocked','new','used'].includes(x));
    if (!q.length || !q.every(x=>t.includes(x))) return false;
    // Prevent another Apple silicon chip generation/tier slipping through a MacBook Pro title.
    const chip=String(query).match(/\bM(\d+)\s*(Pro|Max|Ultra)?\b/i);
    if(chip){const found=String(title).match(/\bM(\d+)\s*(Pro|Max|Ultra)?\b/i);if(!found||found[1]!==chip[1]||(found[2]||'').toLowerCase()!==(chip[2]||'').toLowerCase())return false;}
    if (variants.some(v=>t.includes(v) && !q.includes(v))) return false;
    if (/\b(?:for parts|parts only|not working|broken|faulty|replica|clone|dummy|locked to|icloud locked|blacklisted|repair|replacement|empty box|box only|case only|screen protector|charger only|adapter only|cable only)\b/i.test(title)) return false;
    const model = q.findIndex(x=>/^\d{1,2}$/.test(x));
    if (model >= 0 && /\b(?:iphone|pixel|galaxy|phone)\b/i.test(query) && t.some((w,i)=>/^\d{1,2}$/.test(w) && +w>=5 && +w<=30 && !q.includes(w) && !/^(?:gb|tb|mp|w|mah|hz|months?|days?|years?|yrs?|pcs|percent)$/.test(t[i+1]||''))) return false;
    return true;
  }
  function stats(v, source) {
    if (!v || !Number.isInteger(v.n) || v.n < 1 || !finite(v.low, 1) || !finite(v.med, v.low)) return null;
    const out = {n:v.n, low:v.low, med:v.med};
    if (source === 'ebay') {
      const top = (Array.isArray(v.top) ? v.top : []).filter(x=>url(x?.u,'ebay') && finite(x.p,0.01) && finite(x.s) && typeof x.t==='string' && typeof x.c==='string').slice(0,5);
      if (!top.length || top.length > v.n || Math.abs(Math.min(...top.map(x=>x.p+x.s))-v.low)>1) return null;
      out.top = top;
    }
    return out;
  }
  function feed(value, source, catalog) {
    if (!value || typeof value.items !== 'object' || !value.items || Array.isArray(value.items)) return null;
    if (value.updated !== null && !date(value.updated)) return null;
    const items = {};
    for (const [k,v] of Object.entries(value.items)) {
      if (!catalog.has(k) || !v || typeof v !== 'object') continue;
      // Never assign a new collection date to carried-over legacy records.
      const at = date(v.at) || (!v.stale ? date(value.updated) : null);
      const item = {...v, at, stale: !!v.stale || stale(at,source==='ebay'?8:3), new:stats(v.new,source), used:stats(v.used,source)};
      if (source==='ibay') {
        item.top = (Array.isArray(v.top)?v.top:[]).filter(x=>url(x?.u,'ibay') && finite(x.p,1) && typeof x.t==='string').slice(0,10);
        item.st = Object.fromEntries(Object.entries(v.st||{}).filter(([k,v])=>/^\d+$/.test(k)&&stats(v,'ibay')));
      }
      items[k] = item;
    }
    return {...value,items};
  }
  root.DataQuality = Object.freeze({finite,date,stale,url,words,matches,stats,feed});
})(globalThis);
