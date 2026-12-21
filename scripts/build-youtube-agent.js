'use strict';
// /youtube-video-agent/: waitlist page for a PromptPack kit that is still being built.
// Copy, diagram and structure are PromptPack's own. No price, release date, channel stats or earnings claims
// until the kit exists; signups go to the owner inbox via /api/chat (assets/waitlist.js).
const NAME = 'Faceless Video Agent';
const URL = '/youtube-video-agent/';

const steps = [
  ['Pick a topic', 'Search your niche for long videos that out-perform their channel, so you start from proven interest.', 'YouTube Data API'],
  ['Write the script', 'Claude drafts an outline, then writes it out section by section in your channel’s voice.', 'Claude'],
  ['Check the facts', 'Every name, date and number is checked against sources before anything is drawn.', 'Perplexity or your own sources'],
  ['Animate the scenes', 'Claude writes each scene as code in one consistent visual style, then renders it to video.', 'Claude + HyperFrames'],
  ['Fill the gaps', 'Shots that should not be drawn come from licensed stock libraries.', 'Pexels, Pixabay'],
  ['Voice and music', 'A narration track with word timings, plus a music bed mixed under it.', 'ElevenLabs or your own voice, Suno'],
  ['Render and encode', 'Scenes are joined, audio levelled and the final file encoded for upload.', 'FFmpeg'],
  ['Thumbnail and upload', 'Three thumbnail options, then an upload as a private video for you to review and publish.', 'Image model, YouTube upload tool'],
];
const planned = [
  ['Field guide (PDF)', 'The whole workflow written out, with a diagram per chapter and every prompt ready to paste.'],
  ['Claude Code project', 'A folder you open in Claude Code: type a title, choose a style, review the preview, get the video.'],
  ['Visual style packs', 'Art direction, scene templates and render settings Claude follows so every scene matches.'],
  ['Setup check', 'A script that confirms Node.js, FFmpeg and each key are in place before your first render.'],
];
const keys = [
  ['Needed', 'Claude (a Claude plan for Claude Code, or an Anthropic API key)'],
  ['Needed', 'A voice: ElevenLabs, or record your own narration'],
  ['Needed', 'An image model for thumbnails'],
  ['Optional', 'YouTube Data API, Perplexity, Pexels and Pixabay for research, fact checks and stock shots'],
];
const faq = [
  ['Is it ready?', 'Not yet. We are building and testing it now. Join the waitlist and we will email you once when it launches.'],
  ['How much will it cost?', 'The price is not set yet. Waitlist members hear it first, before launch, with no obligation to buy.'],
  ['Do I need to show my face?', 'No. The videos are narrated and animated, so nobody needs to appear on camera.'],
  ['Do I need to code?', 'You will run a few commands we write out for you. Claude Code does the coding inside the project.'],
  ['What else will I pay for?', 'You use your own accounts for Claude, voice, images and any optional services, and pay those providers directly. No PromptPack key is included.'],
  ['Will YouTube allow automated videos?', 'YouTube does not monetize inauthentic content, such as mass-produced or repetitive videos. The guide will cover how to keep each video original, researched and reviewed by you before it goes live.'],
  ['Will I get views or income?', 'Nobody can promise that. Results depend on your niche, your topics and the quality of each video.'],
];

const css = `.yva{padding:28px 0 64px}.yva .eyebrow{display:inline-block}.yva-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:40px;align-items:center;margin-bottom:56px}
.yva h1{font-size:clamp(38px,5vw,62px);line-height:1.02;letter-spacing:-.045em;margin:12px 0 18px}.yva-lede{font-size:18px;line-height:1.6;max-width:560px;margin:0 0 24px}
.yva-form{background:#fff;border:2px solid var(--ink);border-radius:12px;box-shadow:4px 4px 0 var(--ink);padding:18px;max-width:520px}.yva-form label{display:block;font-size:12px;font-weight:800;margin-bottom:8px}
.yva-row{display:flex;gap:10px}.yva-row input{flex:1;min-width:0;height:48px;border:1px solid #74746f;border-radius:5px;padding:10px 12px;font:inherit}.yva-row button{height:48px;padding:0 18px;border:2px solid var(--ink);border-radius:6px;background:var(--ink);color:#fff;font-weight:800;cursor:pointer}.yva-row button:disabled{opacity:.6}
.yva-form small{display:block;margin-top:10px;font-size:12px;line-height:1.5;color:#555}.yva-form [role=status]{margin:10px 0 0;font-size:13px;font-weight:700;min-height:1em}.yva-hp{position:absolute;left:-9999px}
.yva-flow{background:#0b0b0f;color:#fff;border-radius:16px;padding:22px;display:grid;gap:10px;border:2px solid var(--ink);box-shadow:4px 4px 0 var(--ink)}.yva-flow div{display:flex;align-items:center;gap:12px;background:#1a1a22;border-radius:10px;padding:10px 12px;font-size:14px;font-weight:700}.yva-flow b{flex:none;width:28px;height:28px;border-radius:50%;background:var(--mint,#9ff0c4);color:#0b0b0f;display:grid;place-items:center;font-size:13px}.yva-flow span{margin-left:auto;font-size:11px;font-weight:600;opacity:.65;text-align:right}
.yva section{margin-top:56px}.yva h2{font-size:clamp(28px,3.4vw,42px);letter-spacing:-.035em;line-height:1.08;margin:8px 0 12px}.yva-sub{max-width:640px;line-height:1.6;margin:0 0 24px}
.yva-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.yva-grid.two{grid-template-columns:repeat(2,minmax(0,1fr))}.yva-card{background:#fff;border:2px solid var(--ink);border-radius:12px;padding:18px;min-width:0}.yva-card h3{font-size:18px;margin:8px 0;line-height:1.2}.yva-card p{font-size:14px;line-height:1.55;margin:0}.yva-card .tool{display:block;margin-top:10px;font-size:11px;font-weight:800;color:#24513a}.yva-num{font-size:12px;font-weight:900;opacity:.55}
.yva-keys{list-style:none;padding:0;margin:0;display:grid;gap:10px}.yva-keys li{display:flex;gap:12px;align-items:baseline;background:#fff;border:1px solid #c2c1b9;border-radius:8px;padding:12px 14px;font-size:15px}.yva-keys em{font-style:normal;font-size:10px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;padding:3px 7px;border-radius:4px;background:var(--ink);color:#fff;flex:none}.yva-keys em.opt{background:#e9e8e1;color:var(--ink)}
.yva-faq details{background:#fff;border:1px solid #c2c1b9;border-radius:8px;padding:14px 16px;margin-bottom:10px}.yva-faq summary{font-weight:800;cursor:pointer}.yva-faq p{margin:10px 0 0;line-height:1.6}
.yva-end{text-align:center;background:#fff;border:2px solid var(--ink);border-radius:16px;padding:32px 20px}.yva-end .yva-form{margin:20px auto 0;text-align:left}.yva-note{font-size:12px;color:#555;margin-top:18px}
.yva-side{display:grid;gap:16px;min-width:0}.yva-cover{border:2px solid var(--ink);border-radius:16px;overflow:hidden;box-shadow:4px 4px 0 var(--ink);background:#fffbf2;line-height:0}.yva-cover video{width:100%;height:auto;display:block}
.va-reel{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.va-tile{margin:0;background:#fff;border:2px solid var(--ink);border-radius:12px;overflow:hidden;min-width:0}.va-tile video{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:#0b0b0f}.va-tile figcaption{padding:10px 12px;font-size:14px;font-weight:800;border-top:2px solid var(--ink)}
@media(max-width:600px){.va-reel{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:1000px){.yva-hero{grid-template-columns:1fr}.yva-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.yva h1{font-size:40px}.yva-lede{font-size:16px}.yva-grid,.yva-grid.two{grid-template-columns:1fr}.yva-row{flex-direction:column}.yva-flow span{display:none}}`;

const reel = require('./video-agent-reel');
module.exports = function buildYoutubeAgent({page, write, origin, esc}) {
  const form = id => `<form class="yva-form" data-waitlist="${NAME}" novalidate><label for="${id}">Get one email when it launches</label><div class="yva-row"><input id="${id}" type="email" name="email" autocomplete="email" required maxlength="200" placeholder="you@example.com"><button type="submit">Join the waitlist</button></div><div class="yva-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div><p role="status" aria-live="polite"></p><small>We only use your email to tell you about this kit. No price or date is set yet.</small></form>`;
  const body = `<div class="yva">
<div class="yva-hero"><div><span class="eyebrow">Coming soon · ${NAME}</span><h1>Make long faceless YouTube videos with Claude.</h1><p class="yva-lede">A PromptPack kit in progress: Claude researches a topic, writes and fact-checks the script, animates every scene in one style, and hands you a finished video to review before it goes on your channel.</p>${form('yva-email-top')}</div>
<div class="yva-side"><div class="yva-cover">${reel.cover()}</div><div class="yva-flow" role="img" aria-label="The eight steps from topic to uploaded video">${steps.map(([t, , tool], i) => `<div><b>${i + 1}</b>${esc(t)}<span>${esc(tool)}</span></div>`).join('')}</div></div></div>
<section aria-labelledby="yva-styles"><span class="eyebrow">Concept samples</span><h2 id="yva-styles">One topic, the style you choose</h2><p class="yva-sub">Short concept clips of the visual styles we are testing. We made them with Google Veo from our own prompts. They are not finished videos from the kit, and the final styles may change.</p><div class="va-reel">${reel.tiles()}</div></section>
<section aria-labelledby="yva-how"><span class="eyebrow">How it will work</span><h2 id="yva-how">From a topic to a video you approve</h2><p class="yva-sub">Each step is one tool doing one job. You can run them together or one at a time, and nothing is published until you check it.</p><div class="yva-grid">${steps.map(([t, d, tool], i) => `<div class="yva-card"><span class="yva-num">STEP ${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="tool">${esc(tool)}</span></div>`).join('')}</div></section>
<section aria-labelledby="yva-inside"><span class="eyebrow">Planned contents · may change before launch</span><h2 id="yva-inside">What we are building</h2><p class="yva-sub">We will list the exact files, page counts and styles on this page before it goes on sale, so you can see what you get before you pay.</p><div class="yva-grid two">${planned.map(([t, d]) => `<div class="yva-card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></section>
<section aria-labelledby="yva-keys"><span class="eyebrow">Accounts you bring</span><h2 id="yva-keys">You use your own keys</h2><p class="yva-sub">The kit is the workflow and the code. You connect your own accounts and pay those services directly. Your keys stay in a local file on your computer.</p><ul class="yva-keys">${keys.map(([k, t]) => `<li><em class="${k === 'Optional' ? 'opt' : ''}">${k}</em>${esc(t)}</li>`).join('')}</ul></section>
<section class="yva-faq" aria-labelledby="yva-faq"><span class="eyebrow">Questions</span><h2 id="yva-faq">Before you join</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="yva-end" aria-labelledby="yva-end"><h2 id="yva-end">Want it when it is ready?</h2><p class="yva-sub" style="margin:0 auto">One email at launch, with the price and the full list of contents.</p>${form('yva-email-bottom')}<p class="yva-note">Results depend on your niche and your videos. We do not promise views, subscribers or revenue.</p></section>
</div>`;
  const schema = {'@context': 'https://schema.org', '@type': 'WebPage', name: NAME + ' (coming soon)', url: origin + URL,
    description: 'Waitlist for a PromptPack kit that makes long, faceless YouTube videos with Claude.'};
  const html = page(
    `${NAME}: Make Faceless YouTube Videos with Claude (Waitlist) | PromptPack`,
    'Coming soon from PromptPack: a kit where Claude researches, scripts, fact-checks and animates long faceless YouTube videos for you to review. Join the waitlist.',
    URL, body, schema)
    .replace('</head>', `<style>${css}</style></head>`)
    .replace('</body>', '<script src="/assets/waitlist.js" defer></script><script src="/assets/inview-video.js" defer></script></body>');
  write(URL.slice(1) + 'index.html', html);
  return URL;
};
