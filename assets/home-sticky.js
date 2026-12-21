// Homepage sticky bar: slides up once the hero has scrolled away; hides again over the starter picker and the footer.
(() => {
  const bar = document.querySelector('[data-hc-sticky]');
  if (!bar || !('IntersectionObserver' in window)) return;
  const watched = [document.querySelector('.home-hero'), document.getElementById('start'), document.querySelector('footer, .pp-footer')].filter(Boolean);
  const inView = new Set(watched);
  const update = () => {
    const show = inView.size === 0;
    bar.classList.toggle('is-visible', show);
    bar.toggleAttribute('inert', !show);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    update();
  });
  update();
  watched.forEach(el => io.observe(el));
})();
