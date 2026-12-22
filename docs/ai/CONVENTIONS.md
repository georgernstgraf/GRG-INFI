---
type: Conventions
title: CONVENTIONS — GRG-INFI
description: Doku- und Lernplattform-Konventionen: Lehrplan-Layout, Unterrichtsmaterial, Lesson-Manifest
tags: [infi, conventions]
generated: { by: opencode/knowledge-persistence, at: 2026-12-22T14:51:29Z }
status: stable
sources:
  - id: issue-29
    resource: https://github.com/georgernstgraf/GRG-INFI/issues/29
    title: Lernplattform: Docs-Seitenleisten aus Lesson-Manifest, Landing Page, Bootstrap-Nachrüstung KM5-01
---
# Conventions

Coding patterns, naming rules, and style agreements for this project.
Follow these without question. Do not deviate unless explicitly told.

> Repo-Grundregeln (Deno/TS/SQL, Formatierung, Kommentarsprache): Root-`AGENTS.md`.
> Hier nur die Doku-Konventionen der Lehrplan-Landschaft (PMM-Stil; seit 2026-09-07
> im Skill-Standard-Layout unter `lehrplan/`).

## Doku-Struktur (PMM-Stil, Standard-Layout)

- Alles Lehrplan-Bezogene unter `lehrplan/` (Skill-Standard-Layout, Migration 2026-09-07; Zweig-Retrofit 2026-09-10):
  - `hwii/LEHRPLAN.md` = offizieller ①-Extrakt aller Jahrgänge (die QUELLE);
  - Klassen-Extrakte `hwii/<KLASSE>/` (UPPERCASE, z. B. `2HWII/`–`5HWII/`) je mit
    `<KLASSE>.lehrplan.md` (klassenrelevanter ①-Extrakt: Bildungs- und Lehraufgabe +
    Lehrstoff der KM des Jahrgangs);
  - aktuelle Klassenordner zusätzlich mit `README.md` (Drehscheibe).
- KM-Steckbriefe in `lehrplan/kompetenzmodule/kmN.md`; Matrix + Zeitmodell in `lehrplan/kompetenzmodule/README.md`.
- Planungs-Ebene im Zweig-Ordner: `lehrplan/hwii/` mit `jgN-einheiten.md` und `jgN-semesterplan-{ws,ss}.md`.
- Klassenordner **groß** schreiben (z. B. `lehrplan/hwii/3HWII/`, mögliche Parallelklassen 3a/3b).
- Schichten-Notation: **①** offizieller RIS-Text · **②** Schuladaption · **③** Unterricht/Repo-Didaktik.

## Unterrichtsmaterial vs. lauffähiger Code

- `unterricht/` ist **reiner Material-Ordner** (HTML/Markdown + zentrale `assets/`) — **kein
  lauffähiger Projektcode** (Skill `create-lesson`, ADR 2026-10-05).
- Lauffähige Beispielprojekte liegen **außerhalb** `unterricht/`, im Root-Ordner `Beispielprojekte/`.
- Lessons verweisen per relativem Link auf ihr Beispielprojekt (`../../Beispielprojekte/<slug>/`)
  und duplizieren keinen Projektcode; Code-Beispiele im `lesson.html` sind Lehrmaterial.

## Lernplattform (Lesson-Manifest)

- `assets/lessons.js` ist die **einzige Quelle** der Lesson-Liste (Gruppen + je Lesson `path`,
  `title`, `blurb`, `group`). Neue Lessons werden im **Manifest** eingetragen — nicht mehr in
  `index.html`.
- Root-`index.html` ist die **Landing Page**; die Lesson-Liste (`#lesson-index`) und die linke
  Navigations-Leiste rendert `assets/nav.js` aus dem Manifest. Das In-Page-TOC rechts gibt es nur
  bei exaktem Manifest-Treffer unter `unterricht/`; Kohorten- und Standalone-Seiten bleiben ohne
  Toggles.
- Zentrale Assets: `lesson.css`, `theme.js`, `quiz.js`, `loader.js`, `site.js`, `tables.js`,
  `github-pages-link.js`, `lessons.js`, `nav.js`. `assets/loader.js` lädt nach den Seiten-Assets
  `site.js`, `tables.js`, `github-pages-link.js`, `lessons.js`, `nav.js` (Manifest vor Logik).
- Manifest-Einträge: `path` genau ein Pfad pro Zeile in doppelten Anführungszeichen, Form
  `unterricht/<lesson>/lesson.html`, relativ zum Repo-Root; `blurb` ist Klartext (`nav.js` setzt
  `textContent`, HTML-Markup erscheint wörtlich); `group` muss in `window.SITE.lessonGroups`
  definiert sein.
- `assets/nav.js` wird aus GRG-PMM übernommen: Code ab `(function () {` byte-identisch, nur der
  Kopfkommentar nennt Repo und Herkunft; Muster-Änderungen entstehen zuerst in GRG-PMM.
- Die KM5-Reihenfolge im Manifest ist der Lernpfad, nicht numerisch — so lassen.

## Semesterplan-Format

- **13 echte UE + 2 PLF-DS** pro Semester; 1 UE = 1 Doppelstunde (2 h).
- PLF 1 nach UE 7, PLF 2 nach UE 13; PLF-DS stehen im Block „Reservierte DS" (R1/R2).
- UE-Tabellen: Spalten `UE | Thema | KM-Bezug (①) | Inhalt / HÜ`; gruppiert unter
  Zwischenüberschriften (UE 1–3, UE 4–7, …).
- Optional: „Bonus-UE" (+1) bei Ausfallfreiheit; „Kollegen-Parallelnotiz" bei Split-Unterricht.
- Footer: Schwerpunkte-Verteilung + Synchronisations-Notiz zum Partnerfach (SWP-Verbund).

## Steckbrief-Format (volle KMs)

- Header: Klasse/Semester, Wochenstunden (mit Split), Zeitmodell, Bereich, Links zu Plan/Verbund.
- Abschnitte: „Worum geht es?" · „Wofür braucht man das in der Praxis?" ·
  „Inhalte" (Wissen/Verstehen/Können) · ggf. „Kollegen-Soll" · „Ressourcen & Stack" (Tabelle)
  · Mitgenommen aus … / Mitnahme nach … · Schwachstellen-Watchlist.
- Gerüst-KMs (km3/4/7/8/9): Kurzform mit „Worum geht es? (Skizze)", Inhaltsliste,
  Lücken/Übererfüllung, Klärungsfragen.

## Links

- Repo-interne Links **relativ**; Cross-Repo-Links (GRG-SWP) als **GitHub-URL**
  (`https://github.com/georgernstgraf/GRG-SWP/blob/main/…`).
- Lehrstoff-Zitate ① wörtlich (aus NOR40217058), Schuladaption ② als `HWII_INFI.pdf`
  in `lehrplan/` beilegen.

## Sprache

- Doku auf Deutsch; Lehrplan-/RIS-Terminologie unverändert übernehmen
  (z. B. „Bildungs- und Lehraufgabe", „Kompetenzmodul").
