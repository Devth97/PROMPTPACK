// Plays muted concept clips only while they are on screen; loads each one the first time it appears.
(() => {
  const videos = [...document.querySelectorAll('video[data-inview]')];
  if (!videos.length || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // If the media host doesn't have a clip yet (not uploaded), load the same path from this site instead.
  const withFallback = (video, url) => {
    video.addEventListener('error', () => {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) { video.src = u.pathname; video.play().catch(() => {}); }
    }, {once: true});
    video.src = url;
  };
  const io = new IntersectionObserver(entries => entries.forEach(({target: v, isIntersecting}) => {
    if (isIntersecting) {
      if (!v.getAttribute('src')) withFallback(v, v.dataset.inview);
      v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), {rootMargin: '80px 0px', threshold: 0.25});
  videos.forEach(v => io.observe(v));
})();
