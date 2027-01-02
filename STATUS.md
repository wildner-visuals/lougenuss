## 02.01.2027: Anfrage über WhatsApp
- „Anfrage senden“ öffnet WhatsApp mit Lous Nummer und einem Fließtext aus den Angaben. Die Nummer steht auch unter dem Formular. Kopieren und Teilen bleiben als Ersatz. Warum: Julius wollte, dass man nur noch auf Senden tippen muss.
- Ersetzt den bisherigen Weg über Instagram im Formular.
- Offen: Datenschutzhinweis muss WhatsApp nennen; nicht am iPhone geprüft.

## 29.12.2026: Design-Runde
- Anfrage-Formular sagt, wie viele Angaben fehlen, mit Balken. Fertige Nachricht mit gezeichnetem Haken, „Text kopieren“ mit Ring und Haken. Warum: Fortschritt und ein schöner Abschluss machen das Formular leichter.
- `--line` ist halbtransparent, `szene.js` bekommt darum den festen Farbwert. Rechtstexte unverändert.
- Geprüft: Mac (headless Chrome, 390 px, erfundene Daten, Schreibzugriffe gesperrt), keine JS-Fehler. Offen: nicht am iPhone geprüft.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: Blüten und Puderzucker. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Status: Lougenuss (Website)

## 22. Dezember 2026: torte-03 auf Holztisch
- `torte-03` steht jetzt auf einem erzeugten Holztisch vor unscharfer Holzwand statt auf der Tortenplatte. Warum: Julius fand die Freistellung vor hellem Hintergrund nicht gut genug; der warme dunkle Ton passt zum Originalfoto.
- Stand: „ausreichend okay, erstmal“. Über Video und die anderen Fotos entscheidet Lou nach dem Ansehen.

## 22. Dezember 2026: Freistellung neu (zweiter Durchgang)
- Fotos `torte-03, 05, 06, 10`: freigestellt mit rembg/birefnet-general, gezeichnete helle Tortenplatte darunter, Holzbrett entfernt, Blütenkranz (05, 06) aus freigestellten Blütenbüscheln neu gelegt. Bei 05 und 06 stammt der rechte Schleierkrautzweig aus dem Foto zu torte-03 (gleiche Torte). Warum: Julius fand Kanten und Brettreste unsauber.
- Video `film-1`: Wimpelkette vollständig, Brett ganz, Hintergrund weich und hell statt hart ausgeschnitten. Modell birefnet-general für Figuren und Wimpel (Wimpel aus dem oberen Bildausschnitt), Mac-Vision für Brett und Kuchen. Warum: Julius wollte das Video deutlich besser.
- Werkzeuge lagen im Sitzungs-Zwischenordner und sind nicht dauerhaft gespeichert.

## 22. Dezember 2026: echte Arbeiten in der Galerie
- Galerie zeigt jetzt Lous 11 Fotos und 2 Videos (per WhatsApp, „Für die Website“). Die vier KI-Stimmungsbilder sind aus der Galerie raus, oben und in den Karten stehen sie noch. Warum: echte Arbeiten statt Platzhalter.
- Freigestellt auf warmem Hintergrund: unruhige Fotos (`torte-03, 05, 06, 10`) mit rembg/birefnet-general-lite, Innenhof-Video (`film-1`) mit der Mac-Freistellung (Vision), ohne Ton. Fotos vor hellem Stoff blieben wie sie sind.
- Offen: Wimpelkette im Innenhof-Video fehlt größtenteils, stellenweise Reste vom Hintergrund hinter den Figuren. Auf der rosa Torte sind Namen lesbar.

## 22. Dezember 2026: tiefe Prüfung
- Behoben: Im Einstieg verschwanden Kuchen und Schriftzug nach gut 3 Sekunden schlagartig (Reste der alten Zeichen-Animation). Jetzt bleiben sie, bis alles weich ausblendet.
- Behoben: Am Handy lag der Nach-oben-Pfeil auf „Anfrage stellen“. Der Pfeil rückt jetzt darüber, und der Knopf verschwindet beim Formular und Fuß, damit er nichts verdeckt.
- Neu: Knopf „Teilen“ bei der fertigen Nachricht (nur wenn das Gerät ein Teilen-Menü hat). Warum: ein Schritt weniger bis Instagram. Die Seite sendet weiterhin selbst nichts.
- AGB-Seite hat eine Beschreibung für Suchmaschinen; der Rechtstext ist unverändert.

## 21. Dezember 2026: Einstieg überarbeitet
**Neu**
- Der Einstieg läuft bei jedem Aufruf und jedem Neuladen neu. Nicht beim Zurück-Gehen, nicht beim Zurückkehren von der AGB-Seite und nicht bei reduzierter Bewegung. Ein Tipp überspringt ihn. Warum: Julius wollte die Animation auch nach dem Neuladen sehen.
- Darstellung: Der Kuchen taucht aus der Unschärfe in die Schärfe auf, danach schreibt sich „Lougenuss“ von links nach rechts (einschließlich Schnörkel am Ende), darunter „Kuchen mit Herz“. Das Logo bleibt unverändert: Es sind zwei Bereiche derselben Bilddatei, der Endzustand ist pixelgleich zum Original. Die wandernde Stiftlinie ist entfernt, sie gefiel Julius nicht. Der Abgang ist ein weicher Vorhang nach oben, danach blenden Überschrift, Text, Knöpfe und Bild nacheinander ein.
- Bilder: Das Foto mit der Frau (`stimmung-2`) ist nicht mehr eingebunden, die Datei bleibt in `bilder/`. Neu sind `stimmung-9` (Galerie, Kuchen scharf, Person nur unscharf im Hintergrund) und `stimmung-10` (Karte „Mit Blüten geschmückt“, ohne Person). Beide mit KI erstellt, der Hinweis im Fuß gilt weiter. Warum: Julius wollte keine Person im Vordergrund.
- Ausgang des Einstiegs: weiches Überblenden über 1,5 Sekunden statt Wischen, die Seite blendet schon darunter ein.
- Galerie: Das Kuchenstück mit Sekt und Wunderkerze (`stimmung-3`) ist entfernt, die Datei bleibt in `bilder/`. Der Satz „Stimmungsbilder, mit KI erstellt. Die echten Arbeiten folgen.“ unter der Galerie ist entfernt. Das letzte Bild belegt jetzt die ganze Reihe, damit keine Lücke bleibt. Der KI-Hinweis im Fuß ist ebenfalls entfernt, auf Wunsch von Julius.
**Geprüft:** Breiten 360 bis 1280, kein Überlauf, keine Konsolenfehler, keine kaputten Links oder Bilder, AGB-Seite in Ordnung.

## 21. Dezember 2026: neues Logo
**Neu**
- Logo aus dem Bild von Julius (Kuchen mit Familienfiguren, Schrift „Lougenuss“) als `bilder/logo.png` mit transparentem Hintergrund. Es steht oben links im Kopf und unten im Fuß.
- Einstieg: Beim ersten Aufruf je Sitzung zeichnet sich das Logo von oben nach unten, dann gibt es die Seite frei. Ein Tipp überspringt es. Bei reduzierter Bewegung entfällt er. Die Animation liegt in `index.html` (CSS) und `seite.js`.
- Symbole (Favicon, Apple-Touch-Icon, 192 und 512) zeigen das Logo auf Creme. Das alte Blüten-Symbol ist entfernt.
- Die AGB-Seite hat das Logo als Rückweg-Knopf.

**Warum:** Julius hat das Logo vorgegeben. Das Blüten-Symbol mit L war nur ein Ersatz.
**Offen:** Das Teilen-Bild (`bilder/teilen.jpg`) zeigt noch kein Logo.

Live: https://wildner-visuals.github.io/lougenuss/ · Reine Seite aus HTML, CSS und etwas JavaScript, kein Service Worker, kein Server.

## Stand 17. Dezember 2026
**Neu**
- Anfrage-Formular (`anfrage.js`): baut aus den Angaben eine fertige Nachricht zum Kopieren, dazu der Weg zum Instagram-Profil. Warum: Es gibt keine Mailadresse, Anfragen laufen über Instagram.
- Das Formular sendet und speichert nichts. `form-action 'none'` in den Sicherheitsregeln der Seite und `method="dialog"` verhindern ein Absenden auch dann, wenn das Skript ausfällt.
- Feldlängen sind so begrenzt, dass die Nachricht unter 1000 Zeichen bleibt. Warum: Längere Nachrichten passen bei Instagram nicht in eine.
- Häufige Fragen und Ablauf in drei Schritten. Inhalt nur aus den AGB und der Seite. Zur Vorlaufzeit steht keine Zahl, weil keine festgelegt ist. Bei Allergenen gibt es bewusst keine Zusage.

**Behoben**
- PC: Bild und Text im Stimmungsteil standen versetzt untereinander, weil `<source>` eine Rasterzelle belegte.
- Vier Bildbeschreibungen passten nicht zum Bild.
- Galerie ging nicht per Tastatur auf, und der Fokus konnte das große Bild verlassen. Jetzt Knöpfe und `<dialog>`.
- AGB: Tippfehler „haste“ statt „hafte“, falsche Schrift.
- Ohne Skript blieben Abschnitte unsichtbar. Schwacher Kontrast bei „Raum“, zu kleine Tippflächen im Menü.
- Ziehen zum Aktualisieren hätte ein begonnenes Formular geleert, es ist dann aus.

**Gestaltung**
- Gelb-Orange und Rosa durch die vorhandenen Markenfarben Sand und Creme ersetzt, Emojis durch Bildausschnitte. Neues Symbol: Blüte mit L.
- Galerie mit fünf Bildern statt acht, weil zwei schon groß auf der Seite stehen. Ein Bild mit Herzen ist nicht mehr eingebunden, die Datei bleibt in `bilder/`.

## Offen
- Impressum und Datenschutzhinweis fehlen.
- Schriften kommen von Google Fonts. Besser wären Schriftdateien im eigenen Ordner.
- Echte Fotos, Text zu „Über mich“, übliche Vorlaufzeit, Abholort, Liefergebiet.
- Bei Änderungen an `seite.js` oder `anfrage.js` die Zahl hinter `?v=` in `index.html` erhöhen.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.
