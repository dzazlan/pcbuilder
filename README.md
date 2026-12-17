# Jazlan's Buying Guide

Phones, laptops, cameras, tablets, smartwatches, headphones, game consoles and gaming PCs: a buying guide for the Maldives. Live at **https://dzazlan.github.io/pcbuilder/**

## Phones
- **Find**: budget in MVR, where you want to buy (Malé shop, official store abroad, used on eBay, or best price anywhere), and what matters most (camera, battery, speed, size, updates, value).
- **Upgrade**: pick the phone you have, say what bugs you, and get upgrades side by side: how much faster, camera, battery, screen, updates. It also explains what changes if you switch brand (iPhone ↔ Android, Samsung → Pixel, etc.) and roughly what your current phone sells for.
- **Browse** and **Compare** up to 3 phones.
- Each phone shows three places to buy:
  - **Malé shops**: links to Dhiraagu, Ooredoo, a Maldives price search and Facebook Marketplace, plus service/warranty notes.
  - **Official store**: US price converted to MVR, with shipping and 8% GST.
  - **eBay**: estimated used price, with ready-made eBay searches.

## Laptops
Finder by use (school, office, editing, gaming, programming), budget, size and system, plus Browse and Compare.

## Cameras & more
Cameras (mirrorless, compact, action, 360, drones, instant), tablets, smartwatches (filtered by iPhone/Android), headphones & speakers, and game consoles. Each has a finder, Browse and Compare.

## Pay monthly
Compare MIB Ujaalaa Dhiriulhun (13–15%, 10% at partner shops), BML SplitPay (9%), Dhiraagu/Ooredoo instalments and saving up first. Includes total cost, % of income, where you can buy on credit in Malé, and money tips. Estimates only; confirm with the bank.

## iBay Malé prices
The app shows typical **new and used asking prices from iBay** (Malé shops and sellers) on cards and product pages, from `data/ibay.json`.

iBay blocks requests from GitHub's servers, so prices are collected from a normal browser:

1. Make a bookmark (on a computer) with this as its address:
   ```
   javascript:fetch('https://raw.githubusercontent.com/dzazlan/pcbuilder/main/tools/ibay-collect.js?'+Date.now()).then(r=>r.text()).then(eval)
   ```
2. Open **ibay.com.mv**, then tap the bookmark. A green box shows progress (about 158 searches, a few minutes; keep the tab open).
3. When it finishes it downloads `ibay.json`. On GitHub, open the repo's `data` folder → **Add file → Upload files** → drop `ibay.json` → Commit. The app updates a minute later.

Doing this once a week is plenty.

## Fun quiz
A few playful questions (including your phone, what your family uses and where you'd buy) match you with a phone, laptop or camera, plus a personality result you can share.

## Gaming PC
The original RigScout PC builder: build from eBay parts by budget, by specs, or for the games you play.

## Also
- **Import cost calculator**: item + shipping, duty and 8% GST, and how it compares with a Malé price.
- **Watchlist**: save products and note prices you see in shops or online.
- **Light and dark mode** (follows your phone by default). Exchange rate, shipping and eBay settings are under ⚙️.
- Works best on phones; add to Home Screen for an app-like feel.

Prices are estimates. Malé shops don't publish prices online, so the app links to them instead. Product photos are manufacturer press images loaded from GSMArena's image server, with a drawing if one can't load. Everything is stored in your browser only. Not affiliated with any store.

## Price history, real listings and storage prices
Run the iBay bookmarklet (see above) about once a week and upload the new `data/ibay.json`. The collector now also saves the 3 cheapest real listings per product and prices per storage size. Each upload triggers the **Record iBay price history** workflow, which adds a dated snapshot to `data/history.json` (up to 2 years). The app uses it for price charts, "Down MVR …" badges and the "good time to buy?" verdict.

## Price reports from shoppers and shops
"Report a price" in the app saves the price on the person's device and (optionally) opens a short GitHub form. To publish a report for everyone, open the issue and add the label **approved** (create it the first time). The **Publish approved price reports** workflow adds it to `data/reports.json` and closes the issue. Ignore or close anything that looks wrong.

## Install / updates
The app has a manifest and a small service worker, so it installs to the home screen and keeps working offline. Each build writes `version.json`; installed copies show an **Update** button when a newer build is live.

## Real eBay listings (weekly, automatic)
The **Collect eBay listings** workflow runs every Monday. It uses eBay's official Browse API to find the cheapest fixed-price listings (used and new) **that ship to the Maldives**, with shipping cost, and saves them to `data/ebay.json`. The app then shows those listings with direct links, and uses them for the "eBay used" price (marked Listed).

One-time setup:
1. Create a free account at developer.ebay.com and create a **Production** keyset.
2. In this repo: Settings → Secrets and variables → Actions → New repository secret. Add `EBAY_CLIENT_ID` (the App ID) and `EBAY_CLIENT_SECRET` (the Cert ID).
3. Actions → Collect eBay listings → Run workflow (first run). After that it runs weekly by itself.

## Look up any product + live iBay/eBay prices
Search in the app now offers **Look up "…" online** for anything not in the guide. Details (summary, photo, key specs) come straight from Wikipedia inside the app.

Live prices (iBay Malé and eBay, cheapest first, eBay shipping to the Maldives included) need a small free Cloudflare Worker, because eBay needs a secret key and neither site allows direct requests from a web page. The code is in `worker/worker.js`.

Setup (about 10 minutes, free):
1. Get eBay keys: developer.ebay.com → Production keyset → App ID + Cert ID.
2. Cloudflare: dash.cloudflare.com → sign up → Workers & Pages → Create → Create Worker → name it `jbg-live` → Deploy.
3. Click **Edit code**, replace everything with the contents of `worker/worker.js`, then **Deploy**.
4. Worker → Settings → Variables and Secrets → add secrets `EBAY_CLIENT_ID` and `EBAY_CLIENT_SECRET`.
5. Copy the Worker address (e.g. `https://jbg-live.yourname.workers.dev`) and paste it in the app: Settings → Live prices server. (Or send it to Claude to build it in for everyone.)

The same server also adds a **Check live prices now** button on every product page.

## v2.0.0 — Reliability and mobile shopping update

The HTML shell now loads separate, dependency-ordered classic scripts in `assets/`.
No bundler is required; GitHub Pages and existing saved settings still work.

- `styles.css`: original visual identity plus compact home, clearer listing rows, focus indicators and larger mobile controls.
- `catalog.js`: original product catalog (280 entries); collectors read the same source.
- `pc-engine.js` / `pc-ui.js`: PC selection, compatibility rules and builder screens.
- `guide-services.js` / `category-ui.js` / `app.js`: buying services, category screens, router and settings.
- `data-quality.js`: reusable price, listing URL, date and model validation.

### Price and spec integrity

- Price rows distinguish dated asking prices, stale records and undated estimates. Exact configurations and final import costs must still be checked. The import calculation retains the guide's configurable exchange rate, shipping and duty assumptions and existing 8% GST assumption; that is not a tax quote.
- The catalog passed structural validation (identifiers, valid numerical fields, scores, price ranges). **This is not independent factual verification.** The existing catalog does not have dated manufacturer sources per product; specifications and editorial ratings are therefore labeled unverified. Before marking a specification verified, record the exact variant, manufacturer documentation URL, date checked and corrected value.
- eBay feed initially contains an explicit unavailable state, not seeded prices. To activate it, use the existing repository secrets `EBAY_CLIENT_ID` and `EBAY_CLIENT_SECRET` and run **Collect eBay listings** in GitHub Actions. The collector rejects ambiguous variants, invalid currencies, missing shipping quotes and malformed listings; failed or empty collections preserve the previous feed. `EBAY_ONLY=phone:ip13` is a dry run and never overwrites the feed. An API quota or stricter search may yield fewer prices.
- Individual collection timestamps survive failed refreshes. Old iBay data is marked stale after three days, and eBay after eight; stale data is excluded from recommendation budgets. The site can still display historical asking prices.
- PC compatibility checks cover known sockets, RAM generation, integrated graphics, estimated PSU/cooler capacities and storage requirements. Generic components cannot establish real BIOS support, dimensions, connectors or guaranteed FPS. The builder now surfaces those checks explicitly.

### Tests

Run from the repository root with Node 20 or newer:

    node scripts/validate-catalog.mjs
    node tests/regression.mjs

The tests run the separated classic scripts in dependency order and verify all main routes, product detail templates, price provenance, strict budgets and PC rules using a mock DOM; they are not a substitute for physical iPhone/Android browser testing.

### Live worker

Redeploy `worker/worker.js` to your existing Cloudflare Worker, if you use one, and set its HTTPS address in Settings. Credentials remain server-side. The worker now rejects non-GET requests and disallowed browser origins, validates input, normalizes cache keys, bounds upstream requests and filters invalid prices and URLs. Public CORS is **not authentication**. The built-in per-isolate burst limiter is best-effort; configure Cloudflare Rate Limiting/WAF for production, optionally bind a Cloudflare Rate Limiting binding named `RATE_LIMITER` for distributed limits. Test real credentials and quota before enabling live search.

## v3.0.0 — Mobile storefront redesign

The new `assets/storefront.css` design layer replaces the app-like dashboard appearance with an editorial, product-focused shopping interface: warm neutral surfaces, deep green accents, actual catalog imagery, category tiles, a universal Browse screen and a five-item navigation bar (Home, Browse, PC Builder, Saved, Tools). Product browse screens are two-column shelves on phones and scale to desktop. Prices and data provenance remain visible, with the lowest non-stale indicative price highlighted on detail pages. All recommendation, PC building, search, compare, save, finance and import tools are preserved. The header includes the release number to make a stale PWA installation obvious.

## v3.1.0 — Home-screen navigation and motion

- Settings and PC eBay settings use a full-height mobile panel with permanently visible Back and Done actions, independently scrollable content, safe-area padding, keyboard Escape, and focus return.
- About and other sheets share the accessible close header.
- Added short screen transitions, moving navigation selection, hero photo animation, responsive tap feedback, staggered cards and save/compare feedback.
- Settings → Animations can reduce motion; OS reduced motion remains respected. No animation library or additional network dependency.
