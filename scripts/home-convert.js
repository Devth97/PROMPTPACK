'use strict';
// Homepage conversion sections, modelled on how promptbase.shop sells (proof of output, a "start here" guide, a
// free signup) but built only from PromptPack's own work. Persuasion stays honest: no invented numbers, timers,
// stock counts or reviews. Add a buyer count only from real order data. The risk-reversal copy must match /refund/.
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

// Lowest US$ price in the catalog, e.g. "US$8.50" (the "from" anchor in the hero and sticky bar).
const fromPrice = products => {
  const usd = products.map(p => /^US\$([\d.]+)/.exec(p.price)).filter(Boolean).map(m => +m[1]);
  return usd.length ? 'US$' + Math.min(...usd).toFixed(2).replace(/\.00$/, '') : '';
};

// Before the catalog: one small first step (pick your goal) for visitors who don't want to browse every kit.
function before(products) {
  const by = Object.fromEntries(products.map(p => [p.slug, p]));
  const starters = STARTERS.filter(s => by[s[1]]).map(([goal, slug]) => {
    const p = by[slug];
    return `<a class="hc-start" href="${p.href}"><span class="hc-goal">${esc(goal)}</span><span class="hc-pick"><img src="${p.cover}" width="96" height="64" loading="lazy" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.price)} · pay once</small></span></span><span class="hc-go" aria-hidden="true">→</span></a>`;
  }).join('');
  return `<!-- home-start:start --><section class="hc-starter" id="start" aria-labelledby="hc-starter-title"><div class="hc-head"><span class="eyebrow">Start here</span><h2 id="hc-starter-title">Find your kit in 10 seconds.</h2><p>Tap the line that sounds most like you. You will see exactly what is inside before you pay anything.</p></div><div class="hc-starts">${starters}</div><p class="hc-or">None of these? <a href="#catalog">Browse all ${products.length} kits ↓</a></p></section><!-- home-start:end -->`;
}

// After the catalog: proof of output, why a kit beats the alternatives (with honest risk reversal), free signup.
function render(products) {
  const by = Object.fromEntries(products.map(p => [p.slug, p]));
  const work = WORK.filter(w => by[w[2]]).map(([src, poster, slug, what, tall]) => {
    const p = by[slug];
    return `<figure class="hc-work${tall ? ' tall' : ''}"><video muted loop playsinline preload="none" data-inview="${MEDIA}${src}" poster="${poster}" aria-label="${esc(what)}"></video><figcaption><span>${esc(what)}</span><a href="${p.href}">Made with ${esc(p.name)} · ${esc(p.price)} <b aria-hidden="true">↗</b></a></figcaption></figure>`;
  }).join('');
  return `<!-- home-convert:start --><section class="hc-proof" aria-labelledby="hc-proof-title"><div class="hc-head"><span class="eyebrow">The work</span><h2 id="hc-proof-title">Made with our kits. Not stock footage.</h2><p>Every clip here was made with a kit you can buy today. Tap one to see which kit, and what it costs.</p></div><div class="hc-wall">${work}</div></section>
<section class="hc-why" aria-labelledby="hc-why-title"><div class="hc-head"><span class="eyebrow">Why a kit</span><h2 id="hc-why-title">Skip the part where you start from nothing.</h2><p>The hardest part of any project is the blank page. A kit hands you a finished starting point, so your time goes into your idea instead.</p></div><div class="hc-compare"><div class="hc-col"><h3>Starting from scratch</h3><ul><li>A blank page and a lot of trial and error</li><li>Tutorials that skip the hard parts</li><li>No example of what good looks like</li></ul></div><div class="hc-col"><h3>Hiring someone</h3><ul><li>Days of waiting for a first draft</li><li>Paying again for every change</li><li>You never learn how it was done</li></ul></div><div class="hc-col win"><span class="hc-badge">The fast way</span><h3>A PromptPack kit</h3><ul><li>Start today, right after you download</li><li>Pay once, reuse it on every project</li><li>See every file before you pay</li></ul><a class="hc-win-cta" href="#start">Find my kit <span aria-hidden="true">→</span></a></div></div><ul class="hc-trust" aria-label="Buying from PromptPack"><li><b>Secure checkout</b><span>UPI, cards and netbanking</span></li><li><b>Instant download</b><span>Your files arrive right after payment</span></li><li><b>Covered if it fails</b><span>Download fails or a file won't open? We fix it or refund you in full. <a href="/refund/">Refund policy</a></span></li><li><b>No subscription</b><span>One payment. The files are yours to keep.</span></li></ul></section>
<section class="hc-drop" aria-labelledby="hc-drop-title"><div><span class="eyebrow">Free</span><h2 id="hc-drop-title">Not ready to buy? Get the free templates.</h2><p>We email you when a new free template or prompt goes up. No spam. Reply &quot;stop&quot; any time and we will take you off the list.</p></div><form class="hc-form" data-waitlist="Free templates" data-message="Free template signup: please email me new free templates and prompts." novalidate><label for="hc-email">Your email</label><div class="hc-row"><input id="hc-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><input class="hc-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit">Send me the freebies</button></div><p role="status" aria-live="polite"></p><a href="/learn/">Or browse the free templates now →</a></form></section><!-- home-convert:end -->`;
}

// Sticky bar: appears once the hero is out of view (assets/home-sticky.js), hides near the footer.
const sticky = products => `<!-- home-sticky:start --><div class="hc-sticky" data-hc-sticky><span><b>${products.length} ready-made kits</b> from ${fromPrice(products)}<i class="hc-s-more"> · pay once, keep the files</i></span><a href="#start">Find my kit <span aria-hidden="true">→</span></a></div><!-- home-sticky:end -->`;

module.exports = {render, before, sticky, fromPrice, WORK, STARTERS};
