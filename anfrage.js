// Anfrage-Formular: baut aus den Angaben einen Fließtext und öffnet damit den WhatsApp-Chat.
// Es speichert nichts. Abgeschickt wird die Nachricht erst in WhatsApp.
(function () {
  const $ = id => document.getElementById(id);
  const WHATSAPP = 'https://wa.me/4915735164168?text=';
  const form = $('anfrage');
  const gewaehlt = name => [...form.querySelectorAll(`[name=${name}]:checked`)].map(e => e.value);
  // Lokales Datum, nicht toISOString(): das liefert nach Mitternacht noch den Vortag
  const tag = plus => {
    const d = new Date();
    d.setDate(d.getDate() + plus);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  };
  const zeile = s => s.replace(/\s+/g, ' ').trim();
  const absatz = s => s.replace(/\s*\n\s*/g, '\n').trim();

  function pruefe() {
    const f = {};
    const anlass = gewaehlt('anlass')[0];
    if (!anlass) f.anlass = 'Bitte wähle einen Anlass.';
    else if (anlass === 'anderer' && !zeile($('anlassText').value)) f.anlass = 'Bitte schreib kurz, was du feierst.';
    const d = $('datum');
    if (!$('datumOffen').checked) {
      if (d.validity.badInput) f.datum = 'Das Datum ist nicht vollständig.';
      else if (!d.value) f.datum = 'Bitte gib ein Datum an oder wähle „Steht noch nicht fest“.';
      else if (d.value < tag(0)) f.datum = 'Dieses Datum ist schon vorbei.';
      else if (d.value > tag(3 * 366)) f.datum = 'Bitte prüfe das Jahr.';
    }
    const p = $('personen').value.trim();
    if (!p) f.personen = 'Bitte gib eine Personenzahl an.';
    else if (!/^\d{1,3}$/.test(p) || +p < 1) f.personen = 'Bitte gib eine ganze Zahl von 1 bis 999 ein.';
    return f;
  }

  const felder = { anlass: $('f-anlass'), datum: $('datum'), personen: $('personen') };
  function zeigeFehler(f) {
    for (const k in felder) {
      const e = $('e-' + k);
      e.textContent = f[k] || '';
      e.hidden = !f[k];
      const ziel = k === 'anlass' ? $('anlassText') : felder[k];
      if (f[k]) ziel.setAttribute('aria-invalid', 'true'); else ziel.removeAttribute('aria-invalid');
    }
  }

  const satzEnde = s => /[.!?…)]$/.test(s) ? s : s + '.';

  function baue() {
    const anlass = gewaehlt('anlass')[0];
    const offen = $('datumOffen').checked;
    const datum = offen ? '' : new Date($('datum').value + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const wann = offen ? '' : ' am ' + datum;
    const n = +$('personen').value;
    const fuer = ' für ' + (n === 1 ? 'eine Person' : 'etwa ' + n + ' Personen');
    const artikel = { Geburtstag: 'einen Geburtstag', Hochzeit: 'eine Hochzeit', Taufe: 'eine Taufe', Familienfest: 'ein Familienfest' };
    const dazu = gewaehlt('dazu').join(' und ');
    const ort = zeile($('ort').value);
    const lieferung = gewaehlt('uebergabe')[0] === 'Lieferung';
    const wuensche = zeile($('wuensche').value);
    const allergien = zeile($('allergien').value);
    const name = zeile($('name').value);
    const text = [
      'ich möchte unverbindlich einen Kuchen anfragen.',
      anlass === 'anderer'
        ? 'Der Anlass ist: ' + satzEnde(zeile($('anlassText').value)) + ' Der Kuchen soll' + fuer + ' reichen' + (offen ? '.' : ', und zwar' + wann + '.')
        : 'Er ist für ' + artikel[anlass] + wann + ' gedacht und soll' + fuer + ' reichen.',
      offen ? 'Der Termin steht noch nicht fest.' : '',
      dazu ? 'Dazu hätte ich gern ' + dazu + '.' : '',
      wuensche ? 'Zu Geschmack und Wünschen: ' + satzEnde(wuensche) : '',
      allergien ? 'Wichtig bei Allergien: ' + satzEnde(allergien) : 'Zu Allergien habe ich keine Angabe.',
      lieferung ? 'Wenn möglich, hätte ich gern eine Lieferung' + (ort ? ' (Ort: ' + ort + ')' : '') + '.' : 'Ich würde den Kuchen abholen.'
    ].filter(Boolean).join(' ');
    return ['Hallo Lougenuss,', text, '', 'Viele Grüße' + (name ? '\n' + name : '')].join('\n');
  }

  function stelleDar() {
    $('anderer').hidden = gewaehlt('anlass')[0] !== 'anderer';
    $('lieferung').hidden = gewaehlt('uebergabe')[0] !== 'Lieferung';
    $('datum').disabled = $('datumOffen').checked;
    const d = $('datum').value;
    $('h-datum').hidden = $('datumOffen').checked || !d || d < tag(0) || d > tag(7);
    for (const id of ['wuensche', 'allergien']) {
      const e = $(id), rest = e.maxLength - e.value.length;
      $('z-' + id).hidden = rest > 60;
      $('z-' + id).textContent = rest ? `Noch ${rest} Zeichen` : `Mehr als ${e.maxLength} Zeichen passen hier nicht hinein.`;
    }
  }

  // Fortschritt: sagt in Worten, was noch fehlt
  function zeigeWeg() {
    const n = Object.keys(pruefe()).length, e = $('weg-text');
    const satz = n ? `Noch ${n} ${n === 1 ? 'Angabe' : 'Angaben'}, dann kannst du senden` : 'Alles da, du kannst die Anfrage senden';
    $('weg-i').style.transform = `scaleX(${(3 - n) / 3})`;
    if (e.textContent === satz) return;
    if (geaendert && window.Feinschliff) Feinschliff.textWechsel(e, satz); else e.textContent = satz;
  }

  let geaendert = false, versucht = false;
  function beiEingabe() {
    geaendert = true;
    stelleDar();
    zeigeWeg();
    if (!versucht) return;
    const f = pruefe();
    zeigeFehler(f);
    // Der fertige Text folgt jeder Änderung, damit nie ein alter Stand kopiert wird
    const ok = !Object.keys(f).length;
    if (!$('ergebnis').hidden) { $('stand').textContent = ''; if (ok) setzeText(); else $('ergebnis').hidden = true; }
  }
  form.addEventListener('input', beiEingabe);
  form.addEventListener('change', beiEingabe);

  function setzeText() {
    const t = $('text');
    t.value = baue();
    t.style.height = 'auto';
    t.style.height = t.scrollHeight + 4 + 'px';
    $('whatsapp').href = WHATSAPP + encodeURIComponent(t.value);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    versucht = true;
    const f = pruefe(), erstes = Object.keys(f)[0];
    zeigeFehler(f);
    $('ergebnis').hidden = !!erstes;
    if (erstes) {
      const ziel = erstes !== 'anlass' ? felder[erstes] : gewaehlt('anlass').length ? $('anlassText') : form.querySelector('[name=anlass]');
      ziel.focus({ preventScroll: true });
      (erstes === 'anlass' ? felder.anlass : ziel).scrollIntoView({ block: 'center' });
      return;
    }
    $('stand').textContent = '';
    setzeText();
    $('fertig').focus({ preventScroll: true });
    $('ergebnis').scrollIntoView({ block: 'start' });
    // Direkt beim Tippen öffnen, sonst blockt der Browser das Fenster; der Knopf darunter ist der Ersatz
    window.open($('whatsapp').href, '_blank', 'noopener');
  });

  $('kopieren').addEventListener('click', async () => {
    const t = $('text'), ring = window.Feinschliff ? Feinschliff.ring($('kopieren')) : null;
    let ok = false;
    try { await navigator.clipboard.writeText(t.value); ok = true; }
    catch (e) {
      t.focus(); t.setSelectionRange(0, t.value.length);
      try { ok = document.execCommand('copy'); } catch (e2) { /* dann von Hand, der Text ist markiert */ }
      if (ok) $('kopieren').focus();
    }
    if (ring) ok ? ring.haken(700) : ring.fehler();
    $('stand').textContent = ok ? 'Kopiert.' : 'Kopieren ging nicht automatisch. Der Text ist markiert, kopiere ihn bitte von Hand.';
  });

  // Teilen-Menü des Geräts: erst auf Tipp, die Seite selbst sendet weiterhin nichts
  if (navigator.share) {
    $('teilen').hidden = false;
    $('teilen').addEventListener('click', async () => {
      try { await navigator.share({ text: $('text').value }); } catch (e) { /* abgebrochen */ }
    });
  }

  // Ziehen zum Aktualisieren würde ein begonnenes Formular leeren
  addEventListener('touchstart', e => { if (geaendert && !e.target.closest('.lightbox')) e.stopPropagation(); }, { capture: true, passive: true });

  $('datum').min = tag(0);
  stelleDar();
  zeigeWeg();
})();
