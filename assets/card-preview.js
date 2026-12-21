'use strict';
// Catalog card previews: a muted product clip plays over the cover while you hover or focus a card.
// On touch screens the card nearest the middle of the screen plays. Nothing loads until first play.
(() => {
  const cards = [...document.querySelectorAll('.product-card')].filter(card => card.querySelector('video[data-preview]'));
  if (!cards.length) return;
  // If the media host doesn't have a clip yet (not uploaded), load the same path from this site instead.
  const withFallback = (video, url) => {
    video.addEventListener('error', () => {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) { video.src = u.pathname; video.play().then(() => video.closest('.product-card')?.classList.add('is-previewing')).catch(() => {}); }
    }, {once: true});
    video.src = url;
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const play = card => {
    if (reduced.matches) return;
    const video = card.querySelector('video[data-preview]');
    if (!video.getAttribute('src')) withFallback(video, video.dataset.preview);
    video.play().then(() => card.classList.add('is-previewing')).catch(() => {});
  };
  const stop = card => { card.classList.remove('is-previewing'); card.querySelector('video[data-preview]').pause(); };
  cards.forEach(card => {
    card.addEventListener('pointerenter', () => { if (hover.matches) play(card); });
    card.addEventListener('pointerleave', () => { if (hover.matches) stop(card); });
    card.addEventListener('focusin', () => play(card));
    card.addEventListener('focusout', e => { if (!card.contains(e.relatedTarget)) stop(card); });
  });
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (hover.matches || entry.target.hidden) return;
    if (entry.isIntersecting) play(entry.target); else stop(entry.target);
  }), {rootMargin: '-35% 0px -35% 0px'});
  cards.forEach(card => observer.observe(card));
  document.addEventListener('visibilitychange', () => { if (document.hidden) cards.forEach(stop); });
})();
