// Concept clips for the Faceless Video Agent (coming soon). Generated for PromptPack with Google Veo from our own
// prompts and stills (product-build/gen-assets); compressed copies live in assets/video-agent/. Upload with
// scripts/upload-media.js. Played only while on screen by assets/inview-video.js.
const MEDIA = 'https://media.promptpack.tech';
const STYLES = [
  ['doodle', 'Stick-figure doodle'],
  ['map', 'Map reveal'],
  ['isometric', 'Isometric world'],
  ['paper', 'Paper stop-motion'],
  ['comic', 'Comic panel'],
  ['watercolor', 'Watercolour storybook'],
];
const clip = (file, label, w = 640, h = 360) =>
  `<video muted loop playsinline preload="none" width="${w}" height="${h}" data-inview="${MEDIA}/assets/video-agent/${file}.mp4" poster="/assets/video-agent/${file}.webp" aria-label="${label}"></video>`;
const tiles = () => STYLES.map(([file, label]) => `<figure class="va-tile">${clip(file, `${label} concept clip`)}<figcaption>${label}</figcaption></figure>`).join('');
const cover = () => clip('cover', 'Faceless Video Agent concept animation', 640, 480);

// Homepage band, placed after the catalog.
const band = () => `<section class="va-band" aria-labelledby="va-band-title"><div class="va-copy"><span class="eyebrow">Coming soon</span><h2 id="va-band-title">Faceless Video Agent</h2><p>Pick a topic and a style. Claude researches, writes and animates the video, and you review it before anything is uploaded.</p><a class="va-cta" href="/youtube-video-agent/">Join the waitlist <span aria-hidden="true">↗</span></a><small>Concept clips made with Google Veo. Final styles may change.</small></div><div class="va-reel">${tiles()}</div></section>`;

module.exports = {STYLES, tiles, cover, band};
