const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const hero=require('../scripts/home-universal');
const catalog=require('../scripts/storefront-catalog');
test('homepage hero shows one kit folder per interest and links to category discovery',()=>{
 const home=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),rendered=hero.render();
 // optimize-html adds responsive srcset to product covers, so compare the hero up to the first image.
 assert(home.includes(rendered.slice(0,rendered.indexOf('<img'))));
 assert.match(rendered,/Skip the blank page/);assert.match(rendered,/href="#start">Find my kit/);assert.match(rendered,/href="#catalog">Browse all \d+ kits/);assert.match(rendered,/FROM US\$\d/);
 for(const category of ['websites','video','social-media','finance','planning'])assert(rendered.includes('href="#'+category+'"'),'intent chip for '+category);
 const folders=[...rendered.matchAll(/class="hf-folder" href="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(folders.length,5,'one folder per interest');
 const products=catalog.products();
 for(const href of folders)assert(products.some(p=>p.href===href),'folder links to a real product: '+href);
 assert(!/checkout\//.test(rendered),'hero links to product pages, not straight to checkout');
 assert(rendered.includes('data-hero-folders'));assert(!rendered.includes('hf-motion'));
 assert(rendered.includes('<b>'+products.length+'</b><span>kits to browse'));
 assert(home.includes('/assets/home-universal.js?v='));assert(home.includes('/assets/home-folders.css?v='));
 assert(!home.includes('/assets/home-zerocut.css'));assert(home.includes('/assets/home-universal.css?v='));assert(!home.includes('data-hero-stage'));
 // Same pipeline as scripts/build-storefront-grid.js: re-running it must not change the page.
 assert.equal(require('../scripts/optimize-html').optimize(hero.upgrade(home)),home,'Hero update must be repeatable');
});
