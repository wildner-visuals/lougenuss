// Bewegung, Navigation und Galerie der Startseite. Das Anfrage-Formular steht in anfrage.js.
(function () {
  // Beim Neuladen nicht die alte Scroll-Stelle wiederherstellen: Die Seite startet oben,
  // außer die Adresse nennt einen Abschnitt (#angebot usw.).
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) scrollTo({ top: 0, behavior: 'instant' });

  // Einstieg mit dem Logo: bei jedem Aufruf und jedem Neuladen, ein Tipp überspringt ihn.
  // Nicht beim Zurück-Gehen (Verlauf) und nicht, wenn man von einer eigenen Unterseite zurückkommt.
  const einstieg = document.getElementById('intro');
  if (einstieg) {
    const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
    const intern = nav === 'navigate' && document.referrer.startsWith(location.origin);
    if (nav === 'back_forward' || intern || matchMedia('(prefers-reduced-motion: reduce)').matches) einstieg.remove();
    else {
      const html = document.documentElement;
      html.classList.add('wartet');
      let fertig = false;
      const weg = () => { if (fertig) return; fertig = true; einstieg.remove(); html.classList.remove('wartet'); };
      einstieg.addEventListener('click', () => {
        einstieg.style.animation = 'intro-aus .5s ease-in forwards';
        setTimeout(weg, 550);
      });
      setTimeout(() => html.classList.remove('wartet'), 3600);
      setTimeout(weg, 4900);
    }
  }
  addEventListener('pageshow', e => { if (e.persisted && einstieg) einstieg.remove(); });

  const beobachten = 'IntersectionObserver' in window;
  if (beobachten) {
    // Erst hier ausblenden: Ohne Skript bleibt der Inhalt sichtbar
    document.documentElement.classList.add('js');
    document.querySelectorAll('.grid3, .gallery, .schritte').forEach(g => [...g.children].forEach((k, i) => k.style.setProperty('--i', i % 4)));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    const links = [...document.querySelectorAll('nav a')];
    const nio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('aktiv', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.hero, main section').forEach(s => nio.observe(s));
  }

  // Kopf: Schatten beim Scrollen, am Handy beim Runterscrollen ausblenden
  const kopf = document.querySelector('header');
  let letzteY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    kopf.classList.toggle('schatten', y > 8);
    kopf.classList.toggle('weg', innerWidth <= 560 && y > 120 && y > letzteY);
    letzteY = y;
  }, { passive: true });

  // Galerie groß: <dialog> hält den Tastatur-Fokus im Fenster und schließt mit Escape
  const box = document.querySelector('.lightbox');
  const bilder = [...document.querySelectorAll('.gallery img')];
  const gross = box.querySelector('img');
  let n = 0;
  const zeige = i => {
    n = (i + bilder.length) % bilder.length;
    gross.src = bilder[n].currentSrc || bilder[n].src;
    gross.alt = bilder[n].alt;
    box.querySelector('.lb-zahl').textContent = (n + 1) + ' von ' + bilder.length;
  };
  document.querySelectorAll('.gallery .bild').forEach((b, i) => b.addEventListener('click', () => { zeige(i); box.showModal(); }));
  box.querySelector('.lb-zurueck').addEventListener('click', () => zeige(n - 1));
  box.querySelector('.lb-vor').addEventListener('click', () => zeige(n + 1));
  box.addEventListener('click', e => { if (e.target === box || e.target === gross || e.target.closest('.lb-zu')) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') zeige(n + 1);
    if (e.key === 'ArrowLeft') zeige(n - 1);
  });
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) zeige(n + (dx < 0 ? 1 : -1));
  });
  // Videos laufen stumm von selbst; Antippen oder Enter hält an. Bei "weniger Bewegung" stehen sie still.
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.gallery video').forEach(v => {
    if (ruhig) { v.autoplay = false; v.pause(); }
    const um = () => v.paused ? v.play() : v.pause();
    v.addEventListener('click', um);
    v.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); um(); } });
  });
  // Kein Datum in der Vergangenheit anbieten
  const datum = document.getElementById('datum');
  if (datum) { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); datum.min = d.toISOString().slice(0, 10); }
  // Auf dem Handy ein schwebender Knopf zur Anfrage, sobald man gescrollt hat
  const cta = document.getElementById('cta-schwebe');
  if (cta) {
    // Beim Formular und darunter verschwindet er, sonst verdeckt er Felder und Fußzeile
    const ziel = document.getElementById('kontakt');
    const stellen = () => cta.classList.toggle('an', scrollY > 600 && ziel.getBoundingClientRect().top > innerHeight * 0.7);
    addEventListener('scroll', stellen, { passive: true });
    stellen();
  }
})();
