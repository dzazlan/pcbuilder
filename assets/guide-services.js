/* =====================================================================
   COLOURS, FINISHES & MATERIALS  (id → {c: colour names, m: materials})
   Only models where the official colours are known are listed.
   ===================================================================== */
const FINISH = {
  // ---- Apple phones ----
  'ip-duo':{c:['Night Sky','Star White'], m:'Mirror-polished Grade 5 titanium frame & hinge cover · Ceramic Shield front and back'},
  ip18pm:{c:['Black','Silver','Glacier','Burgundy'], m:'Aluminium unibody · Ceramic Shield front'},
  ip18p:{c:['Black','Silver','Glacier','Burgundy'], m:'Aluminium unibody · Ceramic Shield front'},
  ipair:{c:['Space Black','Cloud White','Light Gold','Sky Blue'], m:'Titanium frame · Ceramic Shield front and back'},
  ip17:{c:['Black','White','Mist Blue','Sage','Lavender'], m:'Aluminium frame · Ceramic Shield 2 front · glass back'},
  ip17e:{c:['Black','White','Soft Pink'], m:'Aluminium frame · glass back'},
  ip17pm:{c:['Silver','Cosmic Orange','Deep Blue'], m:'Aluminium unibody · Ceramic Shield'},
  ip17p:{c:['Silver','Cosmic Orange','Deep Blue'], m:'Aluminium unibody · Ceramic Shield'},
  ip16:{c:['Black','White','Pink','Teal','Ultramarine'], m:'Aluminium frame · colour-infused glass back'},
  ip16pm:{c:['Black Titanium','White Titanium','Natural Titanium','Desert Titanium'], m:'Titanium frame · textured matte glass back'},
  ip16p:{c:['Black Titanium','White Titanium','Natural Titanium','Desert Titanium'], m:'Titanium frame · textured matte glass back'},
  ip15pm:{c:['Black Titanium','White Titanium','Blue Titanium','Natural Titanium'], m:'Titanium frame · textured matte glass back'},
  ip15p:{c:['Black Titanium','White Titanium','Blue Titanium','Natural Titanium'], m:'Titanium frame · textured matte glass back'},
  ip15:{c:['Black','Blue','Green','Yellow','Pink'], m:'Aluminium frame · colour-infused glass back'},
  ip14pm:{c:['Space Black','Silver','Gold','Deep Purple'], m:'Stainless steel frame · matte glass back'},
  ip14:{c:['Midnight','Starlight','Blue','Purple','Yellow','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  ip13:{c:['Midnight','Starlight','Blue','Pink','Green','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  ip13mini:{c:['Midnight','Starlight','Blue','Pink','Green','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  ip12:{c:['Black','White','Blue','Green','Purple','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  ip11:{c:['Black','White','Green','Yellow','Purple','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  ipse3:{c:['Midnight','Starlight','(PRODUCT)RED'], m:'Aluminium frame · glass back'},
  // ---- Samsung ----
  s26u:{c:['Black','White','Cobalt Violet','Sky Blue','Silver Shadow (online)','Pink Gold (online)'], m:'Armor Aluminum 2 frame · Gorilla Armor 2 front · glass back'},
  s26p:{c:['Black','White','Cobalt Violet','Sky Blue'], m:'Armor Aluminum frame · glass back'},
  s26:{c:['Black','White','Cobalt Violet','Sky Blue'], m:'Armor Aluminum frame · glass back'},
  zfold8:{c:['Cream','Graphite','Lavender','Pistachio'], m:'Armor Aluminum frame · glass cover · flexible inner screen'},
  zflip8:{c:['Graphite','Cream','Pink','Mint (online)'], m:'Armor Aluminum frame · glass back · FlexWindow cover screen'},
  a57:{c:['Awesome Navy','Awesome Grey','Awesome Icyblue','Awesome Lilac'], m:'Metal frame · glass back'},
  a37:{c:['Awesome Lavender','Awesome Charcoal','Awesome Greygreen','Awesome White'], m:'Plastic frame · glass back'},
  s25u:{c:['Titanium Silverblue','Titanium Black','Titanium Whitesilver','Titanium Gray'], m:'Titanium frame · Gorilla Armor 2 front · glass back'},
  s25:{c:['Navy','Icyblue','Mint','Silver Shadow'], m:'Armor Aluminum frame · glass back'},
  s24u:{c:['Titanium Black','Titanium Gray','Titanium Violet','Titanium Yellow'], m:'Titanium frame · Gorilla Armor front · glass back'},
  s24:{c:['Onyx Black','Marble Grey','Cobalt Violet','Amber Yellow'], m:'Armor Aluminum frame · glass back'},
  s23u:{c:['Phantom Black','Cream','Green','Lavender'], m:'Armor Aluminum frame · glass back'},
  s23:{c:['Phantom Black','Cream','Green','Lavender'], m:'Armor Aluminum frame · glass back'},
  s22:{c:['Phantom Black','Phantom White','Green','Pink Gold'], m:'Armor Aluminum frame · glass back'},
  s21:{c:['Phantom Gray','Phantom White','Phantom Violet','Phantom Pink'], m:'Aluminium frame · plastic back'},
  a56:{c:['Awesome Graphite','Awesome Lightgray','Awesome Olive','Awesome Pink'], m:'Metal frame · glass back'},
  a55:{c:['Awesome Navy','Awesome Iceblue','Awesome Lilac','Awesome Lemon'], m:'Metal frame · glass back'},
  a54:{c:['Awesome Graphite','Awesome White','Awesome Violet','Awesome Lime'], m:'Plastic frame · glass back'},
  a35:{c:['Awesome Navy','Awesome Iceblue','Awesome Lilac','Awesome Lemon'], m:'Plastic frame · glass back'},
  a15:{c:['Blue Black','Light Blue','Yellow'], m:'Plastic frame and back'},
  // ---- Google ----
  px11:{c:['Frost','Hibiscus','Pistachio','Obsidian'], m:'Aluminium frame · glass back'},
  px10a:{c:['Lavender','Berry','Obsidian','Fog'], m:'Aluminium frame · matte plastic back'},
  px10p:{c:['Obsidian','Porcelain','Moonstone','Jade'], m:'Aluminium frame · matte glass back'},
  px10:{c:['Obsidian','Frost','Indigo','Limoncello'], m:'Aluminium frame · glass back'},
  px9:{c:['Obsidian','Porcelain','Wintergreen','Peony'], m:'Aluminium frame · glass back'},
  px9a:{c:['Obsidian','Porcelain','Iris','Peony'], m:'Aluminium frame · plastic back'},
  px8:{c:['Obsidian','Hazel','Rose','Mint'], m:'Aluminium frame · glass back'},
  px7:{c:['Obsidian','Snow','Lemongrass'], m:'Aluminium frame · glass back'},
  // ---- others ----
  op15:{c:['Infinite Black','Ultra Violet','Sand Storm'], m:'Aluminium frame'},
  np3:{c:['Black','White'], m:'Aluminium frame · transparent glass back with Glyph Matrix'},
  x15tp:{c:['Black','Grey','Mocha Gold'], m:'Aluminium frame · glass back'},
  // ---- laptops ----
  mba13m5:{c:['Sky Blue','Silver','Starlight','Midnight'], m:'100% recycled aluminium unibody'},
  mba15m5:{c:['Sky Blue','Silver','Starlight','Midnight'], m:'100% recycled aluminium unibody'},
  mbp14m5:{c:['Space Black','Silver'], m:'Aluminium unibody'},
  mbneo:{c:['Silver','Blush','Citrus','Indigo'], m:'Aluminium enclosure'},
  mba13m4:{c:['Sky Blue','Silver','Starlight','Midnight'], m:'Aluminium unibody'},
  mbam2:{c:['Midnight','Starlight','Space Gray','Silver'], m:'Aluminium unibody'},
  mbp14m4p:{c:['Space Black','Silver'], m:'Aluminium unibody'},
  surf7:{c:['Platinum','Dune','Sapphire','Black'], m:'Aluminium'},
  zen14:{c:[], m:'Aluminium lid and base'},
  yoga7x:{c:['Cosmic Blue'], m:'Aluminium'},
  tpe14:{c:['Graphite Black'], m:'Aluminium lid · plastic base'},
  pav15:{c:['Natural Silver'], m:'Plastic with aluminium-look finish'},
  insp15:{c:['Carbon Black','Platinum Silver'], m:'Plastic'},
  vivo15:{c:['Quiet Blue','Cool Silver'], m:'Plastic'},
  aspgo:{c:['Pure Silver'], m:'Plastic'},
  cbplus:{c:['Steel Gray'], m:'Plastic'},
  nitrov:{c:['Obsidian Black'], m:'Plastic'},
  victus15:{c:['Mica Silver','Performance Blue'], m:'Plastic'},
  loq15:{c:['Luna Grey'], m:'Plastic'},
  tufa15:{c:['Mecha Gray','Graphite Black'], m:'Plastic base · metal lid (some versions)'},
  legion5:{c:['Eclipse Black'], m:'Aluminium lid · plastic base'},
  g14:{c:['Eclipse Gray','Platinum White'], m:'CNC aluminium'},
  // ---- cameras ----
  r6m3:{c:['Black'], m:'Magnesium alloy body · weather sealed'},
  a7v:{c:['Black'], m:'Magnesium alloy body · weather sealed'},
  z6iii:{c:['Black'], m:'Magnesium alloy & carbon fibre composite · weather sealed'},
  z5ii:{c:['Black'], m:'Magnesium alloy top and back · weather sealed'},
  a7iv:{c:['Black'], m:'Magnesium alloy body · weather sealed'},
  xt5:{c:['Black','Silver'], m:'Magnesium alloy top and bottom · weather sealed'},
  xt50:{c:['Black','Silver','Charcoal Silver'], m:'Aluminium top plate · plastic body'},
  xm5:{c:['Black','Silver'], m:'Aluminium top plate'},
  a6700:{c:['Black'], m:'Magnesium alloy top and front · weather resistant'},
  zve10ii:{c:['Black','White'], m:'Polycarbonate body'},
  r50:{c:['Black','White'], m:'Polycarbonate body'},
  r10:{c:['Black'], m:'Polycarbonate body'},
  r100:{c:['Black'], m:'Polycarbonate body'},
  z50ii:{c:['Black'], m:'Magnesium alloy top & front cover'},
  x100vi:{c:['Silver','Black'], m:'Aluminium top and bottom plates · weather sealed with adapter'},
  g7x3:{c:['Black','Silver'], m:'Aluminium body'},
  rx100vii:{c:['Black'], m:'Aluminium body'},
  tg7:{c:['Red','Black'], m:'Rugged, waterproof to 15 m, shockproof 2.1 m'},
  pocket3:{c:['Gray'], m:'Plastic body · 3-axis gimbal'},
  oa6:{c:['Black'], m:'Waterproof body, 20 m without case'},
  hero13:{c:['Black'], m:'Rubberised waterproof body, 10 m'},
  oa5p:{c:['Black'], m:'Waterproof body, 20 m without case'},
  x5:{c:['Black'], m:'Waterproof body, 15 m · replaceable lenses'},
  mini5p:{c:['Gray'], m:'Foldable plastic frame, under 250 g'},
  mini4k:{c:['Gray'], m:'Foldable plastic frame, under 249 g'},
  instax12:{c:['Clay White','Blossom Pink','Pastel Blue','Mint Green','Lilac Purple'], m:'Plastic'},
};
const HEX = {black:'#1c1c1e', 'space black':'#1d1d1f', obsidian:'#1f2124', midnight:'#232a35', 'night sky':'#1d2433', onyx:'#2a2a2c', graphite:'#3a3d42', charcoal:'#3b3f45',
  white:'#f5f5f2', 'star white':'#f1efe9', starlight:'#f0e9dc', porcelain:'#efe9df', snow:'#f4f4f2', 'cloud white':'#f4f4f0', cream:'#efe6d2', frost:'#e6ecf2', fog:'#e3e4e1', platinum:'#d9dadc',
  silver:'#d7d8da', 'silver shadow':'#c7c9cc', gray:'#8e9196', grey:'#8e9196', 'space gray':'#7d7e80', 'marble grey':'#b4b4b1', 'luna grey':'#9a9ea3', 'steel gray':'#7f858b', moonstone:'#a7b3bd', glacier:'#cfe3ea',
  blue:'#4f74b8', 'sky blue':'#b8cfe3', 'mist blue':'#a9bfd8', 'deep blue':'#24375a', 'cobalt violet':'#5c4f9a', navy:'#253655', icyblue:'#c8dcec', iceblue:'#c8dcec', indigo:'#3c4b8c', sapphire:'#2d4f86', 'ponder blue':'#2c3e66', 'cosmic blue':'#2a3a5e', 'quiet blue':'#43577a', 'performance blue':'#2b4a77', 'pastel blue':'#a9cbe8', ultramarine:'#4a55d6', teal:'#5fa9a5',
  green:'#7aa58a', sage:'#a8b79a', mint:'#bfe3cf', pistachio:'#c5d9a6', jade:'#8fbfa9', wintergreen:'#6f9e86', olive:'#777a4d', lemongrass:'#d2d98a', greygreen:'#98a497', lime:'#d6e97b', 'mint green':'#bfe3cf',
  pink:'#f1c6cf', 'soft pink':'#f2d3d6', rose:'#e8b8b5', peony:'#e7aebd', blush:'#f0cfc9', 'pink gold':'#e9c3b3', 'blossom pink':'#f3c4d0', berry:'#a9455f', hibiscus:'#c94f6d', burgundy:'#6d2333',
  purple:'#b9a6d6', lavender:'#c9bfe6', lilac:'#cdb9e3', violet:'#8a6fc0', 'deep purple':'#5b4b6e', iris:'#7f8ad1', 'lilac purple':'#c3a9e0', 'ultra violet':'#5a3d9a',
  red:'#c8102e', '(product)red':'#c8102e', orange:'#f08a3a', 'cosmic orange':'#ee7d32', yellow:'#f2dc7a', 'amber yellow':'#e8c76a', lemon:'#f1e58a', limoncello:'#efe08a', citrus:'#e8df6e',
  gold:'#e8d2a6', 'light gold':'#ead9b8', 'mocha gold':'#b49a7c', 'desert titanium':'#c7ae94', 'natural titanium':'#bdb6ab', 'black titanium':'#3a3a3a', 'white titanium':'#ecebe8', 'blue titanium':'#4b5768',
  hazel:'#8f8a7b', 'sand storm':'#c9b79c', dune:'#c9b8a0', 'clay white':'#efe6dc', 'eclipse gray':'#5b5f66', 'platinum white':'#e7e8ea', 'jasper gray':'#62676d', 'mica silver':'#c5c8cc', 'natural silver':'#cfd1d3',
  'carbon black':'#2b2d30', 'platinum silver':'#cdd0d3', 'cool silver':'#c4c8cc', 'pure silver':'#c8cbce', 'obsidian black':'#202225', 'mecha gray':'#5e6166', 'graphite black':'#2c2e31', 'eclipse black':'#1f2023', 'charcoal silver':'#7d8086'};
function colorHex(name){
  const n = name.toLowerCase().replace(/\s*\((online)\)/,'').replace(/^awesome |^phantom |^titanium /,'').trim();
  if(HEX[n]) return HEX[n];
  const full = name.toLowerCase().replace(/\s*\((online)\)/,'').trim(); if(HEX[full]) return HEX[full];
  for(const k of Object.keys(HEX).sort((a,b)=>b.length-a.length)) if(n.includes(k)) return HEX[k];
  return '#9aa0a6';
}
function finishBlock(p){
  const f = FINISH[p.id]; if(!f) return '';
  return `<h2>${f.c.length?'Colours & materials':'Materials'}</h2><div class="card pad">
    ${f.c.length?`<div class="swatches">${f.c.map(c=>`<div class="sw"><i style="background:${colorHex(c)}"></i><span>${esc(c)}</span></div>`).join('')}</div>`:''}
    <div class="small" style="margin-top:${f.c.length?12:0}px"><b>Build:</b> ${esc(f.m)}</div>
    <div class="tiny mute" style="margin-top:6px">Colours sold in Malé shops and on iBay may be limited. Colour availability varies by country and seller.</div></div>`;
}

function dots(p){ const f = FINISH[p.id]; if(!f || !f.c.length) return ''; return `<div class="dots">${f.c.slice(0,6).map(c=>`<i title="${esc(c)}" style="background:${colorHex(c)}"></i>`).join('')}${f.c.length>6?'<span>+</span>':''}</div>`; }

/* Product photos found by image search for models without a GSMArena press image (kind:id → URL). */
const IMG = {"laptop:mba13m5":"https://i.ebayimg.com/images/g/U2kAAeSwM6Fq9Sld/s-l960.jpg","laptop:mba15m5":"https://m.media-amazon.com/images/G/01/apple/MacBook_Air_M5_Product_Page_L__en-US_02._CB786089967_.jpg","laptop:mbp14m5":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/72e06682-72ec-40f7-a67a-c296665589f7.jpg;maxHeight=1920;maxWidth=900?format=webp","laptop:mbneo":"https://www.apple.com/v/macbook-neo/b/images/overview/highlights/highlights_colors_endframe__c5rr2wp9mp0m_large.jpg","laptop:mba13m4":"https://media.karousell.com/media/photos/products/2026/12/5/apple_macbook_air_13_m4_16gb25_1796453287_40d93bdc_progressive.jpg","laptop:mbam2":"https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/macbookair-og-202402?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1707414684423","laptop:mbp14m4p":"https://i.ebayimg.com/images/g/nNUAAeSwjwxrDIck/s-l1600.png","laptop:surf7":"https://addin.co.th/wp-content/uploads/2024/09/microsoft-surface-laptop7-13in-black-002.jpg","laptop:zen14":"https://www.asus.com/media/global/SKU/90NB14W1-M000F0/asf9ignnxfjb4kfu.jpg","laptop:yoga7x":"https://www.notebookcheck.net/fileadmin/Notebooks/News/_nc5/lenovo-yoga-slim-7x-gen-11-14.png","laptop:ideasl5":"https://p3-ofp.static.pub/ShareResource/na/subseries/gallery/lenovo-ideapad-slim-5i-ultra-g11-14inch-sea-salt-01.png?width=584&height=584","laptop:tpe14":"https://images-cdn.ubuy.co.in/6748c4107910763e9e6101ad-lenovo-thinkpad-e14-amd-g6-amd-ryzen-5.jpg","laptop:pav15":"https://kaas.hpcloud.hp.com/PROD/v2/renderbinary/7406157/7424190/con-win-nb-p-felicette-23c1-pavilion-15-eh3000-specifications/con-nb-felicette-23c1-pavilion-15-eh3000-product-image","laptop:insp15":"https://i5.walmartimages.com/seo/Dell-Inspiron-15-Laptop-15-6-Touchscreen-Intel-Core-i5-1334U-32GB-1TB_1d3af1e1-328d-415b-b080-dee20a249058.501814f4ea6951c6a8c328ab3e47a3af.jpeg","laptop:vivo15":"https://m.media-amazon.com/images/I/71C-Yi26fZL._AC_SL1500_.jpg","laptop:aspgo":"https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:100/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop_acer_aspire_go_15_ai_ag15-52p-52wt_-_3_1_1_1.png","laptop:cbplus":"https://img.ricardostatic.ch/images/00774ebc-b3bf-4a2f-990b-ec1ebdaa0ef3/t_1800x1350/acer-chromebook-plus-514-laptop-grau","laptop:nitrov":"https://i5.walmartimages.com/seo/acer-Nitro-V-15-6-FHD-144Hz-Gaming-Laptop-Intel-Core-i5-13420H-2-1GHz-NVIDIA-GeForce-RTX-4050-Backlit-Copilot-64GB-RAM-DDR5-2TB-SSD-Windows-11-Home-B_1552f7cf-73e9-4ceb-bbca-5ad66740b0bd.3c5dcf637f413ce07173451bf06726f5.jpeg","laptop:victus15":"https://i5.walmartimages.com/seo/HP-Victus-Gaming-Laptop-15-6-FHD-IPS-144Hz-Intel-8-core-i5-13420H-i7-12650H-16GB-DDR4-1TB-SSD-GeForce-RTX-4050-6GB-Backlit-Type-C-B-O-Fast-Charge-Win_af5b8659-266f-4f33-811b-d65e204bdc8e.66e1e3c61ca07f4e240b0e4c90383f82.jpeg?odnHeight=640&odnWidth=640&odnBg=FFFFFF","laptop:loq15":"https://cdn.idealo.com/folder/Product/214478/7/214478736/s11_produktbild_max_1/lenovo-loq-15-83jg00ffnt.jpg","laptop:tufa15":"https://images.prom.ua/7952281751_w640_h640_noutbuk-asus-tuf.jpg","laptop:legion5":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5ea12511-2fef-4da0-ac41-817363d64711.jpg;maxHeight=1920;maxWidth=900?format=webp","laptop:g14":"https://image.ceneostatic.pl/data/products/203321396/3c89b7cd-6688-462f-bb3b-d1c69655b4b9_i-laptop-asus-rog-zephyrus-g14-gu405ar-14-ultra9-32gb-1tb-win11-gu405arsy065wx.jpg","camera:r6m3":"https://petapixel.com/assets/uploads/2026/08/canon-eos-r6-mark-iii-1.jpg","camera:a7v":"https://cdn.thepcenthusiast.com/wp-content/uploads/2025/12/sony-a7-v-with-28-70mm-lens-980x551.jpg","camera:z6iii":"https://used-lens.com/images/masters/nikon-z6-iii-2.jpg","camera:z5ii":"https://nikonrumors.com/wp-content/uploads/2025/04/Nikon-Z5II-full-frame-camera.webp","camera:a7iv":"https://images.tcdn.com.br/img/img_prod/757873/sony_alpha_a7_iv_kit_2870mm_cmera_mirrorless_ful_1_20251213235426_5e220aab4e6e.jpg","camera:xt5":"https://havecamerawilltravel.com/wp-content/uploads/2023/03/fujifilm-x-t5-mirrorless-camera-02.jpg","camera:xt50":"https://fujifilm-x.b-cdn.net/wp-content/uploads/2024/04/X-T50_front_16-50_silver-1-2.jpg?width=2400","camera:xm5":"https://asset.fujifilm.com/www/jp/files/2024-10/23a8e43dedf0d6ea91ec4e896317e65c/thum_01.jpg","camera:a6700":"https://cdn.cvp.com/images/products/altimage/20-10-20231697799661sony-alpha-a6700-aps-c-camera-body.jpg","camera:zve10ii":"https://www.dailycameranews.com/wp-content/uploads/2024/09/sony-zv-e10-ii-and-16-50mm.webp","camera:r50":"https://i1.adis.ws/i/canon/5812C029_EOS-R50_03/canon-eos-r50-mirrorless-camera-white-and-rf-s-18-45mm-f4-5-6-3-is-stm-lens-product-front-view-with-lens?w=1500&bg=gray95","camera:r10":"https://i1.adis.ws/i/canon/5331C030_EOS-R10_01-1?w=940&bg=rgb(245,246,246)&fmt=webp&qlt=100&sm=aspect&aspect=1:1","camera:r100":"https://img.ricardostatic.ch/images/8119a0bd-6617-48c6-8fce-5aaa63564e80/t_1800x1350/canon-eos-r100-241mp-systemkamera-full-hd-video-wifi-cmos","camera:z50ii":"https://static.salidzini.lv/img/b2/d0/360/95856318227/nikon_mirrorless_camera_z_50_ii_18_14.webp","camera:x100vi":"https://media.karousell.com/media/photos/products/2026/12/6/fujifilm_x100vi_1796516087_1c046ccc_progressive.jpg","camera:g7x3":"https://media.karousell.com/media/photos/products/2026/12/6/canon_powershot_g7x_mark_iii_d_1796572727_7f8dcc74_progressive.jpg","camera:rx100vii":"https://d1ncau8tqf99kp.cloudfront.net/converted/74968_original_local_1200x1050_v3_converted.webp","camera:tg7":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6db455d7-b512-42f8-9a73-22edba172847.jpg;maxHeight=1920;maxWidth=900?format=webp","camera:pocket3":"https://megadron.pl/hpeciai/474e45e41f8915c6255e9111271f3fa5/eng_pl_DJI-Osmo-Pocket-3-Standard-Combo-28574_1.webp","camera:oa6":"https://m.media-amazon.com/images/I/71ezZy16ZML._AC_SL1500_.jpg","camera:hero13":"https://sm.pcmag.com/t/pcmag_au/review/g/gopro-hero/gopro-hero13-black_y2bf.3840.jpg","camera:oa5p":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6594/6594717_rd.jpg","camera:x5":"https://fdn.gsmarena.com/imgroot/news/25/04/insta360-x5-camera-announcement/inline/gsmarena_0006.jpg","camera:mini5p":"https://cdn.mos.cms.futurecdn.net/oHUrqXi8N5XSpECYTge32E.jpg","camera:mini4k":"https://i.ebayimg.com/images/g/89oAAeSwxIFrE4It/s-l960.jpg","camera:instax12":"https://fruitpunch.ai/shots/fujifilm-instax-mini-12/r1201-1.jpg","tablet:ipad11":"https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/122240-ipad-a16.png","tablet:xpad7":"https://m.media-amazon.com/images/I/71BC1ZbVGJL._AC_SL1500_.jpg","watch:fr265":"https://static.swappa.com/media/product/garmin-forerunner-265/garmin-forerunner-265-01.png","watch:venu3":"https://res.garmin.com/zh_TW/products/010-02784-20/g/VENU3-1-VENU3-D.jpg","watch:bal2":"https://amazfit.hk/cdn/shop/files/balance2_2.png?v=1750923745&width=1200","watch:band10":"https://images.price.tools/images/xiaomi-smart-band-10-pro-amoled-l-hfETVnF74.jpg","audio:app3":"https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/airpods-pro-3-hero.png","audio:ap5":"https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-5-select-202609?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1787009771095","audio:wf5":"https://media.karousell.com/media/photos/products/2026/12/5/sony_wf1000xm5_wireless_noise__1796481806_b18d4c27_progressive.jpg","audio:qceb2":"https://assets.bosecreative.com/transform/748133e2-103d-4a50-b3ac-3251678a9292/Bose_QuietComfort_Ultra_Earbuds_2nd_Gen_White_Smoke_04?io=transform:fit,height:1000,width:1000&quality=95","audio:buds4p":"https://images.samsung.com/is/image/samsung/assets/jp/explore/information/vgp-award-2026/galaxy_buds4_pro_black_001_front_720x540.png?$720_N_PNG$","audio:buds4":"https://image-us.samsung.com/us/wearables/galaxy-buds4/images/gallery/20260223/SCOMMRCL-167-Buds4_01_v2.jpg?$product-details-jpg$","audio:ear3":"https://m.media-amazon.com/images/I/81gFoTgkCFL._AC_SL1500_.jpg","audio:lib4nc":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6ba3b4d0-a7ff-4dae-ba5f-e55044190c56.jpg;maxHeight=1920;maxWidth=900?format=webp","audio:wh6":"https://media.karousell.com/media/photos/products/2026/12/6/sony_wh1000xm6_wireless_noise__1796552121_80eba80f","audio:qcu":"https://media.karousell.com/media/photos/products/2026/12/6/bose_quietcomfort_ultra_headph_1796549018_624db17b_progressive.jpg","audio:apmax":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/701f9bd5-32f6-4fbb-ac3d-b977df167b74.jpg;maxHeight=1920;maxWidth=900?format=webp","audio:flip7":"https://www.macobserver.com/wp-content/uploads/2026/11/jbl-flip-7-deal-99.webp","audio:charge6":"https://uk.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwce59fdc4/JBL_Charge_6_SKU_Box_Image_Funky_Red.png?sw=1605&sh=1605","console:ps5":"https://media.karousell.com/media/photos/products/2026/12/4/sony_playstation_5_disc_editio_1796401620_ee6c2615.jpg","console:ps5pro":"https://media.karousell.com/media/photos/products/2026/12/6/sony_playstation_5_pro_console_1796529555_6eff2f3f.jpg","console:xsx":"https://static1.howtogeekimages.com/wordpress/wp-content/uploads/2024/10/xbox-series-x-white.jpg","console:xss":"https://media.gamestop.com/i/gamestop/xbox-series-s-1?w=640&fmt=auto","console:sw2":"https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/07/nintendo-switch-2-1.jpg","console:swoled":"https://dimensiva.com/wp-content/uploads/edd/2022/12/nintendo-switch-oled-console-by-nintendo.jpg","phone:reno13":"https://image.oppo.com/content/dam/oppo/common/mkt/v2-2/reno13-series/specs/reno13-5g/white-blue.png","phone:rl14pp":"https://image01.realme.net/general/20250113/1736759264945718f81b7d5084e58bc27a3113fcb4041.png?width=1440&height=1440&size=550047","phone:rn14":"https://techdenbd.com/uploads/variants/1796492839_xiaomi-redmi-note-14-5g-v2.webp","console:deck":"https://i5.walmartimages.com/seo/Valve-Steam-Deck-OLED-512GB-7-4-1280-x-800px-Handheld-Gaming-Console-16GB-RAM-512GB-SSD-90Hz-Steam-OS-3-0-with-5-in-1-Accessory-Kit_da66e1db-7fc6-4f61-a0cc-cf61c2c0c6fe.06306db9e80ec78a502abc6b56621303.jpeg","laptop:omen16":"https://www.hp.com/content/dam/sites/omen/worldwide/laptops/2023-omen-16-intel/ImageMain2x.png","audio:cmfb2":"https://images.versus.io/objects/cmf-buds-2.front.master2x.1745032637819.webp","audio:beatssp":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6501/6501017cv14d.jpg;maxHeight=1920;maxWidth=900?format=webp","audio:ch720":"https://d1ncau8tqf99kp.cloudfront.net/converted/110696_original_local_1200x1050_v3_converted.webp","console:swlite":"https://www.nintendo.co.za/cdn/shop/products/Nintendo_Switch_Lite._1024x1006.png?v=1754915824","audio:wh5":"https://d1ncau8tqf99kp.cloudfront.net/converted/103364_original_local_1200x1050_v3_converted.webp","audio:clip5":"https://m.media-amazon.com/images/I/71YZaKqBhoL._AC_.jpg","watch:fr965":"https://img.catalog.hdblog.it/gJ4sV3tYt0Flg2B7ULY4Qnlk3FiObi_A9eHmm6eI84Q/rs:fill::/q:85/czM6Ly9jYXRhbG9nL3NtYXJ0d2F0Y2hlcy9nYXJtaW4tZm9yZXJ1bm5lci05NjUtNzEuanBn.webp","console:allyx":"https://dlcdnwebimgs.asus.com/gain/BEEE4F75-C6D0-4696-B487-81ACCDAE571B","console:ally":"https://i5.walmartimages.com/seo/ROG-Xbox-Ally-2025-RC73YA-XB-ALLY-Z2A-16_d62cf435-01d6-4d08-aaf0-b7b21a48a07e.6d6154701ebe3a591bc608eac2f80228.jpeg","console:ps5d":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/aabaa9c2-9e4f-4e03-b147-8d857bc35644.jpg","watch:band9":"https://images.versus.io/objects/xiaomi-smart-band-9.front.variety.1721660103604.jpg","watch:inst3":"https://m.media-amazon.com/images/I/717-iF9VkFL._AC_SL1500_.jpg","watch:aw11":"https://lamanzanamordida.net/app/uploads-lamanzanamordida.net/2025/09/Apple-Watch-Series-11.jpg","camera:xs20":"https://www.fujifilm-x.com/products-cameras-static/x-s20/assets/images/top/dwga_battery_img_01.jpg","camera:r8":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/aecce93e-439c-4e74-8b9c-56e5528edbaa.jpg;maxHeight=1920;maxWidth=900?format=webp","tablet:ipad9":"https://img.bobshop.co.za/f_auto,c_fit,w_900,h_900,d_notfound.png/user/5188312/iPad-9th-Gen-Space-Grey-1_hlmZ0LcL7.jpg","watch:pw3":"https://static.swappa.com/media/listing/LANB22901/ePpMeVuE.jpg","camera:zv1ii":"https://alphashooters.b-cdn.net/wp-content/uploads/2023/05/Sony-ZV-1-II-Front-No-LCD.jpg","camera:z30":"https://pxlmag.com/db/images/cameras/gallery/fullsize/Nikon-Z30/Nikon-Z30-side-3.jpg","camera:zf":"https://www.bhphotovideo.com/images/images2500x2500/nikon_1772_zf_mirrorless_camera_with_1788064.jpg","camera:r7":"https://www.bhphotovideo.com/images/fb/canon_eos_r7_mirrorless_camera_1708099.jpg","audio:go4":"https://uk.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw1cede57c/JBL_GO_4_3_4_LEFT_BLACK_48178_x1.png?sw=680&sh=680","laptop:strixg16":"https://ardes.bg/uploads/original/asus-g615-rog-strix-g16-2025-626118.jpg","laptop:idea3":"https://laptoping.com/specs/wp-content/uploads/2023/05/Lenovo-IdeaPad-Slim-3-15ABR8-AMD-15.6-Laptop-768x709.jpg","tablet:ipad10":"https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111840_sp884-ipad-10gen-960.png","audio:flip6":"https://i5.walmartimages.com/seo/Open-Box-JBL-Flip-6-Blue-Portable-Bluetooth-Speaker_2dd13223-4c5b-42b4-a5ab-4739a02824e9.673a62d9c54b389b59d40967ff9a6545.jpeg","camera:a6400":"https://m.media-amazon.com/images/I/71zs+RZUggL._AC_SL1500_.jpg","console:ps4p":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6290/6290575_rd.jpg","audio:ap4anc":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1aff1130-49de-4f84-b199-adcd2b953965.jpg;maxHeight=1920;maxWidth=900?format=webp","audio:eara":"https://m.media-amazon.com/images/I/71oK0nwUZML._AC_SL1500_.jpg","console:quest3":"https://helios-i.mashable.com/imagery/articles/03Fvcayergf1IlWmthlO1qV/hero-image.fill.size_1248x702.v1795866044.jpg","audio:ap4":"https://i5.walmartimages.com/asr/a6ccdb5e-e1e3-4e45-a35c-42311d258b6a.37cdfda2aecaf7e67d07eefe5dea84c1.png","laptop:xps13":"https://www.notebookcheck.net/fileadmin/Notebooks/Dell/XPS_13_9345/xps139345feature.jpg","audio:buds3p":"https://m.media-amazon.com/images/I/61Mv3cWzZeL._AC_SL1500_.jpg","laptop:swiftgo":"https://i5.walmartimages.com/seo/acer-Swift-Go-14-Laptop-14-Touch-Intel-Arc-Graphics-Intel-Core-Ultra-7-Processor-155H-16GB-LPDDR5-1TB-NVMe-SSD-M-2-Backlit-Keyboard-Fingerprint-Thund_fbdfcfbb-f85d-4176-86b9-882faa39357a.97d977a68b41f7a26fe67d8d50839293.jpeg","watch:awse2":"https://i5.walmartimages.com/asr/7a2cc23e-c6e7-496c-baa8-d0b73e2fcc21.666ceae778a7e3bfd8f772eb05c5ab79.jpeg","camera:instax41":"https://www.instax.com.au/wp-content/uploads/sites/3/2025/03/hero-mini-41-black.png","camera:hero12":"https://spec.ufirst.jp/og/action-cameras/gopro-hero12-black.png","audio:buds3fe":"https://www.amanstores.com/_next/image/?url=https:%2F%2Fmarketplace.amanstores.com%2Fmedia%2Fcatalog%2Fproduct%2F%2F4%2F7%2F47551149_ELHS_1_1.jpg&w=1080&q=75","audio:app2":"https://www.apple.com/newsroom/images/2023/09/apple-introduces-new-airpods-pro-2nd-generation/article/Apple-AirPods-Pro-2nd-generation-USB-C-connection-230912_inline.jpg.large.jpg","camera:mini4p":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6558/6558797_sd.jpg","audio:wf4":"https://musictech.com/wp-content/uploads/2021/10/Sony-WF-1000XM4-Credit-Sony-5@1400x1050.jpg","laptop:mbp16m4p":"https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Pro_16_2024_M4_Pro/IMG_7593.JPG","laptop:hp15":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/27f2549b-b99a-4cdc-9406-763a9b7132bc.jpg;maxHeight=1920;maxWidth=900?format=webp","audio:beatsfp":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6397/6397398_rd.jpg","camera:d250":"https://i1.adis.ws/i/canon/3454C006_EOS-250D-BLACK-%2B-18-55-S_01?w=940&bg=rgb(245,246,246)&fmt=webp&qlt=100&sm=aspect&aspect=1:1","laptop:mba15m4":"https://www.notebookcheck.net/fileadmin/_processed_/d/1/csm_mba_15_m4_case_06_d2412c23a3.jpg","camera:x4":"https://www.scan.co.uk/images/products/xlarge/3607178-xl-b.jpg","laptop:mbp14m3":"https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Pro_14_2023_M3/IMG_1034.JPG","watch:rw5":"https://m.media-amazon.com/images/I/71oZUqgYR1L._AC_SL1500_.jpg","tablet:tabs9fe":"https://images.samsung.com/is/image/samsung/assets/ae/tablets/galaxy-tab-s9-fe/buy/TabS9FE_KV_MO_720x720.jpg?imbypass=true","laptop:envyx360":"https://5.imimg.com/data5/SELLER/Default/2026/11/664318916/TU/SX/RF/273812346/envy-x360-14fc0105tu-hp-laptop-1000x1000.jpg","audio:ap3":"https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MME73?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=1632861342000","watch:fit4":"https://consumer.huawei.com/dam/content/dam/huawei-cbg-site/common/mkt/pdp/wearables/watch-fit4/images/kv/huawei-watch-fit4-kv.jpg","camera:a7c2":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6559/6559777_rd.jpg","console:quest3s":"https://pisces.bbystatic.com/image2/BestBuy_US/images/products/8e0917a8-a30f-4a72-b034-032d7f437da1.jpg","console:sw1":"https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/en_US/products/hardware/nintendo-switch-red-blue/110478-nintendo-switch-neon-blue-neon-red-front-screen-on-1200x675","laptop:mbam1":"https://smextech.com/wp-content/uploads/2023/04/2020-11-16-074520097.jpg"};

/* =====================================================================
   COMING SOON — expected new models (rumours / reports, not confirmed)
   Shown only when the expected window starts within 4 months.
   ===================================================================== */
const UPCOMING = [
  {n:'Galaxy S27 series (S27, S27+, S27 Pro, S27 Ultra)', from:'2027-01-20', to:'2027-03-10', kind:'phone', replaces:['s26','s26p','s26u','s25','s25u'],
   note:'Leaks point to a January or February Unpacked, with stores about two weeks later. Samsung hasn\'t confirmed a date.'},
  {n:'iPhone 18, iPhone 18e and iPhone Air 2', from:'2027-02-15', to:'2027-04-15', kind:'phone', replaces:['ip17','ip17e','ipair','ip16'],
   note:'Reported for spring 2027 (February to April). Apple hasn\'t confirmed it.'},
  {n:'Pixel 11a', from:'2027-02-20', to:'2027-04-30', kind:'phone', replaces:['px10a','px9a'],
   note:'Google\'s A-series usually arrives in spring; leaks suggest around March.'},
  {n:'Galaxy A58 and A38', from:'2027-03-01', to:'2027-04-15', kind:'phone', replaces:['a57','a37','a56','a55'],
   note:'Based on Samsung\'s usual March timing for the A5x and A3x phones.'},
  {n:'MacBook Air (M6) and MacBook Neo 2', from:'2027-02-15', to:'2027-04-15', kind:'laptop', replaces:['mba13m5','mba15m5','mbneo','mba13m4'],
   note:'Reports point to a spring 2027 refresh with the M6 chip and the same design.'},
  {n:'iPad Pro (M6) and a new entry iPad', from:'2027-02-15', to:'2027-05-01', kind:'tablet', replaces:['ipadpro11','ipad11'],
   note:'Reported for early 2027 alongside the new iPhones and Macs.'},
];
const MONTH = 30.44*24*3600*1000;
function soonFor(kind, id){
  const now = Date.now();
  return UPCOMING.find(u => u.kind===kind && u.replaces.includes(id) && new Date(u.from) - now <= 4*MONTH && new Date(u.to) - now > -0.5*MONTH) || null;
}
function soonWhen(u){
  const now = Date.now(), a = Math.max(0, Math.round((new Date(u.from)-now)/MONTH)), b = Math.max(1, Math.round((new Date(u.to)-now)/MONTH));
  const f = d => new Date(d).toLocaleDateString('en-GB',{month:'short', year:'numeric'});
  return {range: a===b ? `about ${a} month${a===1?'':'s'}` : `${a}–${b} months`, dates: `${f(u.from)} – ${f(u.to)}`};
}
function soonNote(kind, id){
  const u = soonFor(kind, id); if(!u) return '';
  const w = soonWhen(u);
  return `<div class="note warn" style="margin-top:12px">⏳ <b>Thinking of waiting?</b> ${esc(u.n)}: expected in ${w.range} (${w.dates}). ${esc(u.note)} Older models usually drop in price once the new one is out.</div>`;
}
function comingSoonStrip(kind){
  const now = Date.now();
  const list = UPCOMING.filter(u => u.kind===kind && new Date(u.from)-now <= 4*MONTH && new Date(u.to)-now > -0.5*MONTH);
  if(!list.length) return '';
  return `<div class="card pad" style="margin:14px 0"><h3>⏳ Coming in the next few months</h3>
    ${list.map(u=>{ const w=soonWhen(u); return `<div class="small" style="padding:6px 0;border-top:1px solid var(--line)"><b>${esc(u.n)}</b> · <span class="mute">${w.range} (${w.dates})</span></div>`; }).join('')}
    <div class="tiny mute" style="margin-top:6px">Based on reports and leaks, not confirmed dates. If you can wait, new launches usually push older prices down.</div></div>`;
}

/* Real spec sheets for phones: chip, RAM (GB), base storage (GB), main camera (MP), battery (mAh).
   Only models whose specs are well documented; anything missing links to a full spec page instead. */
const SPECS = {
  ip17pm:['A19 Pro',12,256,48], ip17p:['A19 Pro',12,256,48], ip17:['A19',8,256,48], ipair:['A19 Pro',12,256,48],
  ip16pm:['A18 Pro',8,256,48,4685], ip16p:['A18 Pro',8,128,48,3582], ip16pl:['A18',8,128,48,4674], ip16:['A18',8,128,48,3561], ip16e:['A18',8,128,48,4005],
  ip15pm:['A17 Pro',8,256,48,4441], ip15p:['A17 Pro',8,128,48,3274], ip15pl:['A16 Bionic',6,128,48,4383], ip15:['A16 Bionic',6,128,48,3349],
  ip14pm:['A16 Bionic',6,128,48,4323], ip14p:['A16 Bionic',6,128,48,3200], ip14pl:['A15 Bionic',6,128,12,4325], ip14:['A15 Bionic',6,128,12,3279],
  ip13pm:['A15 Bionic',6,128,12,4352], ip13p:['A15 Bionic',6,128,12,3095], ip13:['A15 Bionic',4,128,12,3240], ip13mini:['A15 Bionic',4,128,12,2438],
  ip12pm:['A14 Bionic',6,128,12,3687], ip12p:['A14 Bionic',6,128,12,2815], ip12:['A14 Bionic',4,64,12,2815],
  ip11pm:['A13 Bionic',4,64,12,3969], ip11:['A13 Bionic',4,64,12,3110], ipse3:['A15 Bionic',4,64,12,2018], ipxr:['A12 Bionic',3,64,12,2942],
  s25u:['Snapdragon 8 Elite',12,256,200,5000], s25p:['Snapdragon 8 Elite',12,256,50,4900], s25:['Snapdragon 8 Elite',12,128,50,4000], s25e:['Snapdragon 8 Elite',12,256,200,3900], s25fe:['Exynos 2400',8,128,50,4900],
  s24u:['Snapdragon 8 Gen 3',12,256,200,5000], s24p:['Exynos 2400',12,256,50,4900], s24:['Exynos 2400',8,128,50,4000], s24fe:['Exynos 2400e',8,128,50,4700],
  s23u:['Snapdragon 8 Gen 2',8,256,200,5000], s23:['Snapdragon 8 Gen 2',8,128,50,3900], s23fe:['Exynos 2200',8,128,50,4500],
  s22u:['Exynos 2200',8,128,108,5000], s22:['Exynos 2200',8,128,50,3700], s21:['Exynos 2100',8,128,12,4000],
  zfold7:['Snapdragon 8 Elite',12,256,200,4400], zflip7:['Exynos 2500',12,256,50,4300], zfold6:['Snapdragon 8 Gen 3',12,256,50,4400], zflip6:['Snapdragon 8 Gen 3',12,256,50,4000],
  a56:['Exynos 1580',8,128,50,5000], a55:['Exynos 1480',8,128,50,5000], a54:['Exynos 1380',8,128,50,5000], a36:['Snapdragon 6 Gen 3',8,128,50,5000],
  a35:['Exynos 1380',8,128,50,5000], a26:['Exynos 1380',6,128,50,5000], a25:['Exynos 1280',6,128,50,5000], a16:['Exynos 1330',4,128,50,5000], a15:['Helio G99',4,128,50,5000],
  px10pxl:['Tensor G5',16,256,50,5200], px10p:['Tensor G5',16,128,50,4870], px10:['Tensor G5',12,128,48,4970],
  px9pxl:['Tensor G4',16,128,50,5060], px9p:['Tensor G4',16,128,50,4700], px9:['Tensor G4',12,128,50,4700], px9a:['Tensor G4',8,128,48,5100],
  px8p:['Tensor G3',12,128,50,5050], px8:['Tensor G3',8,128,50,4575], px8a:['Tensor G3',8,128,64,4492], px7:['Tensor G2',8,128,50,4355], px7a:['Tensor G2',8,128,64,4385],
  x15u:['Snapdragon 8 Elite',16,512,50,5410], x15tp:['Dimensity 9400+',12,256,50,5500], x15t:['Dimensity 8400 Ultra',12,256,50,5500],
  pocof7p:['Snapdragon 8 Gen 3',12,256,50,6000], pocox7p:['Dimensity 8400 Ultra',8,256,50,6000],
  rn14p:['Dimensity 7300 Ultra',8,256,200,5110], rn14:['Helio G99 Ultra',6,128,108,5500], r14c:['Helio G81 Ultra',4,128,50,5160], rn13:['Snapdragon 685',6,128,108,5000], rn12:['Snapdragon 685',4,128,50,5000],
  op13:['Snapdragon 8 Elite',12,256,50,6000], op13r:['Snapdragon 8 Gen 3',12,256,50,6000], nord5:['Snapdragon 8s Gen 3',8,256,50,6800],
  np3:['Snapdragon 8s Gen 4',12,256,50,5150], np3a:['Snapdragon 7s Gen 3',8,128,50,5000],
  reno13:['Dimensity 8350',12,256,50,5600], v50:['Snapdragon 7 Gen 3',8,256,50,6000], mag7p:['Snapdragon 8 Elite',12,512,50,5270],
  hon400:['Snapdragon 7 Gen 3',12,256,200,5300], rl14pp:['Snapdragon 7s Gen 3',8,256,50,6000], gt7:['Dimensity 9400+',12,256,50,7000],
};
const specOf = id => { const s = SPECS[id]; return s ? {chip:s[0], ram:s[1], store:s[2], cam:s[3], batt:s[4]} : null; };
/* storage options and rough official price steps (USD) relative to the base model */
function storageTiers(p){
  const s = specOf(p.id), base = s?.store || (p.b==='Apple' ? 128 : 128);
  if(p.fold && p.b==='Apple') return [{gb:256,d:0},{gb:512,d:200},{gb:1024,d:400}];
  const tiers = [base, base*2, base*4].filter(g=>g<=1024);
  if(p.b==='Apple' && /Pro|Air/.test(p.n) && base>=256 && !tiers.includes(1024)) tiers.push(1024);
  const step = p.b==='Apple' ? (g,i)=> i===0?0 : base>=256 ? [0,200,400,600][i] : [0,100,300,500][i] : (g,i)=> i===0?0 : i===1?60:180;
  return tiers.slice(0, p.usd || p.launch>500 ? 4 : 2).map((gb,i)=>({gb, d:step(gb,i)}));
}
const gbLabel = g => g>=1024 ? (g/1024)+'TB' : g+'GB';

/* =====================================================================
   UI KIT — icons, global search, product cards, local shop comparison
   ===================================================================== */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  laptop:'<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  camera:'<path d="M14.5 4h-5L7.5 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5z"/><circle cx="12" cy="13" r="3.5"/>',
  tablet:'<rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M11 18h2"/>',
  watch:'<circle cx="12" cy="12" r="6"/><path d="M12 10v2l1.5 1"/><path d="m16.1 7.5-.6-3.8A2 2 0 0 0 13.5 2h-3a2 2 0 0 0-2 1.7l-.6 3.8m0 9 .6 3.8a2 2 0 0 0 2 1.7h3a2 2 0 0 0 2-1.7l.6-3.8"/>',
  audio:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  console:'<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15.3A3 3 0 0 0 5 18.5c1 0 1.9-.5 2.4-1.3L8.5 16h7l1.1 1.2c.6.8 1.4 1.3 2.4 1.3a3 3 0 0 0 3-3.2l-.7-6.7A4 4 0 0 0 17.3 5z"/>',
  monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  scale:'<path d="m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1z"/><path d="m2 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  chev:'<path d="m9 18 6-6-6-6"/>', chevL:'<path d="m15 18-6-6 6-6"/>', arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  battery:'<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2M6 10.5v3M9.5 10.5v3"/>',
  zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7h2A5.6 5.6 0 0 0 22 11c0-5-4.5-9-10-9z"/>',
  shield:'<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  store:'<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9h18v1.5a2.5 2.5 0 0 1-4.5 1.5 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 3 10.5z"/><path d="M5 12.5V20h14v-7.5M10 20v-4h4v4"/>',
  cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 3h2.5l2.7 12.4a2 2 0 0 0 2 1.6h9.5a2 2 0 0 0 2-1.5L22 8H5.1"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18.5h.01M12 18.5h.01M16 18.5h.01"/>',
  cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  coins:'<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
  wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
  sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 3v4M21 5h-4M5 17v4M7 19H3"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  bank:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  alert:'<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4M12 17h.01"/>',
  tag:'<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
  down:'<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
  share:'<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
  cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-2.8 0L6 21"/>',
  video:'<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  gauge:'<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  bag:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/>',
  shrink:'<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>',
  help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
  plug:'<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
  shuffle:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
  gem:'<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M2 9h20M12 22 8 9l3-6M12 22l4-13-3-6"/>',
  tv:'<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
  grad:'<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  speaker:'<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M12 6h.01"/>',
  dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  pencil:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5A5 5 0 1 0 7.5 11.5c.8.8 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
  chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',
  sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  thumbsUp:'<path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>',
  thumbsDown:'<path d="M17 14V2M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z"/>',
  ext:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  fire:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.4.3 1.6 1.4 2.9 2.5 2.9z"/>',
};
const ic = (n, cls='') => ICONS[n] ? `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>` : '';
const CAT_IC = {phone:'phone', phones:'phone', laptop:'laptop', laptops:'laptop', camera:'camera', tablet:'tablet', watch:'watch', audio:'audio', console:'console', pc:'monitor'};

/* emoji in older templates → line icons (quiz keeps its fun emoji) */
const EMOJI_IC = {'⚖':'scale','🔋':'battery','📸':'camera','📲':'phone','🎒':'bag','🏬':'store','🎮':'console','🛡':'shield','⚡':'zap','🎨':'palette','📱':'phone','🌐':'globe','🛒':'cart','💻':'laptop','💳':'card','🧮':'calc','🤏':'shrink','💸':'cash','⌚':'watch','💰':'wallet','💵':'cash','🛠':'wrench','💼':'briefcase','📷':'camera','🖥':'monitor','🎲':'dice','✨':'sparkles','📚':'book','🔎':'search','🔍':'search','🚁':'plane','🤷':'help','🎬':'video','🔌':'plug','🎧':'audio','🔀':'shuffle','⏳':'hourglass','★':'star','☆':'star','🌙':'moon','🍿':'tv','🍎':'phone','🪙':'coins','💎':'gem','🤳':'user','🖼':'image','🆕':'tag','📺':'tv','🤝':'users','🔁':'refresh','👍':'thumbsUp','👎':'thumbsDown','⭐':'star','☀':'sun','🏦':'bank','🤖':'phone','✈':'plane','♻':'refresh','💬':'msg','✏':'pencil','⚠':'alert','💡':'bulb','📊':'chart','🎓':'grad','🎥':'video','🧳':'briefcase','🏃':'dumbbell','🎵':'music','🎼':'music','🏋':'dumbbell','🔊':'speaker','🏠':'home','❓':'help','📤':'share','🔥':'fire','🚀':'zap','🧠':'cpu','📶':'signal','✅':'check','🟢':'check','➕':'plus','📵':'x','📢':'msg','🕹':'console','🪟':'monitor','🛋':'home','🐷':'wallet','🎉':'sparkles','🔰':'shield','🌅':'sun','🛩':'plane','📔':'tablet','🐢':'hourglass','🌀':'refresh','🧼':'sparkles','☕':'clock','📖':'book','📓':'book','🛍':'bag','🧑‍💻':'laptop','👨‍💻':'laptop','👩‍💻':'laptop','🧑‍🎓':'grad','👨‍👩‍👧':'users','👨‍👩‍👧‍👦':'users','🤝‍':'users'};
const EMOJI_RE = new RegExp('(' + Object.keys(EMOJI_IC).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|') + ')[\\uFE0F\\u200D]*', 'gu');
function iconize(root){
  if(!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){
    const p = n.parentElement; if(!p || p.closest('.keepemoji,script,style,textarea,input,select,option')) return NodeFilter.FILTER_REJECT;
    EMOJI_RE.lastIndex = 0; return EMOJI_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }});
  const nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const span = document.createElement('span');
    span.innerHTML = esc(n.nodeValue).replace(EMOJI_RE, (m, e)=> ic(EMOJI_IC[e]) || m).replace(/^\s+/, s=>s.replace(/ /g,'&nbsp;'));
    // drop the space right after a leading icon so spacing comes from CSS gap
    n.replaceWith(...span.childNodes);
  });
  root.querySelectorAll('select option').forEach(o=>{ const t=o.textContent.replace(EMOJI_RE,'').trim(); if(t!==o.textContent) o.textContent=t; });
}

/* ---------- catalogue helpers ---------- */
const KIND_NAME = k => k==='phone'?'Phones':k==='laptop'?'Laptops':CATS[k]?.n||k;
const KIND_ONE = k => k==='phone'?'phone':k==='laptop'?'laptop':CATS[k]?.one||k;
const KIND_TAB = k => k==='phone'?'phones':k==='laptop'?'laptops':k;
function allProducts(){
  if(allProducts.c) return allProducts.c;
  return allProducts.c = [...PHONES.map(p=>({p,kind:'phone'})), ...LAPTOPS.map(p=>({p,kind:'laptop'})), ...ITEMS.map(p=>({p,kind:p.cat}))];
}
function specLine(p, kind){
  if(kind==='phone') return [`${p.scr}" ${p.hz>=120?p.hz+'Hz':'60Hz'}`, p.fold?'Foldable':null, `${p.chg}W charging`, `updates to ${p.upd}`].filter(Boolean).join(' · ');
  if(kind==='laptop') return [({mac:'macOS',win:'Windows',chrome:'ChromeOS'})[p.os], `${p.ram}GB RAM`, p.ssd>=1000?`${p.ssd/1000}TB`:`${p.ssd}GB`, `${p.scr}"`, `${p.kg} kg`].join(' · ');
  return Object.values(p.specs||{}).slice(0,3).join(' · ');
}
/* the three price views of a product: listed (iBay, real) vs estimates */
function prices(p, kind){
  const i=ib(kind,p.id), e=eb(kind,p.id);
  let u=usedUsd(p,kind);
  const gb=kind==='phone'?storOf(kind,p.id):null;
  const tiers=gb?storageTiers(p):[], base=tiers[0]?.gb, d=tiers.find(t=>t.gb===gb)?.d||0;
  if(d && u && p.launch) u=u*(p.launch+d)/p.launch;
  const variant=!!gb && gb!==base;
  const local=(x,lab)=>x?{v:x.med,n:x.n,low:x.low,kind:'listed',lab,at:i.at,stale:i.stale}:null;
  const imported=(x,lab)=>x?{v:landedTot(x.med),n:x.n,low:landedTot(x.low),kind:'listed',lab,top:x.top,at:e.at,stale:e.stale}:null;
  const estNew=p.usd ? {v:landed(p.usd+d,kind),kind:'est',lab:'Official price estimate'} : null;
  // Historical data does not identify storage tiers reliably. Do not reuse it for a selected non-base variant.
  const r={
    local:local(variant?i?.st?.[gb]:i?.new,'iBay new'),
    localUsed:variant?null:local(i?.used,'iBay used'),
    official:estNew,
    ebayNew:variant?null:imported(e?.new,'eBay new'),
    used:(!variant&&imported(e?.used,'eBay used')) || (u?{v:landed(u,kind),kind:'est',lab:'Used import estimate'}:null)
  };
  r.imp=r.ebayNew||r.official;
  const all=[r.local,r.localUsed,r.imp,r.used].filter(Boolean);
  r.lowest=all.reduce((a,b)=>!a||b.v<a.v?b:a,null);
  r.newBest=[r.local,r.imp].filter(Boolean).reduce((a,b)=>!a||b.v<a.v?b:a,null);
  return r;
}
const isSaved = (kind,id) => G.watch.some(x=>x.kind===kind && x.id===id);
function dealBadge(p, kind){
  const r = prices(p, kind);
  if(soonFor(kind, p.id)) return `<span class="badge2 w">${ic('hourglass')} New model soon</span>`;
  if(r.local && r.imp && !r.local.stale && !r.imp.stale){
    if(r.local.v <= r.imp.v*1.02) return `<span class="badge2">${ic('star')} Best local deal</span>`;
    if(r.imp.v < r.local.v*0.9) return `<span class="badge2 t">${ic('check')} Good import value</span>`;
  }
  if(!r.imp && r.used && !r.local && !r.used.stale) return `<span class="badge2 t">${ic('refresh')} Used only</span>`;
  return '';
}

/* product row card used by every Browse page */
function gridCard(p, kind){
  const r=prices(p,kind),on=cmpArr(kind).includes(p.id),sv=isSaved(kind,p.id);
  const loc=r.local||r.localUsed,imp=r.imp||r.used;
  const priceRow=(x,lab)=>`<div class="browse-price"><div><span>${lab}</span><small>${x?esc(priceProvenance(x)):'No price'}</small></div><strong>${x?mvr(x.v):'—'}</strong></div>`;
  return `<article class="prow shop-product ${on?'sel':''}" data-g="open" data-k="${kind}" data-v="${p.id}">
    <div class="product-photo">${imgTag(p,kind)}<button class="product-save ${sv?'active':''}" data-g="twatch" data-k="${kind}" data-v="${p.id}" aria-pressed="${sv}" aria-label="${sv?'Remove saved':'Save'} ${esc(p.n)}">${ic('heart')}</button></div>
    <div class="product-content"><div class="product-meta">${esc(p.b)} · ${p.y}</div><h3>${esc(p.n)}</h3><p class="product-spec">${esc(specLine(p,kind))}</p>${dots(p)}
    <div class="browse-prices">${priceRow(loc,loc===r.localUsed&&loc?'Local used':'Malé')}${priceRow(imp,imp===r.used&&imp?'Used import':'Import')}</div>
    <div class="product-actions"><button class="product-compare ${on?'active':''}" data-g="tcmp" data-k="${kind}" data-v="${p.id}" aria-pressed="${on}">${ic(on?'check':'scale')} ${on?'Selected':'Compare'}</button><span class="product-open">${ic('chev')}</span></div></div></article>`;
}
function miniCard(p, kind){
  const r = prices(p, kind), x = r.newBest || r.lowest;
  return `<div class="mini" data-g="open" data-k="${kind}" data-v="${p.id}"><div class="im">${imgTag(p,kind)}</div><b>${esc(p.n)}</b>
    <div class="p">${x?mvr(x.v):'—'}<small>${x?(esc(x.lab)+' · '+esc(priceProvenance(x))):'price unknown'}</small></div></div>`;
}

/* browse filters shared by all categories */
const PRICE_BANDS = [['all','Any price',0,1e12],['u5','Under 5k',0,5000],['5-10','5k–10k',5000,10000],['10-20','10k–20k',10000,20000],['20+','20k+',20000,1e12]];
const SPEC_FLT = {
  phone:[['120','120Hz screen',p=>p.hz>=120],['fast','45W+ charging',p=>p.chg>=45],['fold','Foldable',p=>p.fold],['long','Updates 5+ yrs',p=>p.upd-YEAR>=5],['new','Sold new',p=>!!p.usd]],
  laptop:[['16','16GB+ RAM',p=>p.ram>=16],['game','Gaming GPU',p=>p.gpu>=60],['light','Under 1.4 kg',p=>p.kg<1.4],['bat','12h+ battery',p=>p.hrs>=12],['new','Sold new',p=>!!p.usd]],
};
const bestPriceV = (p,kind) => { const r=prices(p,kind); return (r.newBest||r.lowest)?.v ?? null; };
function browseShell(kind, st, ph, brands, count, opts, subs=[]){
  st.pb = st.pb||'all'; st.sf = st.sf||[];
  const nAct = (st.fb&&st.fb!=='All'?1:0) + (st.pb!=='all'?1:0) + st.sf.length + (st.sub&&st.sub!=='All'?1:0);
  return `<input class="search" id="bq_${kind}" type="search" placeholder="${ph}" value="${esc(st.q||'')}" autocomplete="off" enterkeyhint="search">
    ${subs.length>1?`<div class="flt" aria-label="Type">${['All',...subs].map(s=>`<button class="chip ${(st.sub||'All')===s?'on':''}" data-g="csub" data-k="${kind}" data-v="${esc(s)}">${s==='All'?'All types':esc(s)}</button>`).join('')}</div>`:''}
    <div class="flt" aria-label="Brand">${brands.map(b=>`<button class="chip ${st.fb===b?'on':''}" data-g="fb" data-k="${kind}" data-v="${esc(b)}">${b==='All'?'All brands':esc(b)}</button>`).join('')}</div>
    <div class="flt" aria-label="Price">${PRICE_BANDS.map(([v,t])=>`<button class="chip ${st.pb===v?'on':''}" data-g="fpb" data-k="${kind}" data-v="${v}">${t}</button>`).join('')}</div>
    ${SPEC_FLT[kind]?`<div class="flt" aria-label="Features">${SPEC_FLT[kind].map(([v,t])=>`<button class="chip ${st.sf.includes(v)?'on':''}" data-g="fsf" data-k="${kind}" data-v="${v}">${st.sf.includes(v)?ic('check')+' ':''}${t}</button>`).join('')}</div>`:''}
    <div class="toolbar"><span class="small mute grow"><b style="color:var(--text)">${count}</b> found${nAct?` · ${nAct} filter${nAct>1?'s':''} <button class="btn link sm" style="min-height:0;padding:0 4px" data-g="fclear" data-k="${kind}">Clear</button>`:''}</span>
      <select id="sort_${kind}" aria-label="Sort">${opts.map(([v,t])=>`<option value="${v}" ${st.sort===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
}
/* search within a category: exact → typo-tolerant → ignore the brand/type filter, with a note saying which */
function searchList(all, q, st, pick, kind){
  const run = (m, usePick) => applyFilters(all.filter(p=>(!q || m(p,q)) && (!usePick || pick(p))), kind, st);
  if(!q) return {list:run(matchQ,true), note:''};
  let list = run(matchQ, true); if(list.length) return {list, note:''};
  list = run(fuzzyQ, true); if(list.length) return {list, note:`<div class="note info" style="margin:0 0 10px">${ic('sparkles')} No exact match for "${esc(q)}", showing close matches.</div>`};
  const filtered = (st.fb&&st.fb!=='All') || (st.sub&&st.sub!=='All');
  if(filtered){ list = run(matchQ,false); if(!list.length) list = run(fuzzyQ,false);
    if(list.length) return {list, note:`<div class="note info" style="margin:0 0 10px">${ic('info')} Nothing for "${esc(q)}" in ${esc(st.fb!=='All'?st.fb:st.sub)}, so showing all brands. <button class="btn link sm" style="min-height:0;padding:0 4px" data-g="fb" data-k="${kind}" data-v="All">Clear brand</button></div>`}; }
  return {list:[], note:''};
}
const webRow = q => `<div class="card list" style="margin-top:12px"><div class="item" data-g="weblookup" data-v="${esc(q)}"><div class="em">${ic('globe')}</div><div><b>Not what you're after? Look up "${esc(q)}" online</b><span>Details from Wikipedia${liveApi()?' and live iBay / eBay prices':', plus iBay and eBay searches'}</span></div><div class="arr">${ic('chev')}</div></div></div>`;
function browseEmpty(kind, q){
  if(q) return `<div class="card empty" style="grid-column:1/-1"><div class="ei">${ic('search')}</div><b>"${esc(q)}" isn't in the guide yet</b><div class="small" style="margin-top:4px">Look it up online for details and prices, or clear your filters.</div>
    <div class="wrapflex" style="justify-content:center;margin-top:12px"><button class="btn sm pri" data-g="weblookup" data-v="${esc(q)}">${ic('globe')} Look it up online</button><button class="btn sm" data-g="fclear" data-k="${kind}">Clear search & filters</button></div></div>`;
  return `<div class="card empty" style="grid-column:1/-1"><div class="ei">${ic('search')}</div><b>Nothing matches</b><div class="small" style="margin-top:4px">${q?`Try fewer words, e.g. "s24" or "16 pro", or `:'Try '}removing a filter.</div><button class="btn sm" style="margin-top:10px" data-g="fclear" data-k="${kind}">Clear search & filters</button></div>`;
}
function applyFilters(list, kind, st){
  const band = PRICE_BANDS.find(b=>b[0]===(st.pb||'all'));
  if(band && band[0]!=='all') list = list.filter(p=>{ const v=bestPriceV(p,kind); return v!=null && v>=band[2] && v<band[3]; });
  (st.sf||[]).forEach(f=>{ const d=(SPEC_FLT[kind]||[]).find(x=>x[0]===f); if(d) list = list.filter(d[2]); });
  return list;
}

/* ---------- recently viewed ---------- */
function addRecent(kind, id){
  G.recent = (G.recent||[]).filter(r=>!(r.kind===kind && r.id===id));
  G.recent.unshift({kind,id}); G.recent = G.recent.slice(0,12);
}

/* ---------- global search ---------- */
const TOOLS = [
  {k:'upgrade', t:'Upgrade my phone', d:'What you gain, and what changes if you switch', i:'refresh', g:'upgrade', w:'upgrade trade old phone switch'},
  {k:'calc', t:'Import cost calculator', d:'eBay / Amazon price + shipping + GST', i:'calc', g:'calc', w:'import customs duty gst shipping ebay amazon calculator tax'},
  {k:'shops', t:'Compare local shops', d:'iBay listings, official stores and eBay', i:'store', g:'nav', v:'shops', w:'shop shops local male ibay store where buy cheapest'},
  {k:'resale', t:"What's my device worth?", d:'Resale value from iBay used listings', i:'coins', g:'nav', v:'resale', w:'sell resale worth value old trade'},
  {k:'plans', t:'Saving plans', d:'Save up and pay in full', i:'wallet', g:'nav', v:'plans', w:'save saving plan goal budget'},
  {k:'dir', t:'Shops & service centres', d:'Verified shops and repair centres', i:'pin', g:'nav', v:'directory', w:'repair service centre center shop address warranty'},
  {k:'quiz', t:'Buying quiz', d:'Find your phone, laptop or camera', i:'dice', g:'nav', v:'quiz', w:'quiz help choose recommend find'},
  {k:'pc', t:'Gaming PC builder', d:'Build a PC from eBay parts', i:'monitor', g:'nav', v:'pc', w:'pc gaming build desktop computer parts gpu'},
  {k:'tips', t:'Buying used safely', d:'Checklist for eBay and Marketplace', i:'shield', g:'tips', w:'used safe scam checklist second hand'},
];
function searchAll(q, max=30){
  if(!qNorm(q)) return [];
  let f = allProducts().filter(x=>matchQ(x.p,q)); if(!f.length) f = allProducts().filter(x=>fuzzyQ(x.p,q));
  return f.sort((a,b)=>(b.p.y*12+(b.p.m||6))-(a.p.y*12+(a.p.m||6))).slice(0,max);
}
function openSearch(initial=''){
  document.querySelector('.sov')?.remove();
  const d = document.createElement('div'); d.className='sov'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Search');
  d.innerHTML = `<div class="bar"><button class="iconbtn" data-x aria-label="Close search">${ic('chevL')}</button><input class="search" id="gq" type="search" placeholder="Search phones, laptops, cameras…" autocomplete="off" enterkeyhint="search" value="${esc(initial)}"></div><div class="res" id="gres"></div>`;
  document.body.appendChild(d); dialogAccess(d,'Search products');
  const inp = d.querySelector('#gq'), res = d.querySelector('#gres');
  let sel = 0, last = [];
  const hl = (s, q) => { const t = qNorm(q).split(' ').filter(x=>x.length>1); let o = esc(s); t.forEach(w=>{ o = o.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'); }); return o; };
  const draw = () => {
    const q = inp.value; sel = 0;
    if(!qNorm(q)){
      const rq = (G.recentQ||[]);
      const rv = (G.recent||[]).map(r=>({p:getItem(r.kind,r.id),kind:r.kind})).filter(x=>x.p).slice(0,6);
      last = rv;
      res.innerHTML = `${rq.length?`<div class="grp">Recent searches</div><div class="wrapflex">${rq.map(s=>`<button class="chip" data-rq="${esc(s)}">${ic('clock')} ${esc(s)}</button>`).join('')}</div>`:''}
        ${rv.length?`<div class="grp">Recently viewed</div>${rv.map(row).join('')}`:''}
        <div class="grp">Browse</div>${['phone','laptop','camera','tablet','watch','audio','console'].map(k=>`<div class="it" data-nav="${KIND_TAB(k)}"><div class="em">${ic(CAT_IC[k])}</div><div class="w"><b>${KIND_NAME(k)}</b><span>${(k==='phone'?PHONES:k==='laptop'?LAPTOPS:catItems(k)).length} models</span></div>${ic('chev')}</div>`).join('')}
        <div class="grp">Buying tools</div>${TOOLS.map(toolRow).join('')}`;
      return;
    }
    const found = searchAll(q, 40); last = found;
    const disc = (DISC||[]).map((x,i)=>({x,i})).filter(o=>qNorm(q).split(' ').every(w=>qNorm(o.x.t).replace(/ /g,'').includes(w)));
    const tools = TOOLS.filter(t=>qNorm(q).split(' ').every(w=>(t.t+' '+t.w).toLowerCase().includes(w)));
    const groups = {}; found.forEach(x=>(groups[x.kind]=groups[x.kind]||[]).push(x));
    res.innerHTML = (tools.length?`<div class="grp">Tools</div>${tools.map(toolRow).join('')}`:'') +
      (disc.length?`<div class="grp">New to the guide · not in guide yet</div>${disc.slice(0,5).map(o=>`<div class="it" data-disc="${o.i}"><div class="im">${o.x.img?`<img src="${esc(o.x.img)}" alt="" referrerpolicy="no-referrer">`:ic(CAT_IC[o.x.kind])}</div><div class="w"><b>${esc(o.x.t)}</b><span>${KIND_ONE(o.x.kind)} · ${o.x.y}</span></div>${ic('chev')}</div>`).join('')}`:'') +
      (found.length || disc.length ? Object.entries(groups).map(([k,arr])=>`<div class="grp">${KIND_NAME(k)} · ${arr.length}</div>${arr.slice(0,8).map(x=>row(x,q)).join('')}`).join('')
        : `<div class="empty" style="padding-bottom:8px"><div class="ei">${ic('search')}</div><b>"${esc(q)}" isn't in the guide</b><div class="small" style="margin-top:4px">Look it up online below, or try fewer words.</div></div>`)
      + `<div class="grp">${found.length?'Not what you want?':'Look it up'}</div><div class="it" data-web="${esc(q)}"><div class="em">${ic('globe')}</div><div class="w"><b>Look up "${esc(q)}" online</b><span>Details from Wikipedia${liveApi()?', live iBay and eBay prices':', plus iBay and eBay searches'}</span></div>${ic('chev')}</div>`;
    res.querySelector('.it[data-k]')?.classList.add('on');
  };
  const row = (x, q='') => { const r = prices(x.p, x.kind), v = (r.newBest||r.lowest);
    return `<div class="it" data-k="${x.kind}" data-v="${x.p.id}"><div class="im">${imgTag(x.p,x.kind)}</div><div class="w"><b>${hl(x.p.n,q)}</b><span>${esc(x.p.b)} · ${KIND_ONE(x.kind)} · ${x.p.y}</span></div><div style="text-align:right;font-weight:800;font-size:14px;white-space:nowrap">${v?mvr(v.v):''}<div class="tiny mute" style="font-weight:500">${v?(v.kind==='listed'?'listed':'estimate'):''}</div></div></div>`; };
  const toolRow = t => `<div class="it" data-tool="${t.k}"><div class="em">${ic(t.i)}</div><div class="w"><b>${t.t}</b><span>${t.d}</span></div>${ic('chev')}</div>`;
  const remember = () => { const q = inp.value.trim(); if(q.length<2) return; G.recentQ = [q, ...(G.recentQ||[]).filter(s=>s.toLowerCase()!==q.toLowerCase())].slice(0,6); gsave(); };
  const close = () => { d.remove(); };
  const openItem = (k, v) => { remember(); close(); addRecent(k, v); G.detail={kind:k,id:v}; G.calc=null; gsave(); route(); window.scrollTo({top:0}); };
  inp.addEventListener('input', draw);
  inp.addEventListener('keydown', e=>{
    const items = [...res.querySelectorAll('.it[data-k]')];
    if(e.key==='Escape') close();
    if(e.key==='ArrowDown' || e.key==='ArrowUp'){ e.preventDefault(); if(!items.length) return; sel = (sel + (e.key==='ArrowDown'?1:-1) + items.length) % items.length; items.forEach((x,i)=>x.classList.toggle('on', i===sel)); items[sel].scrollIntoView({block:'nearest'}); }
    if(e.key==='Enter'){ const it = items[sel]; if(it) openItem(it.dataset.k, it.dataset.v); else { const w=res.querySelector('[data-web]'); if(w) w.click(); } }
  });
  d.addEventListener('click', e=>{
    if(e.target.closest('[data-x]')) return close();
    const rq = e.target.closest('[data-rq]'); if(rq){ inp.value = rq.dataset.rq; draw(); inp.focus(); return; }
    const it = e.target.closest('.it'); if(!it) return;
    if(it.dataset.disc){ remember(); close(); openDisc(+it.dataset.disc); return; }
    if(it.dataset.web){ remember(); close(); G.webFrom={tab:G.tab, detail:G.detail}; G.web={q:it.dataset.web}; G.tab='web'; G.detail=null; gsave(); route(); window.scrollTo({top:0}); return; }
    if(it.dataset.k) return openItem(it.dataset.k, it.dataset.v);
    if(it.dataset.nav){ close(); nav(it.dataset.nav); return; }
    if(it.dataset.tool){ remember(); const t = TOOLS.find(x=>x.k===it.dataset.tool); close(); const fake = document.createElement('div'); fake.dataset.g = t.g; if(t.v) fake.dataset.v = t.v; onG(fake); }
  });
  draw(); iconize(res); setTimeout(()=>inp.focus(), 30);
}

/* ---------- local shop comparison ---------- */
function viewShops(){
  const sh = G.shops = G.shops || {kind:null, id:null, q:''};
  const p = sh.id && getItem(sh.kind, sh.id);
  if(!p){
    const pop = allProducts().filter(x=>ib(x.kind,x.p.id)?.new).sort((a,b)=>ib(b.kind,b.p.id).new.n - ib(a.kind,a.p.id).new.n).slice(0,8);
    return `<button class="back" data-g="nav" data-v="home">${ic('chevL')} Home</button>
    <h1>Compare local shops</h1>
    <p class="lead">Pick a product to see Malé asking prices on iBay next to the official store and eBay, with the asking prices and estimates shown separately.</p>
    <input class="search" id="shq" placeholder="Search any product, e.g. iPhone 17, PS5, MacBook Air" value="${esc(sh.q)}" autocomplete="off">
    <div class="card list" id="shres">${shopsResults(sh.q)}</div>
    ${!qNorm(sh.q) && pop.length ? `<div class="sechead"><h2>Most listed in Malé</h2></div><div class="hscroll">${pop.map(x=>`<div class="mini" data-g="shoppick" data-k="${x.kind}" data-v="${x.p.id}"><div class="im">${imgTag(x.p,x.kind)}</div><b>${esc(x.p.n)}</b><div class="p">${ib(x.kind,x.p.id).new.n} listings<small>on iBay</small></div></div>`).join('')}</div>` : ''}
    ${IBAY?`<div class="tiny mute">iBay prices collected ${new Date(IBAY.updated).toLocaleDateString()} from the first page of results.</div>`:`<div class="note warn">iBay prices haven't loaded, so only estimates and shop links are shown.</div>`}`;
  }
  const kind = sh.kind, q = p.n.replace(/\s*\(.*?\)\s*/g,' ').trim(), r = prices(p, kind), i = ib(kind, p.id);
  const off = kind==='phone' ? (OFFICIAL[p.b] || gsearch(p.b+' official store')) : kind==='laptop' ? (OFFICIAL_LAPTOP[p.b] || gsearch(p.b+' official store')) : (p.off || CAT_OFFICIAL[p.b] || gsearch(p.b+' official store'));
  const upd = i?.at ? new Date(i.at).toLocaleDateString() : 'date unknown';
  const rows = [];
  if(r.local) rows.push({x:r.local, n:'iBay Malé · new', icn:'store', d:`Median of ${r.local.n} listing${r.local.n>1?'s':''}, lowest ${mvr(r.local.low)} · updated ${upd}`, w:'Local seller; ask about warranty', href:ibay(q,kind,p.sub), go:'See listings'});
  if(r.localUsed) rows.push({x:r.localUsed, n:'iBay Malé · used', icn:'refresh', d:`Median of ${r.localUsed.n} listing${r.localUsed.n>1?'s':''}, lowest ${mvr(r.localUsed.low)} · updated ${upd}`, w:'Usually no warranty', href:ibay(q,kind,p.sub), go:'See listings'});
  if(r.imp) rows.push({x:r.imp, n:r.imp.lab, icn:'globe', d:priceProvenance(r.imp), w:'Maker warranty may not cover the Maldives', href:r.imp.kind==='listed'?r.imp.top[0].u:off, go:r.imp.kind==='listed'?'Open listing':'Official site'});
  const ebU = eb(kind, p.id)?.used;
  if(r.used && ebU && r.used.kind==='listed') rows.push({x:{v:landedTot(ebU.top[0].p+ebU.top[0].s), kind:'listed'}, n:'eBay used · cheapest', icn:'cart', d:`${usd(ebU.top[0].p)} + ${usd(ebU.top[0].s)} shipping to the Maldives + 8% GST · ${ebU.n} listing${ebU.n>1?'s':''} · ${esc(priceProvenance(r.used))}`, w:esc(ebU.top[0].t), href:ebU.top[0].u, go:'Open listing'});
  else if(r.used) rows.push({x:r.used, n:'eBay used, delivered', icn:'cart', d:`Typical used price ≈ ${usd(usedUsd(p,kind))} + shipping + GST`, w:'Seller returns only', href:kind==='phone'||kind==='laptop'?ebayLink(q+(kind==='phone'?' unlocked':''),'used',kind):`https://www.ebay.com/sch/i.html?${new URLSearchParams({_nkw:q,LH_ItemCondition:'3000'})}`, go:'eBay'});
  reportsFor(kind, p.id).filter(x=>!x.mine).slice(0,3).forEach(x=>rows.push({x:{v:x.p, kind:'rep'}, n:x.where, icn:x.shop?'store':'user', d:`${x.cond==='used'?'Used':'New'} · reported ${new Date(x.d).toLocaleDateString()}`, w:x.shop?'Posted by the shop':'Reported by a shopper', href:gsearch(x.where+' Maldives'), go:'Find shop'}));
  rows.sort((a,b)=>a.x.v-b.x.v);
  const links = [
    ...(['phone','tablet','watch','audio'].includes(kind) ? [['Dhiraagu','signal',gsearch('site:dhiraagu.com.mv '+q)],['Ooredoo','signal',gsearch('site:ooredoo.mv '+q)]] : []),
    ['Other Malé shops','store',gsearch(q+' price Maldives MVR')], ['Facebook Marketplace','users',fbm(q)],
  ];
  const lowNew = [r.local, r.imp].filter(x=>x&&!x.stale).sort((a,b)=>a.v-b.v)[0];
  return `<button class="back" data-g="shopclear">${ic('chevL')} Pick another product</button>
  <div class="card pad row" style="margin:6px 0 14px;gap:14px"><div style="width:64px;height:76px;display:grid;place-items:center;flex:none">${imgTag(p,kind)}</div>
    <div style="flex:1;min-width:0"><div class="tiny mute">${esc(p.b)} · ${KIND_ONE(kind)} · ${p.y}</div><b style="font-size:18px">${esc(p.n)}</b>
    ${lowNew?`<div class="small" style="margin-top:2px">Lowest indicative new: <b>${mvr(lowNew.v)}</b> <span class="tag ${lowNew.kind==='listed'?'ver':'est'}" style="margin:0">${lowNew.kind==='listed'?'listed':'estimate'}</span></div>`:''}</div>
    <button class="btn sm" data-g="open" data-k="${kind}" data-v="${p.id}">Details</button></div>
  <div class="sechead" style="margin-top:6px"><h2>Prices we have</h2><span class="tiny mute">cheapest first</span></div>
  ${rows.length ? `<div class="card">${rows.map((o,ix)=>`<div class="shoprow ${ix===0&&rows.length>1?'low':''}"><div class="em">${ic(o.icn)}</div>
      <div class="w"><b>${esc(o.n)} ${ix===0&&rows.length>1?`<span class="tag good" style="margin:0 0 0 4px">Lowest displayed</span>`:''}</b><span>${o.d}</span><span style="display:block">${o.w}</span></div>
      <div class="p">${mvr(o.x.v)}<span class="tag ${o.x.kind==='est'?'est':'ver'}" style="margin:2px 0 0;display:block;text-align:center">${o.x.kind==='listed'?'Listed':o.x.kind==='rep'?'Reported':'Estimate'}</span><a href="${o.href}" target="_blank" rel="noopener">${o.go} ↗</a></div></div>`).join('')}</div>`
    : `<div class="card empty"><div class="ei">${ic('info')}</div>No price data for this model yet. Use the shop links below.</div>`}
  ${!r.local && !r.localUsed ? `<div class="note info">No iBay listings matched this model when prices were last collected${upd?` (${upd})`:''}. Shops may still have it, so check the links below.</div>`:''}
  <div class="sechead"><h2>Check other sellers</h2></div>
  <div class="card list">${links.map(([n,icn,h])=>`<a class="item" href="${h}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="em">${ic(icn)}</div><div><b>${n}</b><span>Opens a search for "${esc(q)}". We don't have their prices.</span></div><div class="arr">${ic('ext')}</div></a>`).join('')}</div>
  ${listingsBlock(kind, p.id)}
  ${reportsBlock(kind, p)}
  ${creditSnippet(lowNew?.v || r.lowest?.v)}
  <div class="tiny mute" style="margin-top:12px">"Listed" = real asking prices on iBay (median of the first page of results), not confirmed sale prices. "Estimate" = official US price or typical eBay price converted at MVR ${G.rate}/$ with shipping and GST.</div>`;
}
function shopsResults(q){
  if(!qNorm(q)) return `<div class="empty small">Start typing to find a product.</div>`;
  const f = searchAll(q, 12);
  return f.map(x=>{ const i=ib(x.kind,x.p.id); return `<div class="item" data-g="shoppick" data-k="${x.kind}" data-v="${x.p.id}"><div style="width:40px;height:48px;display:grid;place-items:center;flex:none">${imgTag(x.p,x.kind)}</div><div><b>${esc(x.p.n)}</b><span>${KIND_ONE(x.kind)} · ${i?.new?`${i.new.n} new on iBay`:i?.used?`${i.used.n} used on iBay`:'no iBay listings'}</span></div><div class="arr">${ic('chev')}</div></div>`; }).join('')
    || `<div class="empty small">No match. Try fewer words.</div>`;
}

/* ---------- compare: shared price rows + plain-language summary ---------- */
function cmpPriceRows(kind){
  return [
    ['grp','Prices'],
    ['Malé (iBay, new)', p=>{ const x=prices(p,kind).local; return x?`${mvr(x.v)}<div class="tiny mute">${esc(priceProvenance(x))} · ${x.n}</div>`:'<span class="mute">—</span>'; }, p=>{ const x=prices(p,kind).local; return x?-x.v:null; }],
    ['Import, new', p=>{ const x=prices(p,kind).imp; return x?`${mvr(x.v)}<div class="tiny mute">${esc(priceProvenance(x))}</div>`:'<span class="mute">Not sold new</span>'; }, p=>{ const x=prices(p,kind).imp; return x?-x.v:null; }],
    ['eBay used', p=>{ const x=prices(p,kind).used; return x?`${mvr(x.v)}<div class="tiny mute">${esc(priceProvenance(x))}</div>`:'—'; }, p=>{ const x=prices(p,kind).used; return x?-x.v:null; }],
  ];
}
function cmpTable(kind, items, rows){
  return `<div class="card pad" style="padding-top:6px"><div class="cmpwrap"><table class="cmp"><tbody>${rows.map(r=>{
    if(r[0]==='grp') return `<tr class="grp"><th colspan="${items.length+1}">${r[1]}</th></tr>`;
    const [h,f,sc] = r; const vals = sc?items.map(sc):[]; const ok = vals.filter(v=>v!=null); const best = sc && ok.length>1 ? Math.max(...ok) : null;
    const allSame = sc && ok.length>1 && ok.every(v=>v===ok[0]);
    return `<tr><th>${h}</th>${items.map((p,i)=>`<td class="${best!=null && !allSame && vals[i]===best?'win':''}">${f(p)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div></div>`;
}
function cmpHeads(kind, items, addAct){
  const cols = Math.min(3, items.length + (items.length<3?1:0));
  return `<div class="cmpheads" style="grid-template-columns:repeat(${cols},1fr)">${items.map(p=>`<div class="ch" data-g="open" data-k="${kind}" data-v="${p.id}"><button class="x" data-g="tcmp" data-k="${kind}" data-v="${p.id}" aria-label="Remove ${esc(p.n)}">${ic('x')}</button><div class="im">${imgTag(p,kind)}</div><b>${esc(p.n)}</b><div class="tiny mute">${(()=>{ const r=prices(p,kind), v=r.newBest||r.lowest; return v?mvr(v.v):''; })()}</div></div>`).join('')}
    ${items.length<3?`<button class="ch add" data-focus="cq_${kind}">${ic('plus')}<span style="display:block;margin-top:4px">Add</span></button>`:''}</div>
  ${items.length>=2?`<div class="row" style="justify-content:flex-end;margin:-4px 0 10px"><button class="btn sm" data-g="sharecmp" data-k="${kind}">${ic('share')} Share as image</button></div>`:''}`;
}
function cmpSummary(kind, items){
  if(items.length<2) return '';
  const nm = p => esc(p.n);
  const out = [];
  const withP = items.map(p=>({p, v:bestPriceV(p,kind)})).filter(x=>x.v);
  if(withP.length>1){ const c = withP.reduce((a,b)=>b.v<a.v?b:a), e = withP.reduce((a,b)=>b.v>a.v?b:a);
    out.push(['wallet', `Cheapest: ${nm(c.p)}`, `About ${mvr(e.v-c.v)} less than the ${nm(e.p)} (lowest new price we have).`]); }
  const keys = kind==='phone' ? [['perf','Fastest','speed'],['cam','Best camera','camera'],['bat','Longest battery','battery'],['upd','Longest updates','updates']]
    : kind==='laptop' ? [['cpu','Fastest','processor'],['gpu','Best for games','graphics'],['hrs','Longest battery','battery'],['kg','Lightest','weight']]
    : (CATS[kind]?.keys||[]).map(([k,l])=>[k,'Best '+l.toLowerCase(),l.toLowerCase()]);
  const val = (p,k) => kind==='phone'||kind==='laptop' ? (k==='kg'?-p.kg:p[k]) : (p.sc?.[k]>1?p.sc[k]:null);
  keys.forEach(([k,t,l])=>{ const vs = items.map(p=>val(p,k)); if(vs.some(v=>v==null)) return; const mx = Math.max(...vs); const w = items.filter((p,i)=>vs[i]===mx); if(w.length===1){ const second = Math.max(...vs.filter(v=>v!==mx)); const gap = Math.abs(mx-second);
    out.push([k==='cam'||k==='photo'?'camera':k==='bat'||k==='hrs'||k==='battery'?'battery':k==='kg'?'shrink':k==='upd'?'shield':'zap', `${t}: ${nm(w[0])}`, k==='upd'?`Updates until ${w[0].upd}.`:k==='kg'?`${w[0].kg} kg.`:gap<=3?'Only slightly ahead.':gap<=10?'Clearly ahead.':'Well ahead of the others.']); } });
  // value: average score per 1,000 MVR
  const score = p => kind==='phone' ? (p.perf+p.cam+p.bat)/3 : kind==='laptop' ? (p.cpu+p.gpu+lMetric(p,'hrs'))/3 : (()=>{ const v=Object.values(p.sc||{}).filter(x=>x>1); return v.reduce((a,b)=>a+b,0)/(v.length||1); })();
  if(withP.length>1){ const best = withP.map(x=>({...x, s:score(x.p)/x.v})).reduce((a,b)=>b.s>a.s?b:a); out.push(['gem', `Best value: ${nm(best.p)}`, 'Most features for the money, based on our scores and the lowest price we have.']); }
  return `<div class="sechead"><h2>Which should you pick?</h2></div><div class="verdicts">${out.map(([i,t,d])=>`<div class="verdict"><div class="em">${ic(i)}</div><div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>
  <div class="tiny mute" style="margin-top:8px">Based on our relative scores and the prices above; specs are from the catalogue, prices are estimates unless marked listed.</div>`;
}

/* ---------- About ---------- */
function openAbout(options={}){
  sheet(`<h3>About this guide</h3>
  <p class="small" style="margin:6px 0 10px">Jazlan's Buying Guide helps you decide <b>what to buy</b>, <b>where to buy it</b> in the Maldives, and <b>what it really costs</b> once shipping and GST are added.</p>
  <div class="small" style="line-height:1.65">
    <p style="margin:0 0 8px"><b>Listed prices</b> are real asking prices from iBay (ibay.com.mv): the median of the first page of results for each model, collected on ${IBAY?new Date(IBAY.updated).toLocaleDateString():'the last refresh'}. They aren't confirmed sale prices.</p>
    <p style="margin:0 0 8px"><b>Estimates</b> use official US prices or typical eBay used prices, converted at your dollar rate (Settings) with shipping and 8% GST.</p>
    <p style="margin:0 0 8px"><b>Instalment figures</b>, shown only on a product's page after its prices, come from MIB's and BML's published rates. They aren't bank offers.</p>
    <p style="margin:0 0 8px"><b>Scores</b> (speed, camera, battery…) are relative ratings within this guide, not lab benchmarks.</p>
    <p style="margin:0">Not affiliated with any shop, bank or brand. Your saved products, comparisons and settings stay on this device.</p>
  </div><button class="btn pri big" style="margin-top:16px" data-close>Close</button>`,{title:"About this guide",...options});
}

/* price summary at the top of every product page */
function priceSummary(p,kind){
  const r=prices(p,kind),rows=[r.local,r.localUsed,r.official,r.ebayNew,r.used].filter(Boolean);
  const current=rows.filter(x=>!x.stale).sort((a,b)=>a.v-b.v);
  const focus=current[0];
  return `<div class="price-panel redesigned-price"><div class="price-spotlight"><div class="price-spot-copy"><span>${focus?'Lowest indicative price':'Current price unavailable'}</span><strong>${focus?mvr(focus.v):'—'}</strong><small>${focus?esc(focus.lab)+' · '+esc(priceProvenance(focus)):'Check seller links for current offers'}</small></div><div class="price-spot-icon">${ic('scale')}</div></div>
    <div class="price-panel-title"><b>Price comparison</b><span>In MVR</span></div>
    ${rows.length?rows.map(x=>`<div class="price-line"><div class="price-source-icon">${ic(x.lab.startsWith('iBay')?'store':x.lab.startsWith('eBay')?'cart':'plane')}</div><div class="price-line-label"><b>${esc(x.lab)}</b><small>${esc(priceProvenance(x))}${x.n?' · '+x.n+' listing'+(x.n===1?'':'s'):''}</small></div><strong>${mvr(x.v)}</strong></div>`).join(''):'<p class="small mute">No price data available for this product.</p>'}
    <p class="tiny mute">Import totals include estimated taxes. Confirm exact configuration, condition and shipping.</p></div>
    <div class="catalog-note"><b>Specifications: not independently verified</b><span>Guide estimates and editorial ratings; verify the exact model before buying.</span></div>`;
}
function priceProvenance(x){
  if(x.kind==='est') return 'Estimate · update date unknown';
  return (x.stale?'Stale listing · ':'Listed · ')+(x.at?new Date(x.at).toLocaleDateString():'date unknown');
}

/* =====================================================================
   FEATURES — saving plans, price history, real listings, storage, resale,
   cost to own, shop directory, share, buy-timing, reports, install, Dhivehi
   ===================================================================== */

/* ---------- verified shop & service directory (each entry has its source) ---------- */
const SHOPDIR = [
  {n:'Samsung Service Center', t:'Official Samsung repairs and warranty', tags:['Samsung','Service'], addr:"Samsung Smart Plaza, Ground Floor, Majeedhee Magu, Malé 20325", tel:'4005925', src:'https://www.dhiraagu.com.mv/node/13765', srcn:'Dhiraagu'},
  {n:'ELL Mobile', t:'Apple authorised reseller (announced 2021)', tags:['Apple','Phones','Laptops'], addr:'Malé', src:'https://timesofaddu.com/2021/01/02/ell-mobile-becomes-apples-authorized-reseller', srcn:'Times of Addu'},
  {n:'Add-on Store', t:'Apple products and accessories, Malé and Hulhumalé branches', tags:['Apple','Accessories'], addr:'Malé · Hulhumalé', src:'https://edition.mv/business/6540', srcn:'Edition.mv'},
  {n:'Focus Computers', t:'HP partner (corporate reseller)', tags:['HP','Laptops'], addr:"M. Anangaa, Malé 20224", tel:'3321415', src:'https://www.hp.com/asia_pac-en/default/maldives.html', srcn:'HP'},
  {n:'Roseware Corporation', t:'HP partner (corporate reseller)', tags:['HP','Laptops'], addr:'Ma. South Shine, Chaandhanee Magu, Malé 20174', tel:'3308554', src:'https://www.hp.com/asia_pac-en/default/maldives.html', srcn:'HP'},
  {n:'Dhiraagu', t:'Phones, tablets and watches, with official Samsung warranty on its Samsung phones', tags:['Phones','Telco'], addr:'Malé and atoll outlets', src:'https://www.dhiraagu.com.mv', srcn:'Dhiraagu'},
  {n:'Ooredoo Maldives', t:'Phones and accessories', tags:['Phones','Telco'], addr:'Malé and Hulhumalé shops', src:'https://www.ooredoo.mv', srcn:'Ooredoo'},
];
const SHOPDIR_CHECKED = 'Dec 2026';
function viewDirectory(){
  const f = G.dirF || 'All', tags = ['All', ...new Set(SHOPDIR.flatMap(s=>s.tags))];
  const list = SHOPDIR.filter(s=>f==='All'||s.tags.includes(f));
  return `<button class="back" data-g="nav" data-v="more">${ic('chevL')} More</button>
  <h1>Shops & service centres</h1><p class="lead">Places in the Maldives to buy or repair devices. We only list details we could confirm, with the source for each.</p>
  <div class="flt">${tags.map(t=>`<button class="chip ${f===t?'on':''}" data-g="dirf" data-v="${esc(t)}">${t==='All'?'All':esc(t)}</button>`).join('')}</div>
  <div class="card list">${list.map(s=>`<div class="item" style="cursor:default;align-items:flex-start"><div class="em">${ic(s.tags.includes('Service')?'wrench':'store')}</div>
    <div><b>${esc(s.n)}</b><span>${esc(s.t)}</span><span style="display:block;margin-top:4px">${ic('pin')} ${esc(s.addr)}</span>
    <div class="wrapflex" style="margin-top:8px">${s.tel?`<a class="btn sm" href="tel:+960${s.tel}">${ic('phone')} ${s.tel.replace(/(\d{3})(\d{4})/,'$1-$2')}</a>`:''}<a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(s.n+' '+s.addr+' Maldives')}">${ic('pin')} Map</a><a class="btn sm link" target="_blank" rel="noopener" href="${s.src}">Source: ${esc(s.srcn)} ↗</a></div></div></div>`).join('')}</div>
  <div class="tiny mute" style="margin-top:10px">Checked ${SHOPDIR_CHECKED}. Opening hours aren't listed because we couldn't confirm them; call before you go. Know a shop that should be here? Use "Report a price" on any product.</div>`;
}

/* ---------- price history (weekly snapshots written by a GitHub Action) ---------- */
let HIST = null, REPORTS = null;
function histFor(kind, id, which='new'){
  if(!HIST?.s?.length) return [];
  const k = kind+':'+id, ix = which==='new' ? 0 : 1;
  return HIST.s.map(s=>({d:s.d, v:s.p[k]?.[ix] ?? null})).filter(x=>x.v);
}
function priceChange(kind, id){
  const h = histFor(kind, id); if(h.length<2) return null;
  const a = h[h.length-2], b = h[h.length-1];
  return {from:a.v, to:b.v, diff:b.v-a.v, since:a.d};
}
function spark(points, w=300, h=70){
  if(points.length<2) return '';
  const vs = points.map(p=>p.v), mn = Math.min(...vs), mx = Math.max(...vs), r = mx-mn || 1;
  const xy = points.map((p,i)=>[i/(points.length-1)*(w-8)+4, h-8-(p.v-mn)/r*(h-20)]);
  const d = xy.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
  const last = xy[xy.length-1];
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Price history chart"><path d="${d} L${last[0]} ${h} L4 ${h}Z" fill="color-mix(in srgb,var(--brand) 12%,transparent)"/><path d="${d}" fill="none" stroke="var(--brand)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last[0]}" cy="${last[1]}" r="4" fill="var(--brand)"/></svg>`;
}
function historyBlock(kind, id){
  const h = histFor(kind, id), hu = histFor(kind, id, 'used');
  if(h.length<2 && hu.length<2) return `<div class="sechead"><h2>Price history</h2></div><div class="card pad small mute">${ic('chart')} History starts building from the weekly iBay price updates. ${h.length===1?`First record: ${mvr(h[0].v)} on ${new Date(h[0].d).toLocaleDateString()}.`:'No iBay listings for this model yet.'}</div>`;
  const ser = h.length>=2 ? h : hu, ch = ser[ser.length-1].v - ser[0].v;
  return `<div class="sechead"><h2>Price history</h2><span class="tiny mute">iBay Malé, ${h.length>=2?'new':'used'} · median</span></div>
  <div class="card pad">${spark(ser)}<div class="row" style="justify-content:space-between;margin-top:6px"><span class="tiny mute">${new Date(ser[0].d).toLocaleDateString()}</span><b class="small" style="color:${ch<0?'var(--good)':ch>0?'var(--bad)':'var(--mute)'}">${ch<0?'↓ '+mvr(-ch):ch>0?'↑ '+mvr(ch):'No change'}</b><span class="tiny mute">${new Date(ser[ser.length-1].d).toLocaleDateString()}</span></div>
  <div class="tiny mute" style="margin-top:6px">Lowest recorded ${mvr(Math.min(...ser.map(x=>x.v)))} · highest ${mvr(Math.max(...ser.map(x=>x.v)))} · ${ser.length} weekly records</div></div>`;
}
function changeBadge(kind, id){
  const c = priceChange(kind, id); if(!c || Math.abs(c.diff) < 100) return '';
  return c.diff<0 ? `<span class="tag good" style="margin:4px 0 0">${ic('down')} Down ${mvr(-c.diff)}</span>` : `<span class="tag warn" style="margin:4px 0 0">Up ${mvr(c.diff)}</span>`;
}

/* ---------- is now a good time to buy? ---------- */
function goodTime(kind, p){
  const u = soonFor(kind, p.id), c = priceChange(kind, p.id), age = ageOf(p);
  let v, cls, why = [];
  if(u) return ''; // the coming-soon note right below already covers this
  if(c && c.diff < -200){ v='Good time to buy'; cls='good'; why.push(`The Malé price just dropped by ${mvr(-c.diff)}.`); }
  else if(c && c.diff > 300){ v='Prices are rising'; cls='warn'; why.push(`The Malé price went up by ${mvr(c.diff)} recently. It may settle again.`); }
  else if(age < 0.25){ v='Just launched'; cls='info'; why.push('Prices for new launches often ease after a few months.'); }
  else { v='Check current prices'; cls='info'; why.push('No reliable purchase-timing forecast is available.'); }
  if(kind==='phone' && p.upd && p.upd-YEAR <= 1) { why.push(`Software updates end around ${p.upd}, so it won't stay secure for long.`); if(cls==='good'){ v='Buy with care'; cls='warn'; } }
  return `<div class="note ${cls}" style="margin-top:12px;text-align:left;display:flex;gap:10px;align-items:flex-start">${ic(cls==='good'?'check':cls==='warn'?'clock':'info')}<div><b>${v}</b><div>${why.join(' ')}</div></div></div>`;
}

/* ---------- cheapest real listings (from the iBay collector) ---------- */
function listingsBlock(kind, id, q, sub){
  const i = ib(kind, id), top = i?.top || [];
  if(!top.length) return '';
  return `<div class="sechead"><h2>Cheapest listings in Malé</h2><span class="tiny mute">iBay · ${new Date(IBAY.updated).toLocaleDateString()}</span></div>
  <div class="card list">${top.map(l=>`<a class="item" href="${esc(l.u)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="em">${ic(l.used?'refresh':'tag')}</div><div><b>${esc(l.t)}</b><span>${l.used?'Used':'New'}${l.gb?' · '+gbLabel(l.gb):''}</span></div><div style="text-align:right;font-weight:800;white-space:nowrap">${mvr(l.p)}<div class="tiny" style="color:var(--brand3);font-weight:650">Open ↗</div></div></a>`).join('')}</div>
  <div class="tiny mute" style="margin-top:6px">Listings may have sold since. Copies, "for parts" and accessory ads are filtered out, but always check before paying.</div>`;
}

/* ---------- storage options ---------- */
const storOf = (kind, id) => G.stor?.[kind+':'+id] || null;
function storageBlock(kind, p){
  if(kind!=='phone') return '';
  const tiers = storageTiers(p); if(tiers.length<2) return '';
  const cur = storOf(kind, p.id) || tiers[0].gb, st = ib(kind, p.id)?.st || {};
  return `<div class="sechead"><h2>Storage</h2><span class="tiny mute">prices update above</span></div>
  <div class="flt" style="padding-bottom:4px">${tiers.map(t=>`<button class="chip ${cur===t.gb?'on':''}" data-g="stor" data-k="${kind}" data-v="${p.id}" data-gb="${t.gb}">${gbLabel(t.gb)}${t.d?` <span class="tiny" style="opacity:.75">+$${t.d}</span>`:''}${st[t.gb]?` · ${st[t.gb].n} on iBay`:''}</button>`).join('')}</div>
  <div class="tiny mute">Official price steps are approximate. Malé prices per storage size appear when iBay listings mention the size.</div>`;
}

/* ---------- what's my device worth? ---------- */
function viewResale(){
  const r = G.resale = G.resale || {kind:null, id:null, q:'', cond:'good'};
  const p = r.id && getItem(r.kind, r.id);
  if(!p) return `<button class="back" data-g="nav" data-v="home">${ic('chevL')} Home</button>
    <h1>What's my device worth?</h1><p class="lead">See what your phone, laptop or other device sells for in Malé before you upgrade.</p>
    <input class="search" id="rsq" placeholder="Search your device, e.g. iPhone 13, S22, MacBook Air M1" value="${esc(r.q)}" autocomplete="off">
    <div class="card list" id="rsres">${resaleResults(r.q)}</div>`;
  const i = ib(r.kind, p.id), u = i?.used, est = usedUsd(p, r.kind), estM = est ? est*G.rate : null;
  const condF = {mint:1.05, good:0.95, fair:0.8, worn:0.6}[r.cond];
  const base = u?.med || estM, val = base ? base*condF : null;
  return `<button class="back" data-g="rsclear">${ic('chevL')} Pick another device</button>
  <div class="card pad row" style="margin:6px 0 14px;gap:14px"><div style="width:64px;height:76px;display:grid;place-items:center;flex:none">${imgTag(p,r.kind)}</div><div style="flex:1"><div class="tiny mute">${esc(p.b)} · ${p.y}</div><b style="font-size:18px">${esc(p.n)}</b></div></div>
  <h3>Condition</h3>
  <div class="flt">${[['mint','Like new'],['good','Good'],['fair','Scratches'],['worn','Cracked / worn']].map(([v,t])=>`<button class="chip ${r.cond===v?'on':''}" data-g="rscond" data-v="${v}">${t}</button>`).join('')}</div>
  <div class="card pad calc" style="margin-top:8px"><div class="res" style="margin-top:0"><div class="small mute">Likely selling price in Malé</div><div class="big">${val?mvr(val):'—'}</div>
    ${u?`<div class="line"><span>iBay used listings</span><b>${u.n} · median ${mvr(u.med)}</b></div><div class="line"><span>Lowest asking</span><b>${mvr(u.low)}</b></div>`:''}
    ${estM?`<div class="line"><span>Typical eBay used price</span><b>${mvr(estM)}</b></div>`:''}
    <span class="tag ${u?'ver':'est'}" style="margin-top:8px">${u?'Based on listed iBay prices':'Estimate (no iBay used listings)'}</span></div></div>
  <div class="card pad" style="margin-top:12px"><h3>Get a better price</h3><ul class="small" style="margin:6px 0 0;padding-left:18px;line-height:1.7">
    <li>Include the box, charger and receipt.</li><li>Show battery health in the listing (phones: 85%+ sells faster).</li><li>Sign out of iCloud / Google and factory reset before handing over.</li><li>Asking prices on iBay are usually above what things actually sell for, so expect some bargaining.</li></ul>
    <div class="wrapflex" style="margin-top:10px"><a class="btn sm ink" target="_blank" rel="noopener" href="${ibay(p.n.replace(/\s*\(.*?\)\s*/g,' ').trim(), r.kind, p.sub)}">See similar on iBay ↗</a>${r.kind==='phone'?`<button class="btn sm" data-g="rsupgrade" data-v="${p.id}">${ic('refresh')} Plan an upgrade</button>`:''}</div></div>`;
}
function resaleResults(q){
  if(!qNorm(q)) return `<div class="empty small">Start typing to find your device.</div>`;
  return searchAll(q, 12).map(x=>`<div class="item" data-g="rspick" data-k="${x.kind}" data-v="${x.p.id}"><div style="width:40px;height:48px;display:grid;place-items:center;flex:none">${imgTag(x.p,x.kind)}</div><div><b>${esc(x.p.n)}</b><span>${KIND_ONE(x.kind)} · ${x.p.y}</span></div><div class="arr">${ic('chev')}</div></div>`).join('') || `<div class="empty small">No match. Try fewer words.</div>`;
}

/* ---------- total cost to own ---------- */
const TCO_ITEMS = {
  phone: p => [['charger','Charger', p.b==='Apple'||p.b==='Samsung'||p.b==='Google' ? 250 : 0, p.b==='Apple'||p.b==='Samsung'||p.b==='Google' ? 'Not in the box' : 'Usually in the box'], ['case','Case', 150], ['glass','Screen protector', 100], ['repair','Repair fund (screen)', p.usd>900||p.launch>900 ? 2500 : 1200, 'Optional: set aside for accidents']],
  laptop: p => [['bag','Bag or sleeve', 300], ['mouse','Mouse', 200], ['hub','USB-C hub / adapters', p.os==='mac'?400:0], ['repair','Repair fund', 2000, 'Optional']],
  tablet: p => [['case','Case / keyboard', 400], ['pen','Pen / pencil', /pen included|S Pen included/i.test(JSON.stringify(p.specs||{}))?0:1200], ['charger','Charger', p.b==='Apple'?250:0]],
  watch: p => [['band','Extra band', 150], ['charger','Charger brick', 200]],
  camera: p => [['card','Memory card', 300], ['bat','Spare battery', 600], ['bag','Bag', 400], ['lens','Extra lens', p.sub==='Mirrorless'?3500:0, 'Optional']],
  audio: p => [['tips','Spare ear tips / case', 100]],
  console: p => [['game','Two games', 1600], ['pad','Second controller', 1100], ['sub','Online subscription (1 yr)', p.b==='Nintendo'?350:1000]],
};
function tcoBlock(kind, p, price){
  if(!price || !TCO_ITEMS[kind]) return '';
  G.tco = G.tco || {}; const key = kind+':'+p.id, saved = G.tco[key] || {};
  const items = TCO_ITEMS[kind](p).filter(x=>x[2]>0 || x[3]);
  const val = it => saved[it[0]] ?? it[2];
  const extra = items.reduce((a,it)=>a+(+val(it)||0),0);
  return `<details class="card pad" style="margin-top:22px"${G.tcoOpen?' open':''}><summary style="cursor:pointer;font-weight:700;list-style:none;display:flex;gap:10px;align-items:center">${ic('calc')}<span style="flex:1">Total cost to own</span><b id="tco_tot">${mvr(price+extra)}</b></summary>
    <div class="tiny mute" style="margin:8px 0 4px">Device ${mvr(price)} plus the extras most people need. Typical amounts; change them to your own quotes.</div>
    ${items.map(it=>`<div class="row" style="padding:6px 0;border-top:1px solid var(--line2)"><div style="flex:1"><div class="small" style="font-weight:600">${it[1]}</div>${it[3]?`<div class="tiny mute">${it[3]}</div>`:''}</div><input class="field" style="width:110px;min-height:38px;padding:7px 10px;text-align:right" type="number" inputmode="numeric" data-tco="${key}" data-item="${it[0]}" data-price="${price}" value="${val(it)}"></div>`).join('')}
  </details>`;
}
function tcoInput(el){
  const key = el.dataset.tco; G.tco = G.tco||{}; G.tco[key] = G.tco[key]||{}; G.tco[key][el.dataset.item] = Math.max(0, +el.value||0); gsave();
  const box = el.closest('details'); const sum = [...box.querySelectorAll('[data-tco]')].reduce((a,i)=>a+(+i.value||0),0);
  box.querySelector('#tco_tot').textContent = mvr(+el.dataset.price + sum);
}

/* ---------- saving plans (save first, pay in full) ---------- */
function planFor(kind, id){ return (G.plans||[]).find(x=>x.kind===kind && x.id===id); }
function planCard(pl, full=false){
  const p = getItem(pl.kind, pl.id); if(!p) return '';
  const left = Math.max(0, pl.target - pl.saved), pct = Math.min(100, Math.round(pl.saved/pl.target*100));
  const months = pl.monthly>0 ? Math.ceil(left/pl.monthly) : null;
  const when = months!=null ? new Date(NOW.getFullYear(), NOW.getMonth()+months, 1).toLocaleDateString(undefined,{month:'short',year:'numeric'}) : null;
  return `<div class="card pad" style="margin-bottom:10px">
    <div class="row" style="gap:12px"${full?'':` data-g="nav" data-v="plans" role="button"`}><div style="width:46px;height:54px;display:grid;place-items:center;flex:none">${imgTag(p,pl.kind)}</div>
      <div style="flex:1;min-width:0"><b>${esc(p.n)}</b><div class="tiny mute">${mvr(pl.saved)} of ${mvr(pl.target)} saved</div></div><b style="color:var(--brand3)">${pct}%</b></div>
    <div class="meter"><i style="width:${pct}%"></i></div>
    <div class="small" style="margin-top:8px">${left<=0?`<b style="color:var(--good)">${ic('check')} You've saved enough. Time to buy in full!</b>`:months!=null?`Saving ${mvr(pl.monthly)} a month, you'll have it by <b>${when}</b> (${months} month${months>1?'s':''}).`:'Set a monthly amount to see when you can buy.'}</div>
    ${full?`<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><input class="field" style="width:130px;min-height:40px" type="number" inputmode="numeric" id="pd_${pl.kind}_${pl.id}" placeholder="Add MVR"><button class="btn sm pri" data-g="plandep" data-k="${pl.kind}" data-v="${pl.id}">${ic('plus')} Add savings</button>
      <label class="small mute" style="display:flex;gap:6px;align-items:center">Monthly <input class="field" style="width:100px;min-height:40px" type="number" inputmode="numeric" data-planm="${pl.kind}:${pl.id}" value="${pl.monthly||''}"></label>
      <button class="btn sm link" data-g="plandel" data-k="${pl.kind}" data-v="${pl.id}">Remove</button></div>`:''}
  </div>`;
}
function viewPlans(){
  const pls = G.plans||[];
  return `<button class="back" data-g="nav" data-v="home">${ic('chevL')} Home</button>
  <h1>Saving plans</h1><p class="lead">Save up and pay in full. No interest, no fees, and the device is yours from day one.</p>
  ${pls.length ? pls.map(pl=>planCard(pl,true)).join('') : `<div class="card empty"><div class="ei">${ic('wallet')}</div><b>No saving plans yet</b><div class="small" style="margin-top:4px">Open any product and tap <b>Save up for this</b>.</div><button class="btn pri" style="margin-top:12px" data-g="nav" data-v="phones">Browse phones</button></div>`}
  <div class="card pad" style="margin-top:12px"><h3>Saving tips</h3><ul class="small" style="margin:6px 0 0;padding-left:18px;line-height:1.7">
    <li>Move the monthly amount to a separate account on payday, before you spend.</li><li>Selling your old device adds to the pot. Check <a href="#" data-g="nav" data-v="resale">what it's worth</a>.</li><li>Last year's model or a good used one can cut months off the plan.</li></ul></div>`;
}
function planSheet(kind, id, price){
  const p = getItem(kind, id);
  const d = sheet(`<h3>Save up for ${esc(p.n)}</h3><p class="small mute" style="margin:4px 0 12px">Set a target and how much you can put aside each month.</p>
    <label class="f" style="margin-top:0">Target (MVR)</label><input class="field" type="number" inputmode="numeric" id="pl_t" value="${Math.round(price/100)*100}">
    <label class="f">Already saved (MVR)</label><input class="field" type="number" inputmode="numeric" id="pl_s" value="0">
    <label class="f">Save each month (MVR)</label><input class="field" type="number" inputmode="numeric" id="pl_m" placeholder="e.g. 2000">
    <div class="note info" id="pl_out">Enter a monthly amount to see when you can buy.</div>
    <button class="btn pri big" style="margin-top:14px" id="pl_go">Start saving plan</button>`);
  const upd = () => { const t=+d.querySelector('#pl_t').value||0, s=+d.querySelector('#pl_s').value||0, m=+d.querySelector('#pl_m').value||0; const left=Math.max(0,t-s); d.querySelector('#pl_out').innerHTML = left<=0 ? 'You already have enough. Buy it in full!' : m>0 ? `About <b>${Math.ceil(left/m)} months</b> to go.` : 'Enter a monthly amount to see when you can buy.'; };
  d.querySelectorAll('input').forEach(i=>i.oninput=upd);
  d.querySelector('#pl_go').onclick = () => { const t=+d.querySelector('#pl_t').value||0; if(t<=0) return toast('Enter a target'); G.plans=(G.plans||[]).filter(x=>!(x.kind===kind&&x.id===id)); G.plans.unshift({kind,id,target:t,saved:+d.querySelector('#pl_s').value||0,monthly:+d.querySelector('#pl_m').value||0,start:Date.now()}); gsave(); d.remove(); toast('Saving plan started'); route(); };
}

/* ---------- share a comparison as an image ---------- */
async function shareCompare(kind){
  const items = cmpArr(kind).map(id=>getItem(kind,id)).filter(Boolean); if(items.length<2) return toast('Add at least 2 to compare');
  const W = 1080, rowsSpec = kind==='phone' ? [['Speed',p=>p.perf],['Camera',p=>p.cam],['Battery',p=>p.bat],['Updates until',p=>p.upd]] : kind==='laptop' ? [['Processor',p=>p.cpu],['Graphics',p=>p.gpu],['RAM',p=>p.ram+'GB'],['Battery',p=>p.hrs+' hrs']] : (CATS[kind]?.keys||[]).slice(0,4).map(([k,l])=>[l,p=>p.sc?.[k]>1?p.sc[k]:'—']);
  const rows = [['Malé (iBay)',p=>{ const x=prices(p,kind).local; return x?mvr(x.v):'—'; }],['Import, new',p=>{ const x=prices(p,kind).imp; return x?mvr(x.v):'—'; }],['eBay used',p=>{ const x=prices(p,kind).used; return x?mvr(x.v):'—'; }],...rowsSpec];
  const H = 360 + rows.length*76 + 120, c = document.createElement('canvas'); c.width=W; c.height=H; const x = c.getContext('2d');
  x.fillStyle='#F5F7FA'; x.fillRect(0,0,W,H); x.fillStyle='#079E96'; x.fillRect(0,0,W,120);
  x.fillStyle='#fff'; x.font='800 44px Inter, -apple-system, system-ui, sans-serif'; x.fillText("Jazlan's Buying Guide", 48, 76);
  const colW = (W-300-48)/items.length;
  x.fillStyle='#172337'; x.font='800 34px Inter, -apple-system, system-ui, sans-serif';
  items.forEach((p,i)=>{ const cx = 300 + colW*i + colW/2; x.textAlign='center'; wrapText(x, p.n, cx, 200, colW-20, 40); });
  x.textAlign='left';
  rows.forEach(([h,f],r)=>{ const y = 330 + r*76; x.fillStyle = r%2?'#FFFFFF':'#EEF5F4'; x.fillRect(32, y-50, W-64, 76);
    x.fillStyle='#68758B'; x.font='600 30px Inter, -apple-system, system-ui, sans-serif'; x.fillText(h, 52, y);
    x.fillStyle='#172337'; x.font='800 30px Inter, -apple-system, system-ui, sans-serif'; x.textAlign='center';
    items.forEach((p,i)=>x.fillText(String(f(p)), 300 + colW*i + colW/2, y)); x.textAlign='left'; });
  x.fillStyle='#68758B'; x.font='500 24px Inter, -apple-system, system-ui, sans-serif';
  x.fillText('iBay = listed asking prices · others are estimates incl. shipping & GST · '+new Date().toLocaleDateString(), 48, H-50);
  const blob = await new Promise(r=>c.toBlob(r,'image/png')), file = new File([blob], 'comparison.png', {type:'image/png'});
  if(navigator.canShare?.({files:[file]})){ try{ await navigator.share({files:[file], title:'Comparison', text:items.map(p=>p.n).join(' vs ')}); }catch(e){} }
  else { const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='comparison.png'; a.click(); toast('Image downloaded'); }
}
function wrapText(x, t, cx, y, maxW, lh){ const w = t.split(' '); let line=''; let yy=y; for(const word of w){ const test=line?line+' '+word:word; if(x.measureText(test).width>maxW && line){ x.fillText(line,cx,yy); line=word; yy+=lh; } else line=test; } x.fillText(line,cx,yy); }

/* ---------- price reports from shoppers and shops ---------- */
const REPO = 'dzazlan/pcbuilder';
function reportsFor(kind, id){
  const pub = (REPORTS?.items||[]).filter(r=>r.k===kind+':'+id);
  const mine = (G.myReports||[]).filter(r=>r.k===kind+':'+id).map(r=>({...r, mine:true}));
  return [...mine, ...pub].sort((a,b)=>new Date(b.d)-new Date(a.d));
}
function reportsBlock(kind, p){
  const rs = reportsFor(kind, p.id);
  return `<div class="sechead"><h2>Prices people found</h2><button data-g="report" data-k="${kind}" data-v="${p.id}">${ic('plus')} Report a price</button></div>
  ${rs.length ? `<div class="card list">${rs.slice(0,6).map(r=>`<div class="item" style="cursor:default"><div class="em">${ic(r.shop?'store':'user')}</div><div><b>${esc(r.where||'—')}</b><span>${r.cond==='used'?'Used':'New'} · ${new Date(r.d).toLocaleDateString()} · ${r.mine?'your note (only on this device)':r.shop?'reported by the shop':'reported by a shopper'}</span></div><b style="white-space:nowrap">${mvr(r.p)}</b></div>`).join('')}</div>`
    : `<div class="card pad small mute">${ic('msg')} Seen this in a shop? Share the price so others know what it really costs in Malé. Shops can post their own prices too.</div>`}`;
}
function reportSheet(kind, id){
  const p = getItem(kind, id);
  const d = sheet(`<h3>Report a price</h3><p class="small mute" style="margin:4px 0 12px">${esc(p.n)}</p>
    <label class="f" style="margin-top:0">Price (MVR)</label><input class="field" type="number" inputmode="numeric" id="rp_p" placeholder="e.g. 15999">
    <label class="f">Where? (shop name or website)</label><input class="field" id="rp_w" placeholder="e.g. a shop on Majeedhee Magu">
    <div class="rowf calc" style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><label class="f">Condition</label><select id="rp_c"><option value="new">New</option><option value="used">Used</option></select></div>
      <div><label class="f">I am</label><select id="rp_s"><option value="0">A shopper</option><option value="1">The shop / seller</option></select></div></div>
    <label class="switch" style="border:0"><span>Also share publicly<div class="tiny mute">Opens a short form on GitHub (needs a free account). Reports are checked before they appear for everyone.</div></span><input type="checkbox" id="rp_pub" checked></label>
    <button class="btn pri big" style="margin-top:10px" id="rp_go">Save report</button>`);
  d.querySelector('#rp_go').onclick = () => {
    const price = +d.querySelector('#rp_p').value, where = d.querySelector('#rp_w').value.trim(), cond = d.querySelector('#rp_c').value, shop = d.querySelector('#rp_s').value==='1';
    if(!(price>0)) return toast('Enter the price'); if(!where) return toast('Say where you saw it');
    G.myReports = G.myReports||[]; G.myReports.unshift({k:kind+':'+id, p:price, where, cond, shop, d:new Date().toISOString()}); gsave();
    if(d.querySelector('#rp_pub').checked){
      const u = `https://github.com/${REPO}/issues/new?` + new URLSearchParams({template:'price-report.yml', title:`Price: ${p.n} MVR ${price}`, product:`${kind}:${id}`, name:p.n, price:String(price), where, condition:cond, reporter: shop?'Shop / seller':'Shopper'});
      window.open(u, '_blank', 'noopener');
    }
    d.remove(); toast('Price saved'); route();
  };
}

/* ---------- install + update notice ---------- */
const BUILD = '20261217183000';
function checkUpdate(){
  fetch('version.json?'+Date.now(), {cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{
    if(!v || !v.build || v.build===BUILD || document.querySelector('.updbar')) return;
    const b = document.createElement('div'); b.className='cmpbar updbar'; b.style.bottom='calc(var(--navh) + 70px + env(safe-area-inset-bottom))';
    b.innerHTML = `${ic('refresh')} A new version is ready <button>Update</button>`; b.querySelector('button').onclick = async()=>{const btn=b.querySelector('button');btn.disabled=true;btn.textContent='Updating…';try{const reg=await navigator.serviceWorker?.getRegistration();if(!reg){location.reload();return;}navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});await reg.update();setTimeout(()=>location.reload(),3000);}catch{btn.disabled=false;btn.textContent='Retry update';}};
    document.body.appendChild(b);
  }).catch(()=>{});
}
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
setTimeout(checkUpdate, 4000); document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') checkUpdate(); });
function installSheet(){
  sheet(`<h3>Install the app</h3><p class="small mute" style="margin:4px 0 12px">Get an icon on your home screen. It opens full screen and keeps working offline with the last prices you saw.</p>
    <div class="card list"><div class="item" style="cursor:default"><div class="em">${ic('share')}</div><div><b>iPhone / iPad (Safari)</b><span>Tap the Share button, then <b>Add to Home Screen</b>.</span></div></div>
    <div class="item" style="cursor:default"><div class="em">${ic('more')||ic('plus')}</div><div><b>Android (Chrome)</b><span>Tap the ⋮ menu, then <b>Install app</b> or <b>Add to Home screen</b>.</span></div></div></div>
    <p class="tiny mute" style="margin-top:10px">Already installed? Updates arrive automatically; you'll see an "Update" button when a new version is ready.</p>
    <button class="btn pri big" style="margin-top:12px" data-close>Got it</button>`);
}

/* ---------- Dhivehi (main screens and menus) ---------- */
const DV = {
  'Home':'ހޯމް','Phones':'ފޯނު','Laptops':'ލެޕްޓޮޕް','Cameras':'ކެމެރާ','More':'އިތުރު','Tablets':'ޓެބްލެޓް','Watches':'ގަޑި','Audio':'އޯޑިއޯ','Consoles':'ކޮންސޯލް','Gaming PC':'ގޭމިންގ ޕީސީ','Gaming PCs':'ގޭމިންގ ޕީސީ',
  'What are you buying?':'ގަންނަން ބޭނުންވަނީ ކޮންއެއްޗެއް؟',
  'Compare local asking prices and import estimates before buying.':'އައިބޭ، އޮފިޝަލް ފިހާރަތަކާއި އީބޭގެ އަގުތައް އެއްތަނަކުން. ގަތުމުގެ ކުރިން ހަގީގީ އަގު ބަލާ.',
  'Search phones, laptops, cameras…':'ފޯނު، ލެޕްޓޮޕް، ކެމެރާ ހޯދާ…',
  'Not sure what to buy?':'ގަންނާނެ އެއްޗެއް ނޭނގެނީތަ؟','Answer a few questions and find the right device for you.':'ސުވާލުތަކަކަށް ޖަވާބުދީ، ތިބާއަށް ރަނގަޅު އެއްޗެއް ހޯދާ.','Find my device':'ހޯދާ',
  'Buying tools':'ގަތުމަށް އެހީތެރިވާ ޓޫލްސް','View all':'ހުރިހާ','Recently viewed':'ފަހުން ބެލި','Saved':'ސޭވްކުރި','See all':'ހުރިހާ','Clear':'ފޮހެލާ',
  'Upgrade my phone':'ފޯނު އަޕްގްރޭޑްކުރުން','Compare local shops':'މާލޭގެ ފިހާރަތައް އަޅާކިޔުން','Import cost calculator':'އިމްޕޯޓް ޚަރަދު ހިސާބުކުރުން','Buying used safely':'ބޭނުންކޮށްފައިވާ އެއްޗެއް ރައްކާތެރިކޮށް ގަތުން',
  "What's my device worth?":'ތިމާގެ އެއްޗެހީގެ އަގު ކިހާވަރެއް؟','Saving plans':'ފައިސާ ރައްކާކުރުމުގެ ޕްލޭން','Shops & service centres':'ފިހާރަތަކާއި ސަރވިސް ސެންޓަރު',
  'Find':'ހޯދާ','Upgrade':'އަޕްގްރޭޑް','Search':'ހޯދާ','Compare':'އަޅާކިޔާ','Save':'ސޭވް','In compare':'އަޅާކިޔަމުން','All shops':'ހުރިހާ ފިހާރަ',
  'Local price':'މާލޭގެ އަގު','Import price':'އިމްޕޯޓް އަގު','Malé shops':'މާލޭގެ ފިހާރަ','Import, new':'އިމްޕޯޓް، އާ','eBay used':'އީބޭ، ބޭނުންކުރި',
  'Listed':'ލިސްޓްކުރި','Estimate':'އަންދާޒާ','Where to buy':'ގަނެވޭނެ ތަންތަން','How good is it?':'ކިހާ ރަނގަޅު؟','Price history':'އަގުގެ ތާރީޚު',
  'Categories':'ބައިތައް','You':'ތިބާ','Settings':'ސެޓިންގްސް','About this guide':'މި ގައިޑާ ބެހޭ','Saved products':'ސޭވްކުރި ތަކެތި',
  'Back':'ފަހަތަށް','All brands':'ހުރިހާ ބްރޭންޑް','Any price':'ކޮންމެ އަގެއް','found':'ފެނުނު','Newest':'އެންމެ އާ',
  'Which should you pick?':'ކޮބާ ހޮވަންވީ؟','Prices':'އަގުތައް','Storage':'ސްޓޯރޭޖް','Report a price':'އަގެއް ރިޕޯޓްކުރޭ','Prices people found':'މީހުން ފެނުނު އަގުތައް',
  'New and still on sale':'އާ، އަދިވެސް ވިއްކަމުންދާ','Save up for this':'މިއަށް ފައިސާ ރައްކާކުރޭ','Total cost to own':'ޖުމްލަ ޚަރަދު','Instalment options':'ފުރުސަތު ޕޭމަންޓް',
};
function applyLang(root=document.body){
  const dv = G.lang==='dv';
  document.documentElement.lang = dv ? 'dv' : 'en'; document.documentElement.dir = dv ? 'rtl' : 'ltr';
  if(!dv){root.querySelectorAll?.('#nav button').forEach(b=>{const n=Array.from(b.childNodes).find(n=>n.nodeType===3); if(n)n.nodeValue=({home:'Home',browse:'Browse',pc:'PC Builder',saved:'Saved',more:'Tools'})[b.dataset.nav]||n.nodeValue;}); if(root.id==='nav')root.querySelectorAll('button').forEach(b=>{const n=Array.from(b.childNodes).find(n=>n.nodeType===3);if(n)n.nodeValue=({home:'Home',browse:'Browse',pc:'PC Builder',saved:'Saved',more:'Tools'})[b.dataset.nav]||n.nodeValue;});return;}
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){ const t=n.nodeValue.trim(); return t && DV[t] && !n.parentElement.closest('script,style,.keepemoji') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }});
  const ns=[]; while(w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n=>{ const t=n.nodeValue.trim(); n.nodeValue = n.nodeValue.replace(t, DV[t]); });
  root.querySelectorAll?.('input[placeholder]').forEach(i=>{ if(DV[i.placeholder]) i.placeholder = DV[i.placeholder]; });
}

/* ---------- newly announced products, discovered by the app itself (Wikipedia, checked daily) ---------- */
const DISC_CATS = [['phone','Mobile phones introduced in'],['tablet','Tablet computers introduced in'],['camera','Cameras introduced in']];
const DISC_BRANDS = /^(apple|iphone|ipad|samsung|galaxy|google|pixel|xiaomi|redmi|poco|oneplus|nothing|cmf|oppo|vivo|honor|realme|huawei|motorola|moto|sony|xperia|canon|nikon|fujifilm|dji|gopro|insta360|lenovo|asus|rog|panasonic|lumix|om system|leica)\b/i;
let DISC = null;
function inCatalog(title){
  const t = qNorm(title).replace(/^(apple|samsung|google|xiaomi)\s+/,'').replace(/ /g,'');
  return allProducts().some(x=>{ const n = qNorm(x.p.n).replace(/ /g,''); return n && (t===n || t.startsWith(n) && t.length-n.length<=4 || n.startsWith(t)); });
}
async function discoverNew(force=false){
  try{ const c = JSON.parse(localStorage.getItem('jbg.disc')||'null'); if(!force && c && Date.now()-c.t < 864e5){ DISC = c.items; return; } }catch(e){}
  const out = [];
  for(const [kind, cat] of DISC_CATS) for(const y of [YEAR, YEAR-1]){
    try{
      const u = 'https://en.wikipedia.org/w/api.php?' + new URLSearchParams({action:'query', generator:'categorymembers', gcmtitle:`Category:${cat} ${y}`, gcmlimit:'200', gcmtype:'page', prop:'pageimages|description|info', piprop:'thumbnail', pithumbsize:'320', format:'json', origin:'*'});
      const j = await (await fetch(u)).json();
      Object.values(j.query?.pages||{}).forEach(pg=>{ if(DISC_BRANDS.test(pg.title) && !/^list of/i.test(pg.title)) out.push({kind, y, t:pg.title, d:pg.description||'', img:pg.thumbnail?.source||'', touched:pg.touched}); });
    }catch(e){}
  }
  if(!out.length) return;
  const seen = new Set(), items = out.filter(x=>!inCatalog(x.t) && !seen.has(x.t) && seen.add(x.t)).sort((a,b)=>b.y-a.y || String(b.touched).localeCompare(String(a.touched))).slice(0,30);
  DISC = items; try{ localStorage.setItem('jbg.disc', JSON.stringify({t:Date.now(), items})); }catch(e){}
  if(['home','phones','tablet','camera'].includes(G.tab) && !G.detail && !document.activeElement?.matches('input,textarea,select')) route();
}
function discCard(x, i){
  return `<div class="mini" data-g="discopen" data-v="${i}"><div class="im">${x.img?`<img src="${esc(x.img)}" alt="${esc(x.t)}" loading="lazy" referrerpolicy="no-referrer">`:ic(CAT_IC[x.kind])}</div><b>${esc(x.t)}</b><div class="p" style="font-weight:600"><small>${x.y} · ${KIND_ONE(x.kind)} · not in guide yet</small></div></div>`;
}
function discStrip(kind){
  const list = (DISC||[]).map((x,i)=>({x,i})).filter(o=>!kind || o.x.kind===kind);
  if(!list.length) return '';
  return `<div class="sechead"><h2>New to the guide</h2><span class="tiny mute">from Wikipedia</span></div><div class="hscroll">${list.slice(0,12).map(o=>discCard(o.x,o.i)).join('')}</div>`;
}
async function openDisc(i){
  const x = DISC?.[i]; if(!x) return;
  const q = x.t.replace(/\s*\(.*?\)\s*/g,' ').trim();
  const d = sheet(`<div style="text-align:center">${x.img?`<img src="${esc(x.img)}" alt="" style="max-height:160px;object-fit:contain" referrerpolicy="no-referrer">`:''}</div>
    <h3 style="margin-top:10px">${esc(x.t)}</h3><div class="tiny mute">${KIND_ONE(x.kind)} · Wikipedia category year ${x.y}${x.d?' · '+esc(x.d):''}</div>
    <p class="small" id="disc_sum" style="margin:10px 0">Loading summary…</p>
    <div class="note info">${ic('info')} This is new and not in the guide yet, so there are no scores or price estimates. Live searches below show current prices.</div>
    <div class="card list" style="margin-top:12px">
      <a class="item" target="_blank" rel="noopener" href="${ibay(q, x.kind)}" style="text-decoration:none;color:inherit"><div class="em">${ic('store')}</div><div><b>iBay Malé</b><span>Live listings</span></div><div class="arr">${ic('ext')}</div></a>
      <a class="item" target="_blank" rel="noopener" href="https://www.ebay.com/sch/i.html?${new URLSearchParams({_nkw:q})}" style="text-decoration:none;color:inherit"><div class="em">${ic('cart')}</div><div><b>eBay</b><span>New and used</span></div><div class="arr">${ic('ext')}</div></a>
      <a class="item" target="_blank" rel="noopener" href="${gsearch(q+' official price')}" style="text-decoration:none;color:inherit"><div class="em">${ic('globe')}</div><div><b>Official price</b><span>Search the maker's site</span></div><div class="arr">${ic('ext')}</div></a>
      <a class="item" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(x.t.replace(/ /g,'_'))}" style="text-decoration:none;color:inherit"><div class="em">${ic('book')}</div><div><b>Wikipedia</b><span>Specs and details</span></div><div class="arr">${ic('ext')}</div></a>
    </div>
    <a class="btn full" style="margin-top:12px" target="_blank" rel="noopener" href="https://github.com/${REPO}/issues/new?${new URLSearchParams({title:'Add to guide: '+x.t, body:`Please add **${x.t}** (${KIND_ONE(x.kind)}) to the guide.\n\nhttps://en.wikipedia.org/wiki/${encodeURIComponent(x.t.replace(/ /g,'_'))}`, labels:'add-product'})}">${ic('plus')} Ask for it to be added to the guide</a>
    <button class="btn pri big" style="margin-top:10px" data-close>Close</button>`);
  try{ const j = await (await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(x.t.replace(/ /g,'_')))).json(); const el = d.querySelector('#disc_sum'); if(el) el.textContent = (j.extract||'').slice(0,420) + ((j.extract||'').length>420?'…':''); }catch(e){ const el=d.querySelector('#disc_sum'); if(el) el.textContent=''; }
}


/* ---------- real eBay listings (weekly, eBay Browse API via GitHub Actions) ---------- */
let EBAY = null;
const eb = (kind, id) => EBAY?.items?.[kind+':'+id] || null;
const landedTot = usdInclShip => usdInclShip * G.rate * (1 + G.duty/100) * 1.08;
function ebayListingsBlock(kind, id){
  const e = eb(kind, id);
  if(!e || (!e.used && !e.new)){
    const p = getItem(kind, id), q = p.n.replace(/\s*\(.*?\)\s*/g,' ').trim() + (kind==='phone'?' unlocked':'');
    const link = c => 'https://www.ebay.com/sch/i.html?' + new URLSearchParams({_nkw:q, LH_BIN:'1', LH_ItemCondition:c, _sop:'15'});
    if(liveApi()) return `<div class="sechead"><h2>Cheapest on eBay & iBay</h2></div>${liveCheckBlock(kind,id)}`;
    return `<div class="sechead"><h2>Cheapest on eBay</h2></div><div class="card pad"><div class="small mute">${EBAY?.status==='ok' ? 'No matching shipping-priced listings in the last completed check.' : 'Verified eBay feed unavailable or incomplete. These are searches, not verified prices.'} Meanwhile, these open eBay sorted by lowest price + shipping:</div>
      <div class="wrapflex" style="margin-top:10px"><a class="btn sm ink" target="_blank" rel="noopener" href="${link('3000')}">${ic('refresh')} Cheapest used ↗</a><a class="btn sm" target="_blank" rel="noopener" href="${link('1000')}">${ic('tag')} Cheapest new ↗</a></div></div>`;
  }
  const row = (l, used) => `<a class="item" href="${esc(l.u)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="em">${ic(used?'refresh':'tag')}</div><div><b>${esc(l.t)}</b><span>${esc(l.c)} · ${usd(l.p)} + ${usd(l.s)} shipping${l.fb?` · seller ${l.fb}%`:''}</span></div><div style="text-align:right;font-weight:800;white-space:nowrap">${mvr(landedTot(l.p+l.s))}<div class="tiny" style="color:var(--brand3);font-weight:650">Open ↗</div></div></a>`;
  return `<div class="sechead"><h2>Cheapest on eBay</h2><span class="tiny mute">shipping quoted to Maldives · ${e.stale?'Stale · ':''}${e.at?new Date(e.at).toLocaleDateString():'date unknown'}</span></div>
  <div class="card list">${(e.used?.top||[]).map(l=>row(l,true)).join('')}${(e.new?.top||[]).slice(0,2).map(l=>row(l,false)).join('')}</div>
  <div class="tiny mute" style="margin-top:6px">MVR totals include shipping to the Maldives and 8% GST at ${G.rate}/$. Listings change fast, so the price may differ when you open it.</div>${liveCheckBlock(kind,id)}`;
}

/* =====================================================================
   LOOK UP ANY PRODUCT — details from Wikipedia (in the app), live prices
   from iBay + eBay through the small "live prices" server (worker/worker.js)
   ===================================================================== */
const LIVE_API_DEFAULT = '';   // set to the Worker address once it's deployed, e.g. https://jbg-live.<name>.workers.dev
const liveApi = () => (G.liveApi || LIVE_API_DEFAULT).replace(/\/+$/,'');
async function live(path, params){
  const base = liveApi(); if(!DataQuality.url(base)) throw new Error('no-server');
  const ctl = new AbortController(), t = setTimeout(()=>ctl.abort(), 12000);
  try{ const r = await fetch(base + path + '?' + new URLSearchParams(params), {signal:ctl.signal}); const j = await r.json(); if(!r.ok) throw new Error(j.error||('HTTP '+r.status)); return j; }
  finally{ clearTimeout(t); }
}
const LIVE_JUNK = /\b(case|cover|protector|tempered|glass only|charger|cable|adapter|skin|sticker|strap only|band only|box only|empty box|dummy|replica|clone|for parts|parts only|broken|not working|faulty|cracked|lcd|screen replacement|battery replacement|housing|back glass|motherboard|wanted|looking for|buying)\b/i;
function liveRelevant(title, q){
  const t = ' '+qNorm(title)+' ', tc = t.replace(/ /g,'');
  if(LIVE_JUNK.test(title)) return false;
  const toks = qNorm(q).split(' ').filter(w=>w && !['apple','samsung','google','galaxy','the','new','used'].includes(w));
  return DataQuality.matches(title,q);
}
const med = a => { const s=[...a].sort((x,y)=>x-y), m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; };
function statsOf(arr){ if(!arr.length) return null; const v = arr.map(x=>x.tot); const m = med(v); const ok = arr.filter(x=>x.tot>=m*0.45 && x.tot<=m*2.2); const v2 = ok.map(x=>x.tot); return {n:ok.length, low:Math.min(...v2), med:med(v2), top:ok.sort((a,b)=>a.tot-b.tot).slice(0,4)}; }
async function livePrices(q){
  const [ib, eu, en] = await Promise.allSettled([live('/ibay',{q}), live('/ebay',{q, cond:'used'}), live('/ebay',{q, cond:'new'})]);
  const ibItems = ib.status==='fulfilled' ? ib.value.items.filter(x=>DataQuality.url(x.u,'ibay') && DataQuality.finite(x.p,1) && liveRelevant(x.t,q)).map(x=>({...x, tot:x.p})) : null;
  const ebMap = r => r.status==='fulfilled' ? r.value.items.filter(x=>DataQuality.url(x.u,'ebay') && DataQuality.finite(x.p,0.01) && DataQuality.finite(x.s) && liveRelevant(x.t,q) && (!x.fb || x.fb>=97)).map(x=>({...x, tot:landedTot(x.p+x.s)})) : null;
  return {
    ibayNew: ibItems ? statsOf(ibItems.filter(x=>!x.used)) : undefined, ibayUsed: ibItems ? statsOf(ibItems.filter(x=>x.used)) : undefined,
    ebayUsed: ebMap(eu) ? statsOf(ebMap(eu)) : undefined, ebayNew: ebMap(en) ? statsOf(ebMap(en)) : undefined,
    at:{ibay:ib.status==='fulfilled'?DataQuality.date(ib.value.at):null,ebayUsed:eu.status==='fulfilled'?DataQuality.date(eu.value.at):null,ebayNew:en.status==='fulfilled'?DataQuality.date(en.value.at):null},
    err: {ibay: ib.status==='rejected' ? String(ib.reason?.message||ib.reason) : null, ebay: eu.status==='rejected' ? String(eu.reason?.message||eu.reason) : null},
  };
}
function liveBlock(lp, q, kindHint){
  const sec = (title, s, icn, src, note) => s===undefined ? '' : `<div class="sechead" style="margin-top:18px"><h2 style="font-size:17px">${title}</h2>${s?`<span class="tiny mute">${s.n} found · median ${mvr(s.med)}</span>`:''}</div>
    ${s ? `<div class="card list">${s.top.map(l=>`<a class="item" href="${esc(l.u)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="em">${ic(icn)}</div><div><b>${esc(l.t.slice(0,90))}</b><span>${src==='ebay'?`${esc(l.c||'')} · ${usd(l.p)} + ${usd(l.s)} shipping${l.fb?` · seller ${l.fb}%`:''}`:(l.used?'Used':'New')+' · iBay Malé'}</span></div><div style="text-align:right;font-weight:800;white-space:nowrap">${mvr(l.tot)}<div class="tiny" style="color:var(--brand3);font-weight:650">Open ↗</div></div></a>`).join('')}</div>`
      : `<div class="card pad small mute">${note}</div>`}`;
  const errNote = [lp.err.ibay?`iBay: couldn't load (${esc(lp.err.ibay)}).`:'', lp.err.ebay?`eBay: couldn't load (${esc(lp.err.ebay)}).`:''].filter(Boolean).join(' ');
  return sec('Malé · iBay new', lp.ibayNew, 'tag', 'ibay', 'No new listings found on iBay.') + sec('Malé · iBay used', lp.ibayUsed, 'refresh', 'ibay', 'No used listings found on iBay.')
    + sec('eBay used · delivered', lp.ebayUsed, 'refresh', 'ebay', 'No used eBay listings that ship to the Maldives.') + sec('eBay new · delivered', lp.ebayNew, 'tag', 'ebay', 'No new eBay listings that ship to the Maldives.')
    + (errNote?`<div class="note warn">${errNote}</div>`:'')
    + `<div class="tiny mute" style="margin-top:8px">Search results may be cached for up to 3 hours. ${Object.entries(lp.at||{}).filter(([,v])=>v).map(([k,v])=>esc(k)+': '+new Date(v).toLocaleString()).join(' · ')} eBay totals include shipping to the Maldives and 8% GST at ${G.rate}/$. Accessory and "for parts" ads are filtered out.</div>`;
}
function noServerBlock(q, kind){
  const k = kind || 'phone';
  return `<div class="card pad"><div class="small">${ic('info')} Live prices aren't switched on yet, so here are searches you can open:</div>
    <div class="wrapflex" style="margin-top:10px"><a class="btn sm ink" target="_blank" rel="noopener" href="${ibay(q, k)}">${ic('store')} iBay Malé ↗</a>
    <a class="btn sm" target="_blank" rel="noopener" href="https://www.ebay.com/sch/i.html?${new URLSearchParams({_nkw:q, LH_BIN:'1', LH_ItemCondition:'3000', _sop:'15'})}">${ic('refresh')} eBay cheapest used ↗</a>
    <a class="btn sm" target="_blank" rel="noopener" href="https://www.ebay.com/sch/i.html?${new URLSearchParams({_nkw:q, LH_BIN:'1', LH_ItemCondition:'1000', _sop:'15'})}">${ic('tag')} eBay cheapest new ↗</a></div></div>`;
}

/* ---------- Wikipedia lookup ---------- */
const WIKI = 'https://en.wikipedia.org/w/api.php';
async function wikiFind(q){
  const j = await (await fetch(WIKI + '?' + new URLSearchParams({action:'query', list:'search', srsearch:q, srlimit:'6', format:'json', origin:'*'}))).json();
  const hits = (j.query?.search||[]).map(h=>h.title).filter(t=>!/^list of|disambiguation/i.test(t));
  const qt = qNorm(q).split(' ');
  const exact = hits.find(t=>qt.every(w=>qNorm(t).replace(/ /g,'').includes(w))) || hits.find(t=>qt.filter(w=>qNorm(t).replace(/ /g,'').includes(w)).length>=Math.ceil(qt.length/2));
  return exact ? {title:exact, exact:true} : null;
}
async function wikiSeries(q){
  // fall back to the series or brand article, e.g. "RedmiBook Pro 14" → "RedmiBook" / "Redmi"
  const words = q.trim().split(/\s+/);
  for(let n = words.length-1; n>=1; n--){
    const t = words.slice(0,n).join(' ');
    const j = await (await fetch(WIKI + '?' + new URLSearchParams({action:'query', list:'search', srsearch:t, srlimit:'3', format:'json', origin:'*'}))).json();
    const hit = (j.query?.search||[]).map(h=>h.title).find(x=>qNorm(x).replace(/ /g,'').includes(qNorm(words[0]).replace(/ /g,'').slice(0,5)) && !/^list of/i.test(x));
    if(hit) return {title:hit, exact:false};
  }
  return null;
}
function cleanWiki(s){
  return s.replace(/<ref[^>]*\/>/g,'').replace(/<ref[\s\S]*?<\/ref>/g,'').replace(/<!--[\s\S]*?-->/g,'')
    .replace(/\{\{(?:convert|cvt)\|([\d.]+)\|([a-z]+)[^}]*\}\}/gi,'$1 $2').replace(/\{\{(?:ubl|plainlist|unbulleted list|flatlist)\|?/gi,'').replace(/\{\{nowrap\|([^}]*)\}\}/gi,'$1')
    .replace(/\{\{[^{}]*\}\}/g,'').replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g,'$1').replace(/\[https?:\S+ ([^\]]+)\]/g,'$1')
    .replace(/<br\s*\/?>/gi,', ').replace(/<[^>]+>/g,'').replace(/'''?/g,'').replace(/^\s*[*|]\s*/gm,'').replace(/\}\}/g,'').replace(/\s*\n\s*/g,', ').replace(/(, )+/g,', ').replace(/^, |, $/g,'').trim();
}
async function wikiDetails(title){
  const [sum, parse] = await Promise.all([
    fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_'))).then(r=>r.json()).catch(()=>({})),
    fetch(WIKI + '?' + new URLSearchParams({action:'parse', page:title, prop:'wikitext', section:'0', format:'json', origin:'*', redirects:'1'})).then(r=>r.json()).catch(()=>({})),
  ]);
  const wt = parse.parse?.wikitext?.['*'] || '';
  const F = [['Released',/^(?:released|release_date|first_release|availability|launch)$/],['Price',/^(?:price|introductory_price|retail_price|msrp)$/],['Chip',/^(?:soc|chipset|cpu|processor)$/],['RAM',/^(?:memory|ram)$/],['Storage',/^(?:storage)$/],['Display',/^(?:display|screen)$/],['Camera',/^(?:rear_camera|camera|primary_camera|sensor)$/],['Battery',/^(?:battery)$/],['System',/^(?:os|operatingsystem|operating_system|platform)$/],['Weight',/^(?:weight|mass)$/]];
  const specs = []; const lines = wt.split(/\n\s*\|/);
  for(const [lab, re] of F){ const l = lines.find(x=>{ const k=x.split('=')[0].trim().toLowerCase().replace(/\s+/g,'_'); return re.test(k); }); if(l){ const v = cleanWiki(l.slice(l.indexOf('=')+1)).slice(0,160); if(v && v.length>1) specs.push([lab, v]); } }
  return {title, extract:sum.extract||'', desc:sum.description||'', img:sum.originalimage?.source||sum.thumbnail?.source||'', url:sum.content_urls?.mobile?.page || 'https://en.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_')), specs};
}

/* ---------- the "look up online" page ---------- */
function guessKind(q){
  const s = qNorm(q);
  if(/\b(book|laptop|notebook|thinkpad|ideapad|vivobook|zenbook|rog|tuf|legion|pavilion|envy|spectre|omen|victus|inspiron|xps|latitude|aspire|swift|nitro|predator|surface laptop|chromebook|macbook)\b/.test(s) || /book/.test(s.replace(/ /g,''))) return 'laptop';
  if(/\b(ipad|tab|pad|tablet)\b/.test(s)) return 'tablet';
  if(/\b(watch|band|fit)\b/.test(s)) return 'watch';
  if(/\b(airpods|buds|earbuds|headphones?|speaker|wh|wf|jbl|bose)\b/.test(s)) return 'audio';
  if(/\b(ps\d|playstation|xbox|switch|steam deck|quest)\b/.test(s)) return 'console';
  if(/\b(canon|nikon|fujifilm|sony a|alpha|lumix|gopro|insta360|dji|osmo|camera|eos|instax)\b/.test(s)) return 'camera';
  return 'phone';
}
function specLinks(q, kind){
  const L = [];
  if(['phone','tablet','watch'].includes(kind)) L.push(['GSMArena', 'https://www.gsmarena.com/res.php3?sSearch='+encodeURIComponent(q)]);
  if(kind==='laptop') L.push(['Notebookcheck', 'https://www.notebookcheck.net/Search.8222.0.html?'+new URLSearchParams({q})]);
  if(kind==='camera') L.push(['DPReview', gsearch('dpreview '+q+' specifications')]);
  L.push(['Official site', gsearch(q+' official specifications')], ['Reviews', gsearch(q+' review')]);
  return `<div class="wrapflex" style="margin-top:10px">${L.map(([n,h])=>`<a class="btn sm" target="_blank" rel="noopener" href="${h}">${n} ↗</a>`).join('')}</div>`;
}
function viewWeb(){
  const w = G.web || {}; const q = w.q || '';
  setTimeout(()=>loadWeb(q), 0);
  return `<button class="back" data-g="webback">${ic('chevL')} Back</button>
  <div class="card dhero"><div class="im" id="web_im" style="height:150px;font-size:56px;color:var(--brand3)">${ic(CAT_IC[guessKind(q)])}</div><div class="mute small" style="margin-top:10px">Not in the guide · looked up online</div><h1 id="web_t">${esc(q)}</h1><div class="small mute" id="web_d"></div></div>
  <div id="web_specs"><div class="card pad small mute" style="margin-top:12px">${ic('book')} Looking up details on Wikipedia…</div></div>
  <div class="sechead"><h2>Prices right now</h2></div>
  <div id="web_prices">${liveApi()?`<div class="card pad small mute">${ic('refresh')} Checking iBay and eBay…</div>`:noServerBlock(q, guessKind(q))}</div>
  <a class="btn full" style="margin-top:16px" target="_blank" rel="noopener" href="https://github.com/${REPO}/issues/new?${new URLSearchParams({title:'Add to guide: '+q, body:`Please add **${q}** to the guide.`, labels:'add-product'})}">${ic('plus')} Ask for it to be added to the guide</a>
  <div class="tiny mute" style="margin-top:10px">Details come from Wikipedia and may be incomplete. Products in the guide also get scores, estimates, history and comparisons.</div>`;
}
async function loadWeb(q){
  const mine = () => G.tab==='web' && G.web?.q===q;
  const kind = guessKind(q);
  wikiFind(q).then(h=> h || wikiSeries(q)).then(h=> h ? wikiDetails(h.title).then(d=>({...d, exact:h.exact})) : null).then(d=>{
    if(!mine()) return; const sp = $('#web_specs');
    if(!d){ sp.innerHTML = `<div class="card pad" style="margin-top:12px"><div class="small mute">${ic('info')} Wikipedia doesn't have "${esc(q)}". Full specs are on these sites:</div>${specLinks(q, kind)}</div>`; iconize(sp); return; }
    if(!d.exact){ sp.innerHTML = `<div class="card pad" style="margin-top:12px"><div class="small mute">${ic('info')} Wikipedia has no page for this exact model. About the <b>${esc(d.title)}</b> range:</div>${d.extract?`<p class="small" style="margin:10px 0 0">${esc(d.extract.slice(0,360))}${d.extract.length>360?'…':''}</p>`:''}<div class="small mute" style="margin-top:10px">Exact specs for "${esc(q)}":</div>${specLinks(q, kind)}</div>`; iconize(sp); return; }
    $('#web_t').textContent = d.title; $('#web_d').textContent = d.desc;
    if(d.img) $('#web_im').innerHTML = `<img src="${esc(d.img)}" alt="${esc(d.title)}" referrerpolicy="no-referrer" onerror="this.parentNode.innerHTML='${ic('image').replace(/"/g,'&quot;')}'">`;
    sp.innerHTML = `<div class="card pad" style="margin-top:12px">${d.extract?`<p class="small" style="margin:0 0 12px">${esc(d.extract.slice(0,600))}${d.extract.length>600?'…':''}</p>`:''}
      ${d.specs.length?`<dl class="specs">${d.specs.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}
      <div class="tiny mute" style="margin-top:10px">From <a href="${esc(d.url)}" target="_blank" rel="noopener">Wikipedia ↗</a></div>${d.specs.length<3?specLinks(q, kind):''}</div>`;
    iconize(sp);
  }).catch(()=>{ if(mine()) $('#web_specs').innerHTML = `<div class="card pad small mute" style="margin-top:12px">${ic('alert')} Couldn't reach Wikipedia. Check your connection.</div>`; });
  if(!liveApi()) return;
  live('/specs',{q}).then(s=>{
    if(!mine()) return;
    const im = $('#web_im'), pic = s.icecat?.images?.[0] || s.ebay?.images?.[0];
    if(im && pic && !im.querySelector('img')){ im.style.position='relative'; im.innerHTML = `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()"><div class="tiny mute" style="position:absolute;bottom:6px">photo: ${s.icecat?.images?.[0]?'Icecat (from the brand)':'an eBay listing'}</div>`; }
    const blocks = [];
    if(s.icecat?.specs?.length) blocks.push(`<div class="card pad" style="margin-top:12px"><h3>${esc(s.icecat.title||'Specifications')}</h3><dl class="specs">${s.icecat.specs.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><div class="tiny mute" style="margin-top:8px">${ic('check')} Brand-approved data sheet from Open Icecat</div></div>`);
    if(s.ebay?.aspects?.length) blocks.push(`<div class="card pad" style="margin-top:12px"><h3>From eBay listings</h3><dl class="specs">${s.ebay.aspects.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><div class="tiny mute" style="margin-top:8px">${ic('info')} Entered by sellers on ${s.ebay.listings} listing${s.ebay.listings>1?'s':''}, so double-check before buying.</div></div>`);
    if(blocks.length){ const el = document.createElement('div'); el.innerHTML = blocks.join(''); $('#web_specs').after(el); iconize(el); }
  }).catch(()=>{});
  livePrices(q).then(lp=>{ if(!mine()) return; const el=$('#web_prices'); el.innerHTML = liveBlock(lp, q); iconize(el);
      const im = $('#web_im'), pic = [...(lp.ebayNew?.top||[]), ...(lp.ebayUsed?.top||[])].find(x=>x.img)?.img;
      if(im && pic && !im.querySelector('img')) im.innerHTML = `<img src="${esc(pic)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()"><div class="tiny mute" style="position:absolute;bottom:6px">photo from an eBay listing</div>`, im.style.position='relative'; })
    .catch(e=>{ if(mine()) $('#web_prices').innerHTML = `<div class="note warn">Couldn't check live prices (${esc(e.message)}).</div>` + noServerBlock(q, kind); });
}
/* live check on catalogue product pages */
async function liveCheck(kind, id){
  const p = getItem(kind, id), box = $('#live_'+kind+'_'+id); if(!box) return;
  box.innerHTML = `<div class="card pad small mute">${ic('refresh')} Checking iBay and eBay right now…</div>`;
  const q = p.n.replace(/\s*\(.*?\)\s*/g,' ').replace(/"/g,'').trim();
  try{ const lp = await livePrices(q); box.innerHTML = liveBlock(lp, q); }catch(e){ box.innerHTML = `<div class="note warn">Couldn't check live prices (${esc(e.message)}).</div>`; }
  iconize(box);
}
function liveCheckBlock(kind, id){
  if(!liveApi()) return '';
  return `<div id="live_${kind}_${id}"><button class="btn full" style="margin-top:14px" data-g="livecheck" data-k="${kind}" data-v="${id}">${ic('refresh')} Check live prices on iBay and eBay now</button></div>`;
}

/* =====================================================================
   UI (step-by-step)
   ===================================================================== */
const EMOJI = {fortnite:'🪂',valorant:'🎯',cs2:'🔫',mc:'⛏️',roblox:'🧱',lol:'🧙',apex:'🦾',cod:'💥',gtav:'🚗',rdr2:'🤠',cp2077:'🌃',elden:'🗡️',bg3:'🎲',
  wukong:'🐒',starfield:'🚀',fc:'⚽',msfs:'✈️',xplane:'🛩️',forza:'🏎️',helldivers:'🪖',marvelr:'🦸',pubg:'🎒',
  office:'📄',ps:'🖼️',video:'🎬',blender:'🧊',cad:'📐',obs:'📡',unreal:'🕹️',ai:'🤖',code:'💻'};
const LOOKS = [
  {id:'1080-60',  n:'Smooth',       d:'1080p · 60 fps',  em:'🙂', res:'1080', fps:'60'},
  {id:'1080-144', n:'Competitive',  d:'1080p · 144 fps', em:'⚡', res:'1080', fps:'144'},
  {id:'1440-60',  n:'Sharp',        d:'1440p · 60 fps',  em:'✨', res:'1440', fps:'60'},
  {id:'1440-120', n:'Sharp & fast', d:'1440p · 120 fps', em:'🚀', res:'1440', fps:'120'},
  {id:'2160-60',  n:'4K',           d:'4K · 60 fps',     em:'🖥️', res:'2160', fps:'60'},
];
const USES = [
  {id:'gaming',   n:'Gaming',            d:'Best FPS for the money', em:'🎮'},
  {id:'balanced', n:'Gaming + streaming',d:'Stronger processor',     em:'📡'},
  {id:'work',     n:'Work & creative',   d:'Editing, 3D, coding',    em:'💼'},
];
const PRESETS = [400,600,800,1000,1500,2000,3000];
const UI = {open:null, pbForm:false};
