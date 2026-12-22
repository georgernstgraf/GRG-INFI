---
type: Pitfalls
title: PITFALLS — GRG-INFI
description: Hard-won failure knowledge — CDP-/Messfallen, Inline-Bootstrap, Quiz, PostgreSQL, Drizzle
tags: [infi, pitfalls, lessons]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:58:25Z }
status: stable
sources:
  - id: issue-30
    resource: https://github.com/georgernstgraf/GRG-INFI/issues/30
    title: "Lernplattform: ☰ auf der Landing Page öffnet das Menü nicht (fehlender Null-Schutz in assets/nav.js)"
  - id: issue-29
    resource: https://github.com/georgernstgraf/GRG-INFI/issues/29
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest, Landing Page, Bootstrap-Nachrüstung KM5-01
---
# Pitfalls

Things that do not work, subtle bugs, and non-obvious constraints.
Read this file carefully before making changes in affected areas.

- **Inline-Bootstrap: ein fehlendes `()` kostet die ganze Seite.** Der Kopf jeder Lesson endet
  auf `document.head.appendChild(e)})()})();` — fehlt die innere Invocation, wird `t` nur
  *definiert* und nie aufgerufen: keine Assets, kein Theme, kein Quiz, und `--dump-dom` zeigt
  eine scheinbar heile Seite. Kopfzeile beim Bauen immer gegen eine funktionierende Lesson
  diffen; `python3`-Byte-Vergleich der Zeile findet Homoglyphen/fehlende Klammern sofort.
- **`pre`-Blöcke laufen waagrecht über.** Die Inhaltsbreite trägt rund 68 Monospace-Zeichen;
  längere Zeilen erzeugen eine Scrollleiste und schneiden Text ab (rechte Kante: `…ich kann`
  ohne schließendes Anführungszeichen). Vor dem Commit per CDP prüfen:
  `[...document.querySelectorAll('pre')].map(p => p.scrollWidth - p.clientWidth)` — muss
  überall 0 sein. Lange Zeilen umbrechen statt kürzen. Beim Headless-Check unbedingt
  `Network.setCacheDisabled` **vor** `Page.navigate` setzen (Target auf `about:blank`
  anlegen, dann navigieren) — sonst prüft man alte CSS-Stände und hält eine Reparatur
  für gescheitert.
- **`chromium --dump-dom` wartet keine dynamisch injizierten Skripte ab.** Screenshots/Dumps
  zeigen dann den Zustand vor `loader.js`. Für echte Prüfung (Quiz klicken, Theme, Legacy-Modus)
  das DevTools-Protokoll nutzen: `--remote-debugging-port`, `PUT /json/new?<url>`, dann per
  WebSocket `Runtime.evaluate` — Muster: `/tmp/opencode/cdp.ts` (Session 2026-11-10).
- **Snap-Chromium liest `/tmp` nicht** (privates Snap-`/tmp`): `file:///tmp/...` liefert eine
  leere Antwort. Testseiten in den Repo-Root legen und über `serve.sh` laden, danach löschen.
- **RIS-HTML ist eine einzige Riesenzeile:** `grep -n` auf RIS-Exporte (z. B. NOR40217058) ist
  nutzlos (alles in Zeile 1). Mit Python slicen (`t.find(...)` + Fenster), Artefakte wie
  `–Strichaufzählung` / `:römisch eins.` sind RIS-Markup, kein Inhalt.
- **Anlage 1.28 (TM) hat ein gleichnamiges Fach** „Informatik und Informationssysteme" mit
  *anderem* Lehrstoff und anderer zeitlicher Verortung — beim Exzerpieren streng auf Anlage
  **1.24** (Betriebsinformatik) achten. Genau daraus entstanden die ③-Abweichungen, die am
  2026-07-26 korrigiert wurden (siehe `lehrplan/hwii/RIS.md` §6).
- **Stundentafel-Parsing:** die Ziffer direkt hinter dem Fachnamen ist die **Fußnote** (z. B.
  „…Informationssysteme**4**2(2)3(3)…"), nicht Teil der Stundenzahl. RIS-Zeile INFI =
  2(2)/3(3)/2(2)/2(2)/6(4), Summe 15 — schulautonom 2/2/3/2/4 = 13.
- **SQLite kann keine Benutzer/GRANT:** DCL/Benutzerverwaltung (KM5) ist in SQLite nur
  konzeptionell lehrbar → Demo mit PostgreSQL via Docker einplanen (Fallback: Konzeptlehre).
- **Prisma kennt keine Vererbung:** O/R-Impedance-Mismatch im SWP-Verbund via **TPH +
  Discriminator + `toDomain`-Mapper** lösen (Code: `lehrplan/hwii/3HWII/README.md`); TPH verletzt bewusst
  3NF — didaktisch nutzen, nicht „wegnormalisieren".
- **KM5/KM6-Lehrstoff ist fast reiner DB-Kern:** ein Split „Nicht-SQL-Anteile" (Kollegen-Stunde)
  lässt sich nur aus Applikationsentwurf-Methodik, Benutzerführung, Reportgenerierung und
  Import/Export gewinnen — nicht aus den Abfrage-Themen.
- **Inline-Bootstrap in jeder `lesson.html` muss korrekt geschlossen sein:** die äußere IIFE endet
  auf `document.head.appendChild(e)})()})();</script>`. Fehlt das äußere `})()`, wirft das
  `<script>` einen `SyntaxError: Unexpected end of input`, `loader.js` lädt nie und die ganze Seite
  bleibt ohne Assets (3 KM5-Lessons betroffen, behoben in #16).
  **Fieser Zwilling:** fehlt nur der Aufruf der *inneren* Funktion (`…appendChild(e)})</script>`
  statt `…appendChild(e)})()</script>`), gibt es **keinen** Konsolenfehler — `t()` läuft nie,
  `loader.js` wird nie angefordert, und die Seite bleibt still ungestylt. Genau das war im
  Root-`index.html` der Fall (2026-11-17, #23). Prüfmuster: pro Seite
  `grep -c 'appendChild(e)})()' lesson.html` = 1 und headless im DOM nach `lesson.css`
  **und** `data-theme=` suchen.
- Vom `assets/loader.js` injizierte Skripte (`quiz.js`, `theme.js`) laufen **async** —
  `DOMContentLoaded` ist dann oft vorbei; Init-Code muss bei
  `document.readyState !== "loading"` sofort starten (Muster wie in `theme.js`), sonst bleiben
  Quiz/Toggle auf GitHub Pages ohne Funktion (#16).
- **Drizzle + `node:sqlite` existiert nur in der 1.0-RC-Linie:** die stabile
  `drizzle-orm` 0.45.x exportiert `drizzle-orm/node-sqlite` **nicht**
  (`ERR_PACKAGE_PATH_NOT_EXPORTED`). Doku-Standard-Pfad: `npm:drizzle-orm@1.0.0-rc.4`
  **gepinnt** eintragen (`Beispielprojekte/km5-05-drizzle-orm/deno.json`).
- **`drizzle-kit` läuft nicht unter Deno:** der Kit-CLI (`push`/`generate`) bricht mit
  `Cannot find module 'drizzle-orm/_relations'` (CJS-`require` außerhalb der Exports-Map).
  Für Deno-Projekte: Tabellen-Anlage per DDL in `db.ts` (muster: `CREATE TABLE IF NOT
  EXISTS`, synchron mit `schema.ts` halten); Kit/Migrationen = KM6-Stoff (dort Node-Zwang
  wie bei Prisma akzeptabel).
- **`drizzle(client)` ohne `{ }` ist der Pfad-Overload:** bei der node-sqlite-Variante
  baut der Positional-Aufruf intern eine **eigene** Verbindung — DDL auf dem eigenen
  `DatabaseSync` ist unsichtbar („no such table"). Immer **`drizzle({ client })`**.
- **Drizzle-Aggregationen liefern Strings:** `avg()`/`sum()` über `node:sqlite` geben
  z. B. `"200"` (String) zurück, nicht `number` — Ergebnis prüfen statt dem
  TypeScript-Typ vertrauen (KM6-relevant für Reports).
- **`sql`-Template inliniert Literale:** in `` sql`... > 180` `` steckt `180` als Text
  im SQL; parametrisiert werden nur Operator-Argumente (`eq`, `gt`, `limit`-Werte).
  Für parametrisierte Vergleiche Operatoren (`gt`) statt `sql`-Template verwenden.
- **`listen_addresses` braucht einen Dienst-Neustart:** `ALTER SYSTEM SET listen_addresses = '*'`
  schreibt in `postgresql.auto.conf`, aber `SHOW listen_addresses;` zeigt bis zum Neustart weiter
  `localhost`; `SELECT pg_reload_conf()` ändert daran nichts. Verifiziert 2026-12-22 an
  PostgreSQL 18.7. Für `pg_hba.conf` gilt dagegen: Reload genügt (`SELECT pg_reload_conf()` → `t`).
- **`psql` 18.7 zeigt in `\du` keine „Member of“-Spalte:** Rollenmitgliedschaften
  (`GRANT leser TO alice`) sind in der Ausgabe von `\du`/`\du+` nicht sichtbar (Ubuntu-Build,
  geprüft 2026-12-22); als Nachweis Testlogin als Mitglied oder `pg_auth_members` nutzen. `\dp`
  hat in PG 18 sechs Spalten und in `Access privileges` die Buchstaben `arwdDxtm` (`m` = MAINTAIN).
- **Seit PostgreSQL 15 hat `PUBLIC` kein `CREATE` mehr auf Schema `public`:** Eine neue Rolle
  bekommt beim `CREATE TABLE` ohne eigene Freigabe `permission denied for schema public`; `USAGE`
  auf `public` hat `PUBLIC` weiterhin. `ALTER DEFAULT PRIVILEGES FOR ROLE app` gilt nur für
  künftige Objekte von `app`, nicht rückwirkend und nicht für Tabellen anderer Rollen.
- **Windows-`psql` ohne `-h`:** Default-Host von libpq ist unter Windows `localhost` (kein
  Unix-Socket). Die frühere Gegenaussage in `POSTGRES-WINDOWS.md` war falsch und wurde am
  2026-12-22 korrigiert (PostgreSQL-18-Doku, libpq `host`).
- **Drucken mit offenem Panel schneidet nach Seite 1 ab (2026-12-22, #29).** Der Scroll-Lock der
  Docs-Sidebars setzt `overflow: hidden` am `<html>` — beim Drucken bricht das Paging nach der
  ersten Seite ab. `lesson.css` setzt im `@media print` den Lock zurück
  (`html.site-locked { overflow: visible; scrollbar-gutter: auto }`) und versteckt Panels/Toggles.
  Zweitfall: Lock **ohne** `scrollbar-gutter: stable` lässt die Spalte um die Scrollbreite springen
  und `tables.js` misst nicht neu (es horcht nur auf `resize`/`fonts.ready`).
- **Headless-Chrome-Screenshot malt fixe Elemente über den Modal-Top-Layer (2026-12-22, #29).**
  In `--headless=new --screenshot`-Captures stehen `.site-chrome`-Toggles und Badge scheinbar
  **über** dem offenen `<dialog>` (inkl. Backdrop). Das ist ein Capture-Artefakt:
  `dialog.matches(":modal")` war `true`, der Fokus saß im Panel (`document.activeElement`).
  Top-Layer-Behauptungen per `:modal`/DOM-Check verifizieren, nicht per Screenshot.
- **`panelVerdrahten` braucht Null-Schutz für ein fehlendes zweites Panel (2026-12-22, #30).**
  Die Landing Page hat nur das linke Panel, `start()` übergibt aber `{ dialog: tocDialog }` mit
  `tocDialog === null`. Ungeschützt gewinnt `anderes.dialog.open` → `TypeError` schon beim Klick
  auf ☰, **bevor** `showModal()` läuft: das Menü öffnet nie, und die Konsole bleibt beim Laden
  sauber (Fehler erst beim Klick). Verbindliche Form: `var offen = (dialog.open) || (anderes &&
  anderes.dialog && anderes.dialog.open);` und `if (anderes && anderes.dialog &&
  anderes.dialog.open) { anderes.dialog.close(); }` — byte-identisch in GRG-PMM, GRG-SWP,
  GRG-INFI und GRG-WMC. Prüfbefehl (CDP auf der Landing Page): Klick auf `#site-nav-toggle` →
  `#site-nav.open === true`, `#site-nav.matches(":modal") === true`, `.nav-liste a` = Lesson-Zahl,
  keine `Runtime.exceptionThrown`; statisch
  `diff <(sed -n '/^(function () {/,$p' assets/nav.js) <(sed -n '/^(function () {/,$p' ../GRG-SWP/assets/nav.js)` = leer.
- **`documentElement.scrollWidth === innerWidth` gilt nur ohne klassische Scrollleiste
  (2026-12-22, #29).** Bei 1440-px-Headless-Messung mit klassischer Scrollleiste ist
  `scrollWidth` = `clientWidth` = 1425, `innerWidth` = 1440 — kein Horizontal-Überlauf, aber der
  strikte Vergleich schlägt fehl. Überlauf gegen `clientWidth` prüfen (bzw. mit Mobil-Emulation
  375 px messen, wo die Scrollleiste overlay ist).
