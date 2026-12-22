/* =========================================================================
   GRG-INFI — Lesson-Manifest (Single Source of Truth für die Navigation).

   Übernommen aus GRG-PMM assets/lessons.js (#65). Enthält alle Lessons der
   Lernplattform, gruppiert wie die Landing Page.
   Felder je Lesson:
     path  — Pfad unterhalb des Repo-Roots. Bewusst **genau ein Pfad pro
             Zeile** in doppelten Anführungszeichen, damit Prüfskripte die
             Pfade per grep extrahieren und Existenz + Gegenprobe prüfen
             können (jede Lesson im Manifest, jeder Manifest-Pfad existiert).
     title — Titel der Lesson (so wie im bisherigen Navigator).
     blurb — Ein-Zeiler „Worum geht's“ (leer, wenn die Lesson keinen hat;
             Klartext — die Landing Page setzt textContent).
     group — Kennung aus window.SITE.lessonGroups (Reihenfolge dort = Anzeige).

   Wird von assets/loader.js VOR assets/nav.js geladen (Daten vor Logik).
   Die Root-index.html rendert ihre Liste aus diesem Manifest; die Sidebar
   in assets/nav.js markiert die aktuelle Lesson per exaktem Pfadvergleich.
   Die KM5-Reihenfolge ist der Lernpfad, nicht numerisch — bewusst so.
   ========================================================================= */
window.SITE = window.SITE || {};

window.SITE.lessonGroups = [
  { id: "km5", label: "3. Jahrgang — Wintersemester (KM5)" },
  { id: "km6", label: "3. Jahrgang — Sommersemester (KM6)" },
  { id: "sa", label: "Schulautonom — Querschnitt (SA)" }
];

window.SITE.lessons = [
  { path: "unterricht/KM5-04-wiederholung-diagnose/lesson.html", title: "Wiederholung Jg II & Diagnose", blurb: "Self-JOIN, COUNT(*) vs. COUNT(spalte), WHERE vs. HAVING", group: "km5" },
  { path: "unterricht/KM5-01-nodejs-prisma/lesson.html", title: "Node.js + Prisma 7 (Einstieg)", blurb: "Werkzeugkette, Schema, erste Prisma-Queries", group: "km5" },
  { path: "unterricht/KM5-05-drizzle-orm/lesson.html", title: "Drizzle ORM — typsicherer Datenbankzugriff", blurb: "TypeScript-Schema, typsichere Queries, erzeugtes SQL lesen (toSQL())", group: "km5" },
  { path: "unterricht/KM5-02-normalisierung/lesson.html", title: "Normalisierung 1NF–3NF", blurb: "Anomalien, 1NF & 2NF gründlich, 3NF; Fehlersuche + Aufgabe", group: "km5" },
  { path: "unterricht/KM5-03-unterabfragen-eins/lesson.html", title: "Unterabfragen I — Skalar, Zeile, Tabelle", blurb: "Subqueries in WHERE/SELECT/FROM, Alias- & Skalar-Regeln", group: "km5" },
  { path: "unterricht/KM5-06-postgres-server-windows/lesson.html", title: "PostgreSQL-Server unter Windows", blurb: "Dienst & listen_addresses, Windows-Firewall, pg_hba.conf, Rollen vs. User, GRANT/REVOKE, Werkzeuge (pgAdmin 4, DBeaver …)", group: "km5" },
  { path: "unterricht/KM6-01-prisma-werkzeuge/lesson.html", title: "Prisma 7 — Werkzeuge & Migrations", blurb: "CLI, migrate, db pull, Studio", group: "km6" },
  { path: "unterricht/KM6-02-prisma-query-api/lesson.html", title: "Prisma 7 — Query API & CRUD", blurb: "create/find*/update/upsert/delete, Aggregate, $transaction", group: "km6" },
  { path: "unterricht/SA-01-blockchain-als-datenbank/lesson.html", title: "Blockchain als Datenbank", blurb: "Append-only Ledger, Hash-Kette & Merkle-Wurzel, Konsens, Angriffe, Krypto-Diebstähle", group: "sa" },
  { path: "unterricht/SA-02-facebook-datenbank/lesson.html", title: "Die Datenbank hinter Facebook", blurb: "10 Milliarden Reads/s, Sharding & Lokalität, MyRocks, TAO, ZippyDB, wo Locking passiert, Leases", group: "sa" }
];
