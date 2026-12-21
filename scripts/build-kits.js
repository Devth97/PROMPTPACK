'use strict';
// /kits/: the home page's unified catalog (search, interest filter, pills, card grid) as its own page.
// Same component as the home catalog (scripts/storefront-catalog.js), so new products appear in both.
const catalog = require('./storefront-catalog');

module.exports = function buildKits({page, write, origin}) {
  const all = catalog.products();
  // Standalone page: the catalog heading becomes the page's h1.
  const body = catalog.render()
    .replace(/<h2 id="catalog-heading">([\s\S]*?)<\/h2>/, '<h1 id="catalog-heading">$1</h1>')
    .replace('<span class="eyebrow">Your next good idea starts here</span>', '<span class="eyebrow">All kits · one page</span>');
  const schema = {'@context': 'https://schema.org', '@type': 'CollectionPage', name: 'All PromptPack kits', url: origin + '/kits/',
    mainEntity: {'@type': 'ItemList', numberOfItems: all.length, itemListElement: all.map((p, i) => ({'@type': 'ListItem', position: i + 1, name: p.name, url: origin + p.href}))}};
  const html = page(
    'All Kits: Planning, Finance, Websites, Video & Social | PromptPack',
    `Browse all ${all.length} PromptPack kits on one page. Search or filter by interest: planning workbooks, finance toolkits, website prompts, video and carousel kits.`,
    '/kits/', `<div class="kits-page">${body}<a class="kits-soon" href="/youtube-video-agent/"><span>Coming soon</span><b>Faceless Video Agent</b> Make long faceless YouTube videos with Claude. Join the waitlist →</a></div>`, schema)
    .replace('id="main" class="wrap"', 'id="main" class="home-wrap"')
    .replace('</head>', '<link rel="stylesheet" href="/assets/home.css"><link rel="stylesheet" href="/assets/storefront-grid.css"><script src="/assets/card-preview.js" defer></script><style>.kits-page{padding-top:24px}.kits-page h1#catalog-heading{margin:0}.kits-soon{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:32px 0 48px;padding:18px 20px;background:#fff;border:2px dashed var(--ink);border-radius:12px;text-decoration:none;font-size:15px;line-height:1.5}.kits-soon span{font-size:10px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;background:var(--ink);color:#fff;padding:3px 7px;border-radius:4px}</style></head>');
  write('kits/index.html', html);
  return '/kits/';
};
