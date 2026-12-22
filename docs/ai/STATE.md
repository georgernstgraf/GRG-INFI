---
type: State
title: STATE — GRG-INFI
description: Aktueller Projektstatus — Fokus, abgeschlossene Zyklen, offene Punkte
tags: [infi, status]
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
# Project State

Current status as of 2026-12-22.

## Current Focus

**Lernplattform: Null-Schutz in `assets/nav.js` (2026-12-22, Issue #30 — closing):**
`panelVerdrahten` prüft `anderes.dialog` jetzt vor jedem Zugriff
(`anderes && anderes.dialog && anderes.dialog.open`); damit öffnet ☰ auf der Landing Page (nur
linkes Panel, `tocDialog === null`) das Menü als `:modal`, statt an einem `TypeError` zu scheitern.
`assets/nav.js`-Code ab `(function () {` ist byte-identisch zu GRG-SWP. Verifiziert: Landung ☰
(`#site-nav.open`, `:modal`, 10 `.nav-liste`-Links, Esc/Fokus) und Lesson ☰/≡ lokal (`/`: 13/13 +
34/34 Regression) und live unter `/GRG-INFI/` (13/13 + 34/34), 0 Konsolenfehler; Pages-Deploy
grün (`15235b3`). **Offen:** Issue-Schluss durch den Orchestrator.

Vorheriger Stand (2026-12-22, Issue #29 — closing).

**Lernplattform: Docs-Seitenleisten + Lesson-Manifest + Landing Page (2026-12-22, Issue #29 — closing):**
`assets/lessons.js` (3 Gruppen, 10 Lessons, KM5 in Lernpfad-Reihenfolge) ist die Single Source of
Truth; `assets/nav.js` (byte-identisch aus GRG-PMM #65) rendert Landing-Liste, linke Navigation
und rechtes In-Page-TOC (native `<dialog>`, Standard zu, `.site-chrome`-Toggles); `assets/loader.js`
lädt `lessons.js` vor `nav.js`; `assets/lesson.css` um den Docs-Panels-Block ergänzt (Print-
Rücksetzer, `scrollbar-gutter: stable`); Root-`index.html` ist Landing Page (`#lesson-index`,
No-JS-Hinweis, Referenz-Block bleibt); KM5-01-Inline-Bootstrap nachgerüstet (`theme.js,quiz.js`).
Verifiziert: Manifest 3 Gruppen / 10 Lessons, `nav.js`-Diff ab `(function () {` leer, Loader je
Lesson genau 1, `pages.yml` unverändert; Headless-Chrome-Prüfungen 1–11 je 34/34 grün lokal `/`
und unter `/GRG-INFI/` (0 Konsolenfehler/fehlgeschlagene Requests); Pages-Deploy grün; Live-URL
Landing/`nav.js`/`lessons.js` HTTP 200, Landing-Liste 10 Links/3 Gruppen, Lesson öffnet ☰ und ≡.
**Offen:** Issue-Schluss durch den Orchestrator.

Vorheriger Stand (2026-12-22).

**KM5-06 PostgreSQL-Server unter Windows (2026-12-22, Issues #27/#28):**
Prepared Lesson `unterricht/KM5-06-postgres-server-windows/` (90 min, 9 Lernquizze /
29 Fragen Format 2.1, `aufgabe.md` Beispiel 1–3, kein Beispielprojekt;
Nachtrag #28: Abschnitt 10 „Chinook-Import SQLite → PostgreSQL mit DBeaver“,
Identity-Nachrüstung, 2 Quizze).
Inhalt: SQLite-Denken → Cluster/Datenbank/Schema/Rolle, Windows-Dienst,
`listen_addresses`, Windows-Firewall (Subnetz-Regel), `pg_hba.conf`, Rollen vs.
User, Gruppenrollen, `GRANT`/`REVOKE`, Default Privileges, PUBLIC, RLS-Ausblick,
Werkzeuglandschaft 2026 (pgAdmin 4, DBeaver, DataGrip, Beekeeper Studio,
HeidiSQL, TablePlus, Adminer, psql; Azure Data Studio retired 28.02.2026).
Szenario: Klassenzimmer-WLAN, Sitznachbar verbindet sich per psql/GUI.
Listung in Root-`index.html`, Glossar-Abschnitt „PostgreSQL-Betrieb“ (30
Begriffe); `POSTGRES-WINDOWS.md`: falsche Aussage zum psql-Default-Host unter
Windows korrigiert. Verifiziert: SQL/Rollen/pg_hba an temporärem
PostgreSQL-18.7-Cluster; Quiz headless (27/27 klickbar); Blindprobe durch
Subagent ohne blockierende Befunde; PowerShell-/Firewall-Befehle gegen
Microsoft-Doku geprüft (auf Linux nicht ausführbar).
**Offen:** Beamer-Probe in echter Projektion; Windows-Firewall-/Klassen-WLAN-
Probe auf echter Hardware.

Vorheriger Stand (2026-11-17).

**Sprachliche Nachschärfung SA-01/SA-02 (2026-11-17, Issue #24):** Beide
schulautonomen Lessons erklären ihre Fachbegriffe jetzt im Text, dort wo sie
eingeführt werden — TAO bereits in §2 vor der Zahlentabelle (vorher erst §6 und
das Akronym nie ausgeschrieben), Shard in §4, Paxos als eigener Absatz in §7;
in SA-01 u. a. Sybil, Proof of Stake, Blockchain-Definition, Knoten, Hard Fork,
On-Chain/Off-Chain. Beide verweisen einleitend aufs Glossar; `GLOSSAR.md` um
~30 Einträge erweitert (u. a. TAO, UDB — *User Database* —, ZippyDB, Paxos,
InnoDB/MyRocks, ACID, Deadlock, Serialisierbarkeit). Inhalt, Zahlen, Quellen
und Quiz-Lösungen unverändert.
**Nebenbefund #23:** Root-`index.html` lud kein CSS, weil im Inline-Bootstrap
der Aufruf der inneren Funktion fehlte (`t()`); ein Zeichen behoben, headless
verifiziert. `PITFALLS.md` dokumentiert den stillen Fehlerfall.

Vorheriger Stand (2026-11-16).

**SA-02 „Die Datenbank hinter Facebook“ (2026-11-16):** Prepared Lesson
`unterricht/SA-02-facebook-datenbank/` (90 min, 7 Lernquizze / 22 Fragen,
kohortenagnostisch, **ohne** Beispielprojekt) + `aufgabe.md` (Beispiel 1–3:
Umrechnen/Shards, WÜ-Selbsttest, Transfer Schulsystem). Navigator-Block
„Schulautonom (SA)“ und Glossar-Abschnitt „Verteilte Datenbanken in der Praxis“
(15 Begriffe) nachgezogen. Issue **#22** (geschlossen).
**Recherche-Kern:** Zahlen aus TAO (ATC'13), Scaling Memcache (NSDI'13),
MyRocks (VLDB 13), RAMP-TAO (VLDB 14), Shard Manager (SOSP'21), TAOBench
(VLDB 15), Skybridge (OSDI'25), ZippyDB/ZGateway — jede Zahl mit Jahr.
**Fachlicher Befund:** Locking wurde bei Meta nicht aufgegeben, sondern
verkleinert (ein Shard), nachgerüstet (2PC **mit 2PL** über Shards, opt-in) und
an den Rändern ersetzt (Versionen beim Lesen, Leases bei der Führung, OCC in
ZippyDB). Die Einheiten-Falle „billion = Milliarde“ ist als Callout, Quizitem
und Prüfaufgabe eingebaut.
**Nebenbefund (zentral behoben):** `.callout .label` stand auf `inline-block`,
dadurch lief die Label-Zeile in den Callout-Text — betraf alle Lessons.
`assets/lesson.css` setzt jetzt `display: block` + Abstand; SA-01 und KM5-02
stichprobenartig nachgeprüft (keine Regression).

Vorheriger Stand (2026-11-10).

**SA-01 Blockchain als Datenbank (2026-11-10):** Prepared Lesson
`unterricht/SA-01-blockchain-als-datenbank/` (90 min, 7 Lernquizze mit 21 Fragen,
Quiz-Format 2.1) + `aufgabe.md` (Beispiel 1–3) + Beispielprojekt
`Beispielprojekte/sa-01-blockchain-als-datenbank/` (Deno + `node:sqlite` +
`node:crypto`, 10/10 Tests). Zusätzlich **Quiz-2.1-Assets aus GRG-PMM** übernommen
(`quiz.js` mit Alt- und Lernmodus, `tables.js`, `lesson.css` mit Quiz-2.1- und
Tabellen-Regeln, `theme.js`-Guard, `loader.js` lädt `tables.js`) — die sieben
Bestandslessons laufen im Altmodus unverändert (per CDP geprüft). Glossar-Abschnitt
„Blockchain und verteilte Datenbanken“ (18 Begriffe), Navigator-Block
„Schulautonom (SA)“. Issue **#19**.

Vorheriger Stand (2026-10-13).

## Current Focus

**KM5-05 Drizzle-Lesson (2026-10-13):** Prepared Lesson `unterricht/KM5-05-drizzle-orm/`
(90 min, 12 Quizze, kohortenagnostisch) + Beispielprojekt `Beispielprojekte/km5-05-drizzle-orm/`
(Deno + `node:sqlite` + `drizzle-orm` 1.0.0-rc.4 gepinnt, 9/9 Tests) — Issue **#17** geschlossen
(Sub-Issue von #7). **Reine Drizzle-Lesson ohne Prisma-Bezug**; ADR 2026-09-29 („Prisma bleibt")
bleibt unangetastet. `drizzle-kit` läuft nicht unter Deno → DDL in `db.ts`, Kit = KM6-Ausblick.
Befunde in `PITFALLS.md`. Navigator/GLOSSAR/Beispielprojekte-README nachgezogen.
**Offen:** Issue **#7** — KM5-UE 6–13 + Bonus; Kohorten-Nachzug `3ahwii/` (manuell).

Vorheriger Stand (2026-10-05): **Struktur + KM5-Lektionen UE 1–3 (2026-10-05):** Skills `create-lesson`/`lehrplan` geschärft
(opencode-helpers#103): `unterricht/` enthält **nur** Lesson-Ordner, Glossar = Root-`GLOSSAR.md`,
Zweig-Ordner **ohne Fach-Präfix**. Repo migriert (`lehrplan/hwii`, `lehrplan/hwit`,
`lehrplan/kompetenzmodule/`; Planungsdateien → `lehrplan/hwii/`) — Issue **#11**, Link-Check 0.
Drei neue **KM5-Prepared-Lessons** (Sub-Issues von #7): `KM5-02-normalisierung` (#12, 1NF/2NF
vertieft), `KM5-03-unterabfragen-eins` (#13), `KM5-04-wiederholung-diagnose` (#14);
**`GLOSSAR.md`** im Root + Navigator-Referenz (#15). Beispielprojekte `km5-02-normalisierung`
(4/4) und `km5-03-unterabfragen` (4/4) grün. **Offen:** Issue **#7** — UE 4–13 + Bonus.

Vorheriger Stand (2026-10-05): **Beispielprojekte ausgelagert** — `unterricht/` ist **codefrei**;
die `praxis/`-Scaffolds wanderten nach Root-`Beispielprojekte/` (KM5-01, KM6-01, KM6-02). Der
repo-übergreifende Skill `create-lesson` (`opencode-helpers`) verbietet lauffähigen Code unter
`unterricht/` und ermittelt die Beispielprojekt-Ablage per Repo-Konvention
(opencode-helpers#101). Migration GRG-INFI#8; Tests grün (KM5-01 5/5, KM6-01 3/3, KM6-02 9/9).
Alle drei Beispielprojekte nutzen jetzt denselben **TypeScript-Client** (`prisma-client` + `tsx`;
KM5-01 angeglichen, Issue **#9**).

Vorheriger Stand (2026-10-05): Lesson-Infrastruktur + **KM6-Vorbereitung** — repo-weites `assets/`
(Loader/Theme/lesson.css/quiz/site/Badge) + `serve.sh`, **GitHub Pages** live
(<https://georgernstgraf.github.io/GRG-INFI/>, Lektions-Navigator `index.html`); zwei Prepared
Lessons für **KM6 (SS 2027)** (`unterricht/KM6-01-prisma-werkzeuge/`, `KM6-02-prisma-query-api/`),
Issue **#6** geschlossen. Das **Wintersemester bleibt KM5** (SQL-Vertiefung).

Früherer Stand (2026-09-29): ORM-Entscheid umgesetzt: **Prisma bleibt, DB-Werkzeugkette → Node.js**
(ADR 2026-09-29); Prepared Lesson `unterricht/KM5-01-nodejs-prisma/` (Original „Rep & ORM-Einstieg").
Offen bleibt der **Kohorten-Nachzug** (3ahwii): alte „ohne Node"-Kopie ersetzen.

## Completed (2026-10-12)
- [x] Homework-Discovery 3ahwii (INFIx): Lesson 2026-10-06 (Normalformen) hatte
      keinen Datumsordner — `3ahwii/2026-10-06_normalformen/` angelegt mit
      `Aufgabe.md` (KM5-02 hausaufgabe.md als Referenz + Stunden-Zusatz
      „mit Prisma"); README `## Aufgaben` als erste Sektion mit 2 Einträgen
      (29.9. KM5-01 legacy `hausaufgabe.md`, 6.10. Normalisierung). Legacy-Datei
      unverändert. Generierte Dateien bewusst **uncommitted** zur Review.

## Completed (2026-10-05)

- [x] **Struktur + Skills (Issues #11, opencode-helpers#103)** — `create-lesson`/`lehrplan`
      geschärft; Repo migriert: `lehrplan/hwii`, `lehrplan/hwit`, `lehrplan/kompetenzmodule/`,
      Planung → `lehrplan/hwii/`; Commit `7c2ef0d`, Link-Check 0 gebrochen
- [x] **KM5-02 Normalisierung** (Issue #12, Commit `9e3d33e`): 1NF/2NF vertieft, 15 Quizze;
      Beispielprojekt `km5-02-normalisierung` (4/4 Tests grün)
- [x] **KM5-03 Unterabfragen I** (Issue #13, Commit `24590eb`): 9 Quizze; geteiltes Musik-Projekt
      `km5-03-unterabfragen` (4/4 Tests grün, auch KM5-04)
- [x] **KM5-04 Wiederholung & Diagnose** (Issue #14, Commit `fc55dbc`): 9 Quizze
- [x] **`GLOSSAR.md`** im Root + Navigator-Referenz + Lesson-Verweise (Issue #15, Commit `19e73d6`)
- [x] **Issue #10 geschlossen** — GitHub Pages veröffentlicht nur noch die vorbereiteten
      Materialien aus `unterricht/` (+ repo-weites `assets/`, Navigator `index.html`);
      `3ahwii/` aus `pages.yml` entfernt, alle Navigator-Links nach `3ahwii/` gestrichen,
      `KM5-01` auf die repo-weiten `assets/` (`lesson.css`, `quiz.js`) umgestellt;
      Deploy grün, `/3ahwii/…` liefert **404**
- [x] **Issue #5 geschlossen** (3AHWII X, kohortenspezifisch in `3ahwii/`): UE-Materialien
      „Rep ohne Node" (29.09., Deno + `node:sqlite` + dev.to-Leseauftrag) und „Normalisierung
      3NF" (06.10., Teach-HTML, 11 Quizze, `seed-3nf.sql`, `demo.ts`) vollständig; Verifikation
      `deno task test` 2/2 (3NF) bzw. 3/3 (Rep, mit geladenem Seed); keine offenen Sub-Issues
- [x] **KM5-01-Beispielprojekt auf TypeScript-Client** (`prisma-client` + `tsx`) umgestellt: `src/prisma.js`→`src/db.ts`, `src/seed.js`→`src/seed.ts`, `src/queries.js`→`src/queries.ts`, `test/queries.test.js`→`.ts`; Schema-Generator + `package.json`-Scripts + Lesson/Hausaufgabe/README angeglichen — Issue **#9** **geschlossen**, Commit `88d8064`; `run` + 5/5 Tests grün
- [x] **Beispielprojekte ausgelagert**: Skill `create-lesson` verschärft (kein lauffähiger Code unter `unterricht/`; Ablage per Konvention, Default `Beispielprojekte/`) — opencode-helpers#101 **geschlossen**, Commit `fbcf08b`, `test_skill_links` grün
- [x] Root-`Beispielprojekte/` angelegt; `praxis/` von `KM5-01-nodejs-prisma`, `KM6-01-prisma-werkzeuge`, `KM6-02-prisma-query-api` dorthin verschoben (git rename); Projekt-Verweise in den Tages-README-Vorlagen und die Repo-Doku (AGENTS/README/ARCHITECTURE) nachgezogen — GRG-INFI#8 **geschlossen**, Commit `68649e1`
- [x] Verifikation nach dem Verschieben: `npm test` grün (KM5-01 5/5 frisch installiert, KM6-01 3/3, KM6-02 9/9); keine `praxis`-Referenzen mehr unter `unterricht/`
- [x] Lesson-Infrastruktur: `assets/` (loader.js, theme.js, lesson.css, quiz.js, site.js, github-pages-link.js) + `serve.sh`
- [x] GitHub Pages: Workflow `.github/workflows/pages.yml`, `build_type=workflow`, `index.html` als Lektions-Navigator, Pages-Link oben in `README.md`
- [x] Prepared Lesson **KM6-01** (`prisma-werkzeuge`): CLI, `prisma7.config.ts`, `migrate`-Optionen, `db pull`/`db push`, Studio; Praxis mit **TypeScript-Client** (Node + tsx); Quiz „Setup & Tooling" (8)
- [x] Prepared Lesson **KM6-02** (`prisma-query-api`): alle CRUD-Operationen, `where`/`select`/`include`, Aggregate, `$transaction`, `$queryRaw`; Praxis mit **9 grünen Tests**; Quiz „Query Language" (10)
- [x] Befunde dokumentiert: Prisma 7 + SQLite **inkompatibel mit Deno** → Node + `prisma-client` (TS); Studio braucht `file://./dev.db`; Issue **#6** geschlossen
- [x] **#16 geschlossen** — GitHub-Pages-Assets repariert: `assets/quiz.js` (+ `3ahwii/assets/quiz.js`)
      mit `document.readyState`-Guard (async Injektion durch `loader.js`); defekter Inline-Bootstrap
      (fehlende äußere IIFE) in `KM5-02/03/04` korrigiert; Quizze lokal verifiziert

## Completed (2026-09-29)

- [x] Prepared Lesson `unterricht/KM5-01-nodejs-prisma/` (`lesson.html`, `hausaufgabe.md`,
      Tages-README-Vorlage, `praxis/`-Scaffold Node+Prisma-7) — real verifiziert (seed/run/test grün)
- [x] ORM-ADR: Prisma vorerst beibehalten, Prisma-/DB-Toolchain auf Node.js (SQLite+better-sqlite3),
      kein Drizzle; `AGENTS.md`-Runtime (Deno) unverändert
- [x] lehrplan-Skill: Konformitäts-Check konform; Novellen-Check live (NOR-Kopf, keine neue Novelle);
      `lehrplan/METADATA.md`-Belegzeile 2026-09-29; Issue **#3** geschlossen; HANDOFF abgehakt

## Completed (2026-09-14)

- [x] Kohorten-Ordner `3ahwii/`: Hub `README.md` + `semesterplan-ws.md` (Vollkopie des Gerüsts + Sondereinheit vor UE 1)
- [x] Agentic-Coding-Sondereinheit `3ahwii/2026-09-15_agentic-coding-einstieg/` (INFI-angepasst) + `3ahwii/windows-debloat.md`
- [x] veraltete Pfad-Referenzen in `lehrplan/hwii/jg3-semesterplan-{ws,ss}.md` korrigiert (keine inhaltliche Änderung)
- [x] `docs/ai/` (ARCHITECTURE/DECISIONS-ADR/STATE/HANDOFF) + `README.md`-Strukturzeile
- [x] lehrplan-Skill Aufgabe A (Konformitäts-Check) + Aufgabe 2 (Erläuterungs-Ebene) —
      `LEHRPLAN.md` (8 Überblicke, 46 Erläuterungen) + `2HWII`/`3HWII`/`4HWII`/`5HWII`
- [x] 11 beim Retrofit gebrochene Relativ-Links repariert (Link-Check = 0)
- [x] `HWII_INFI.pdf`-Duplikat in `GRG-SWP/lehrplan/swp-hwii/` entfernt (byte-identisch);
      SWP-`METADATA.md`/`HANDOFF.md` aktualisiert
- [x] `lehrplan-annotator`-Subagent registriert (`~/.config/opencode/agents`-Symlink),
      auf Kopiervorlage getestet, für die Annotations-Läufe eingesetzt; `HANDOFF.md` fortgeschrieben
- [x] optionale „Für Eifrige"-Erweiterung (Issue **#4**): `opencode-server-windows.md` (Dienst
      NSSM/Task Scheduler, Passwort, Aliase `oc`/`ocr` mit `--dir`) + `opencode-telegram-bot.md`
      (Anleitung), verlinkt aus dem UE-README

## Completed (previous cycle, 2026-09-07)

- [x] **Vollmigration auf Standard-Layout** (2026-09-07): `lehrplan/` enthält ①-Extrakt
      (`LEHRPLAN.md`), RIS, METADATA, Schuladaption-PDF, Klassenordner
      `2HWII`–`5HWII` je mit `<KLASSE>.lehrplan.md` (neu aus ① extrahiert),
      sowie `kompetenzmodule/`; alle internen Links repariert
- [x] RIS-Novellen-Check live bestätigt (2026-09-07: „zuletzt geändert durch“ 235/2019);
      `lehrplan`-Skill verschärft (Standard-Layout verbindlich, Mapping INFI→HWII)
- [x] Cross-Repo-Links in GRG-SWP auf neue GRG-INFI-Pfade angepasst

## Completed (previous cycle, 2026-07-26)

- [x] Schichten-Vergleich ①↔②↔③ (Befund: ② ≡ ①; ③-Redaktion LEHRPLAN.md korrigiert)
- [x] `lehrplan/hwii/RIS.md` (INFI-Sicht) + `HWII_INFI.pdf` ins Repo kopiert
- [x] `lehrplan/kompetenzmodule/` (Matrix, km5/km6 voll, km3/km4 Gerüst+, km7/8/9 Gerüste)
- [x] `lehrplan/hwii/3HWII/` (Drehscheibe inkl. SWP-Verbund, Kollegen-Soll, Offene Punkte; Semesterpläne
      WS/SS je 13 UE + 2 PLF, Sync mit GRG-SWP)
- [x] `jg3-einheiten.md` verlustfrei migriert + gelöscht; LEHRPLAN/METADATA/README/AGENTS
      aktualisiert
- [x] Verifikation: 0 kaputte Links · UE-Zählung 13+2 · Abdeckung KM5/KM6 · RIS-Stichproben
- [x] `docs/ai/`-Wissensbasis etabliert (DECISIONS/CONVENTIONS/PITFALLS/DOMAIN/ARCHITECTURE/
      STATE/HISTORY)

## Pending

- [ ] **Kohorten-Nachzug 3ahwii:** Prepared Lesson `unterricht/KM5-01-nodejs-prisma/` in
      `3ahwii/2026-09-29_rep-ohne-node/` übernehmen (Ordner/Präambel „ohne Node" ersetzen) und
      Stack-Zeilen in `3ahwii/README.md`/`MISSION.md` auf „Prisma via Node" angleichen
- [x] lehrplan-Skill regulär in INFI anwenden / Novellen-Check — Issue **#3** (erledigt 2026-09-29)
- [ ] Kollegen-Thema abstimmen (Vorschlag: `lehrplan/hwii/3HWII/README.md` → Kollegen-Soll) — **menschlich**,
      vor WS-Start
- [ ] PLF-Termine nach Schulkalender in `lehrplan/hwii/jg3-semesterplan-*.md` eintragen
- [ ] PostgreSQL-Docker-Demo (WS UE 11) vorbereiten/testen; Fallback: Konzeptlehre
- [ ] Musik-Streaming-DB (Dauerbeispiel) Seed-Stand prüfen/versionieren
- [ ] Domänenwahl mit der Klasse (SS ~UE 9, gemeinsam mit SWP)

## Blockers

None. (Offene Punkte sind organisatorisch, nicht technisch.)

## Next Session Suggestion

PLF-Termine + Kollegen-Absprache-Ergebnis in `lehrplan/hwii/3HWII/` nachpflegen; PG-Docker-Demo bauen.
Re-Check RIS: Sommer 2027.
