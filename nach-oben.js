(() => {
  const k = document.getElementById('nach-oben');
  addEventListener('scroll', () => { k.hidden = scrollY < innerHeight; }, { passive: true });
  k.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
})();
