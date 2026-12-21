'use strict';
// Homepage conversion sections, modelled on how promptbase.shop sells (proof of output, a "start here" guide and a
// free signup) but built only from PromptPack's own work. No invented numbers: add a buyer count here only from
// real order data.
const MEDIA = 'https://media.promptpack.tech';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

// [clip path, poster, made-with product slug, what it is, vertical?]
const WORK = [
  ['/assets/product-previews/juno-pixel-ep02.mp4', '/assets/product-previews/juno-pixel-ep02.jpg', 'motion-with-code', 'Animated character episode', true],
  ['/assets/product-previews/motion-with-code-reel.mp4', '/assets/product-previews/motion-with-code-reel-poster.jpg', 'motion-with-code', 'Motion-graphics reel, made in code', true],
  ['/assets/product-promos/website-prompts-launch.mp4', '/assets/product-promos/website-prompts-launch.webp', 'website-prompts', '3D scroll website launch film', false],
  ['/assets/product-previews/carousel-promo-wide.mp4', '/assets/product-previews/carousel-promo-wide-poster.jpg', 'carousel-studio', 'Carousel posts in one locked style', false],
];

// Goal -> the kit we point people to first.
const STARTERS = [
  ['I want to make videos without filming myself', 'motion-with-code'],
  ['I need a website that looks expensive', 'website-prompts'],
  ['I want to post better carousels every week', 'carousel-studio'],
  ['I sell online and want to know my real profit', 'profitpulse'],
  ['I want a cleaner checkout for my store', 'zerocut-checkout'],
  ['I am planning a wedding', 'wedding-decision-kit'],
];

function render(products) {
  const by = Object.fromEntries(products.map(p => [p.slug, p]));
  const work = WORK.filter(w => by[w[2]]).map(([src, poster, slug, what, tall]) => {
    const p = by[slug];
    return `<figure class="hc-work${tall ? ' tall' : ''}"><video muted loop playsinline preload="none" data-inview="${MEDIA}${src}" poster="${poster}" aria-label="${esc(what)}"></video><figcaption><span>${esc(what)}</span><a href="${p.href}">Made with ${esc(p.name)} · ${esc(p.price)} <b aria-hidden="true">↗</b></a></figcaption></figure>`;
  }).join('');
  const starters = STARTERS.filter(s => by[s[1]]).map(([goal, slug]) => {
    const p = by[slug];
    return `<a class="hc-start" href="${p.href}"><span class="hc-goal">${esc(goal)}</span><span class="hc-pick"><img src="${p.cover}" width="96" height="64" loading="lazy" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.price)} · pay once</small></span></span><span class="hc-go" aria-hidden="true">→</span></a>`;
  }).join('');
  return `<!-- home-convert:start --><section class="hc-proof" aria-labelledby="hc-proof-title"><div class="hc-head"><span class="eyebrow">The work</span><h2 id="hc-proof-title">Made with our kits. Not stock footage.</h2><p>Every clip here was made with a kit you can buy today. Tap one to see which kit, and what it costs.</p></div><div class="hc-wall">${work}</div></section>
<section class="hc-starter" aria-labelledby="hc-starter-title"><div class="hc-head"><span class="eyebrow">Start here</span><h2 id="hc-starter-title">Which kit should I start with?</h2><p>Pick the line that sounds like you. Each page shows exactly what is inside before you pay.</p></div><div class="hc-starts">${starters}</div></section>
<section class="hc-drop" aria-labelledby="hc-drop-title"><div><span class="eyebrow">Free</span><h2 id="hc-drop-title">Not ready to buy? Get the free templates.</h2><p>We email you when a new free template or prompt goes up. No spam. Reply &quot;stop&quot; any time and we will take you off the list.</p></div><form class="hc-form" data-waitlist="Free templates" data-message="Free template signup: please email me new free templates and prompts." novalidate><label for="hc-email">Your email</label><div class="hc-row"><input id="hc-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><input class="hc-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit">Send me the freebies</button></div><p role="status" aria-live="polite"></p><a href="/learn/">Or browse the free templates now →</a></form></section><!-- home-convert:end -->`;
}

module.exports = {render, WORK, STARTERS};
