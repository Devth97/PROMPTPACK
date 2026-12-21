'use strict';
// Catalog card previews: a muted product clip plays over the cover while you hover or focus a card.
// On touch screens the card nearest the middle of the screen plays. Nothing loads until first play.
(() => {
  const cards = [...document.querySelectorAll('.product-card')].filter(card => card.querySelector('video[data-preview]'));
  if (!cards.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const play = card => {
    if (reduced.matches) return;
    const video = card.querySelector('video[data-preview]');
    if (!video.getAttribute('src')) video.src = video.dataset.preview;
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
