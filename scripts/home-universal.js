 'use strict';
// Homepage feature. Shared by the full storefront and the homepage-only refresh.
// Kit folders: one per interest, each showing a real product cover, name and price from the catalog.
const FOLDERS=[['Websites','website-prompts','#ffe14d'],['Video','motion-with-code','#f598f2'],['Social Media','carousel-studio','#9dcbff'],['Finance','profitpulse','#a8f0c6'],['Planning','wedding-decision-kit','#ff9f8e']];
// [label, catalog category, section id the catalog filter reads from the link hash, colour]
const INTENTS=[['A website','Websites','websites','#ffe14d'],['A video','Video','video','#f598f2'],['Social posts','Social Media','social-media','#9dcbff'],['Business numbers','Finance','finance','#a8f0c6'],['A life plan','Planning','planning','#ff9f8e']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
 const all=require('./storefront-catalog').products();
 const from=require('./home-convert').fromPrice(all);
 const count=cat=>all.filter(p=>p.category===cat).length;
 const folders=FOLDERS.map(([cat,slug,color],i)=>{const p=all.find(x=>x.slug===slug);if(!p)throw Error('Hero folder product missing: '+slug);
  return `<a class="hf-folder" href="${p.href}" data-hf-folder data-pos="${i}" style="--hf:${color};--t:${i*19}%" aria-label="${esc(p.name)}, ${esc(p.price)}"><span class="hf-tab">${esc(cat)} <b>${count(cat)}</b></span><span class="hf-body"><span class="hf-window"><img src="${p.cover}" width="1200" height="800" alt=""${i?' loading="lazy"':''}></span><span class="hf-meta"><span class="hf-name">${esc(p.name)}</span><span class="hf-price">${esc(p.price)} <i aria-hidden="true">↗</i></span></span></span></a>`;}).join('');
 return `<section class="home-hero home-universal hf-hero" aria-labelledby="home-feature-title">
<div class="uh-copy"><span class="eyebrow">${all.length} READY-MADE KITS · FROM ${from}</span><h1 id="home-feature-title">Skip the blank page.<br><mark>Start with a kit.</mark></h1><p class="uh-intro">Prompts, templates and code that are already done, for your videos, websites, posts and money plans. <b>See every file before you pay.</b> Pay once, download in minutes.</p><div class="hf-intents"><p id="hf-intents-label">What do you want to make?</p><div role="group" aria-labelledby="hf-intents-label">${INTENTS.map(([label,cat,id,color])=>`<a href="#${id}" data-catalog-category="${cat}" style="--hf:${color}">${label} <span aria-hidden="true">+</span></a>`).join('')}</div></div><div class="uh-actions"><a class="button" href="#start">Find my kit in 10 seconds <span aria-hidden="true">→</span></a><a class="uh-secondary" href="#catalog">Browse all ${all.length} kits <span aria-hidden="true">↓</span></a></div><ul class="uh-trust" aria-label="Why buy here"><li>Instant download</li><li>UPI, cards, netbanking</li><li>No subscription</li></ul></div>
<div class="hf-art" data-hero-folders><div class="hf-stage"><div class="hf-stack">${folders}</div></div><ul class="hf-tiles" aria-label="Shopping at PromptPack"><li style="--hf:#ffe14d"><b>${all.length}</b><span>kits to browse</span></li><li style="--hf:#a8f0c6"><b>1×</b><span>pay once, keep the files</span></li><li style="--hf:#9dcbff"><b>↓</b><span>preview before you buy</span></li></ul></div>
</section>`;}
function upgrade(html){
 const match=/<(div|section) class="home-hero[^"]*"[^>]*>/.exec(html);
 if(!match)throw Error('Homepage hero not found');
 const tag=match[1],tokens=new RegExp('<(/?)'+tag+'\\b[^>]*>','g');tokens.lastIndex=match.index;
 let depth=0,end=0,t;
 while((t=tokens.exec(html))){depth+=t[1]?-1:1;if(depth===0){end=tokens.lastIndex;break;}}
 if(!end)throw Error('Homepage hero boundary not found');
 html=html.slice(0,match.index)+render()+html.slice(end);
 html=html.replace(/<link rel="stylesheet" href="\/assets\/home-zerocut\.css[^"]*">/g,'');
 html=html.replace(/<link rel="stylesheet" href="\/assets\/hero-stage\.css[^"]*">/g,'').replace(/<script src="\/assets\/hero-stage\.js[^"]*" defer><\/script>/g,'');
 if(!html.includes('/assets/home-universal.css'))html=html.replace('</head>','<link rel="stylesheet" href="/assets/home-universal.css"></head>');
 if(!html.includes('/assets/home-universal.js'))html=html.replace('</head>','<script src="/assets/home-universal.js" defer></script></head>');
 if(!html.includes('/assets/home-folders.css'))html=html.replace('</head>','<link rel="stylesheet" href="/assets/home-folders.css"></head>');
 return html;
}
module.exports={render,upgrade};
