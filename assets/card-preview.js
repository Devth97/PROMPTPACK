'use strict';
// Catalog card previews: a muted product clip autoplays over the cover while the card is on screen.
// Nothing loads until a card first scrolls into view.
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
  const play = card => {
    if (reduced.matches || card.hidden) return;
    const video = card.querySelector('video[data-preview]');
    if (!video.getAttribute('src')) withFallback(video, video.dataset.preview);
    video.play().then(() => card.classList.add('is-previewing')).catch(() => {});
  };
  const stop = card => { card.classList.remove('is-previewing'); card.querySelector('video[data-preview]').pause(); };
  if (!('IntersectionObserver' in window)) { cards.forEach(play); return; }
  // Autoplay every card while it is on screen; pause it once it scrolls away.
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) play(entry.target); else stop(entry.target);
  }), {threshold: 0.35});
  cards.forEach(card => observer.observe(card));
  document.addEventListener('visibilitychange', () => cards.forEach(card => {
    if (document.hidden) card.querySelector('video[data-preview]').pause();
    else if (card.classList.contains('is-previewing')) play(card);
  }));
})();
