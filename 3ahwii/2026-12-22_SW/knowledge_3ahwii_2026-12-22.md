# Knowledge Test – 3AHWII – 2026-12-22

**Name:** _________________________________

**Gesamtpunkte:** 90 (15 Multiple-Choice-Fragen zu je 4 Punkten + 2 Freitext-Fragen zu je 15 Punkten)

**Themen:** Normalformen (1NF–3NF), SQL-Wiederholung (Self-JOIN, COUNT, WHERE/HAVING), ORM (Prisma 7, Drizzle), Blockchain als Datenbank

**Nachschlagen im Repo:** Alle Pfadangaben sind relativ zum Wurzelverzeichnis des geklonten GRG-INFI-Repositories; `lesson.html`-Dateien lassen sich im Browser öffnen, die übrigen Dateien im Editor lesen.

---

## Hinweise

- Bei jeder Aussage steht eine leere Klammer `[ ]`. Ersetze sie durch `[x]`,
  wenn die Aussage zutrifft. Lass sie leer, wenn sie nicht zutrifft.
- Hältst du eine Aussage für mehrdeutig, schreibe `[-]` und begründe das in
  einem Satz unter der Frage. Eine so markierte Aussage zählt 0 Punkte.
- Pro Frage können mehrere Aussagen zutreffen. Für jede richtig behandelte
  Aussage gibt es 1 Punkt (zutreffend angekreuzt bzw. nicht zutreffend leer
  gelassen), für jede falsch behandelte Aussage 1 Punkt Abzug (zutreffend
  leer gelassen bzw. nicht zutreffend angekreuzt). Pro Frage sind mindestens
  0 und höchstens 4 Punkte möglich. Raten zahlt sich also nicht aus.
- Erlaubte Hilfsmittel: keine.

**Wertung Multiple-Choice:** Pro Aussage +1 Punkt für richtig behandelt und
−1 Punkt für falsch behandelt; pro Frage mindestens 0 und höchstens 4 Punkte.
Eine mit `[-]` markierte Aussage zählt 0 Punkte (weder +1 noch −1).

---

## Multiple-Choice-Fragen (15 × 4 Punkte = 60 Punkte)

### 1. Blockchain als Datenbank

Welche Aussagen zur Blockchain als Datenbank sind richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `Beispielprojekte/sa-01-blockchain-als-datenbank/README.md`

[ ] Eine Blockchain ist ein Append-only-Ledger: Neue Einträge werden angehängt, bestehende Zeilen werden nicht per UPDATE oder DELETE geändert.
[ ] Ein falsch gebuchter Betrag wird korrigiert, indem die betroffene Zeile per UPDATE überschrieben wird.
[ ] Der Kontostand wird aus den gespeicherten Buchungen berechnet, zum Beispiel mit SUM über die Transaktionen, statt als eigene Spalte gespeichert zu werden.
[ ] Ein Knoten-Replikat ist dasselbe wie ein Backup: Beim Wiederherstellen werden die Daten einfach aus der Kopie zurückgespielt.

### 2. Hash und Merkle-Baum

Welche Aussagen zu Hashfunktion und Merkle-Baum sind richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `Beispielprojekte/sa-01-blockchain-als-datenbank/chain.ts`

[ ] Der Block-Hash speichert die Transaktionsbeträge im Klartext und ist damit der eigentliche Datenspeicher.
[ ] Eine Hashfunktion wie SHA-256 ist deterministisch, lawinenartig und einwegig; eine kleine Änderung am Eingang liefert einen völlig anderen Hash.
[ ] Die Merkle-Wurzel entsteht durch paarweises Hashen der Transaktions-Hashes bis zu einer einzigen Wurzel; bei ungerader Blattzahl wird das letzte Blatt mit sich selbst gepaart.
[ ] Ein Einschlussbeweis für eine Transaktion in einem Block mit 1024 Transaktionen braucht nur rund 10 Geschwister-Hashes auf dem Pfad zur Wurzel, nicht den ganzen Block.

### 3. Proof of Work und Nonce

Welche Aussage zu Proof of Work und Nonce ist richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `Beispielprojekte/sa-01-blockchain-als-datenbank/chain.ts`

[ ] Die Nonce ist eine Zufallszahl ohne eigentlichen Zweck und beeinflusst den Block-Hash nicht.
[ ] Proof of Work beweist, dass die in der Kette gespeicherten Daten wahr sind.
[ ] Bei Schwierigkeit d erwartet man im Mittel 16 · d Versuche, weil die Nonce nur d-mal erhöht wird.
[ ] Beim Mining wird die Nonce verändert, bis der Block-Hash mit der vereinbarten Anzahl Hex-Nullen beginnt; die Schwierigkeit wird so angepasst, dass die Blockzeit ungefähr konstant bleibt.

### 4. Signaturen, Schlüssel und Wallet

Welche Aussagen zu Signaturen, Schlüsselpaaren und Wallets sind richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `GLOSSAR.md` (Abschnitt „Blockchain und verteilte Datenbanken“)

[ ] Eine Transaktion wird mit dem privaten Schlüssel signiert und von jedem Knoten mit dem zugehörigen öffentlichen Schlüssel geprüft.
[ ] Eine Wallet ist ein Programm oder Gerät, das die privaten Schlüssel verwahrt; die Coins selbst liegen in der Kette.
[ ] Die Empfängeradresse allein genügt, um Guthaben ohne privaten Schlüssel zu bewegen.
[ ] Wer Coins einer Börse anvertraut, ist technisch selbst der Verwahrer der privaten Schlüssel.

### 5. Konsens, Forks und Bestätigungen

Welche Aussagen zu Konsens, Forks und Bestätigungen sind richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `GLOSSAR.md` (Abschnitt „Blockchain und verteilte Datenbanken“)

[ ] Zwei fast gleichzeitig gefundene Blöcke auf demselben Vorgänger erzeugen einen Fork; der unterlegene Block wird verwaist, seine Transaktionen gelten als unbestätigt und wandern meist in einen späteren Block.
[ ] Entscheidend für die gültige Kette ist die Anzahl der Knoten im Netz, nicht die aufgewendete Arbeit.
[ ] Nach der Nakamoto-Regel gilt die Kette mit der meisten aufgewendeten Arbeit; bei Gleichstand gewinnt die zuerst gesehene Kette.
[ ] Nach sechs Blöcken gilt eine Transaktion bei Proof of Work praktisch als unumkehrbar, mathematisch absolut endgültig ist sie aber nicht.

### 6. Angriffe, Smart Contracts und Datenschutz

Welche Aussagen zu Angriffen und Grenzen von Blockchains sind richtig?

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `GLOSSAR.md` (Abschnitt „Blockchain und verteilte Datenbanken“)

[ ] Ein 51-%-Angreifer muss nur den angegriffenen Block neu rechnen; die folgenden Blöcke bleiben gültig.
[ ] Mit einem 51-%-Angriff kann ein Reorg eine bereits bestätigte Zahlung zurückrollen und per Double Spending doppelt ausgeben.
[ ] Ein Smart Contract ist ein rechtlich vollwertiger Vertrag, bei dem Streitfälle von einem Gericht entschieden werden.
[ ] Personenbezogene Daten on-chain vertragen sich schlecht mit der DSGVO-Löschpflicht, weil die Kette kein DELETE kennt.

### 7. Normalisierung: Anomalien

Gegeben ist die schlecht normalisierte Tabelle `bestellung(bestell_nr, kunde, plz, ort)`, in der „Wien“ bei jeder Bestellung mit PLZ 1020 erneut steht. Welche Aussagen sind richtig?

**Nachschlagen im Repo:** `unterricht/KM5-02-normalisierung/lesson.html`, `3ahwii/2026-10-06_normalformen/Aufgabe.md`

[ ] Die mehrfach gespeicherte Abhängigkeit PLZ → Ort ist ein Schema-Fehler: Ändert sich der Ortsname, müssen viele Zeilen angepasst werden (Änderungs-Anomalie).
[ ] Die Tabelle verletzt die 1NF, weil `bestell_nr` keine atomaren Werte enthält.
[ ] Die neue PLZ 8010 mit Ort „Graz“ lässt sich ohne Bestellung problemlos speichern, weil die Tabelle keinen Fremdschlüssel besitzt.
[ ] Wäre „4020 = Linz“ nur in der letzten Bestellung gespeichert, würde das Löschen dieser Bestellung auch diese Information vernichten (Lösch-Anomalie).

### 8. Normalisierung: 1NF

Welche Aussage zur 1NF ist richtig?

**Nachschlagen im Repo:** `unterricht/KM5-02-normalisierung/lesson.html`, `3ahwii/2026-10-06_normalformen/Aufgabe.md`

[ ] Eine Tabelle mit den Spalten `track1`, `track2`, `track3` hält die 1NF, weil jede Zelle nur einen einzelnen Wert enthält.
[ ] Eine Zelle mit dem Wert „Lesen, Schwimmen“ verletzt die 1NF; die Reparatur ist eine Kindtabelle mit einer Zeile pro Wert, zum Beispiel `hobby(kunde_id, hobby)`.
[ ] Die 1NF verlangt, dass jede Tabelle einen künstlichen Integer-Schlüssel wie `id` besitzt.
[ ] Eine Tabelle mit zusammengesetztem Primärschlüssel verletzt immer die 1NF.

### 9. Normalisierung: 2NF und 3NF

Gegeben sind `song_playlist(song_id, playlist_id, song_titel)` mit Primärschlüssel `(song_id, playlist_id)` und `bestellung(bestell_nr, kunde, plz, ort)` mit Primärschlüssel `bestell_nr`. Welche Aussagen sind richtig?

**Nachschlagen im Repo:** `unterricht/KM5-02-normalisierung/lesson.html`, `3ahwii/2026-10-06_normalformen/Aufgabe.md`

[ ] `song_playlist` verletzt die 2NF, weil `song_titel` nur von `song_id` abhängt; die Reparatur lagert den Titel in eine eigene `song`-Tabelle aus.
[ ] Die 2NF ist nur bei einem zusammengesetzten Schlüssel relevant; bei einem Schlüssel aus einer einzigen Spalte ist sie automatisch erfüllt.
[ ] `bestellung` verletzt die 2NF, weil `ort` von `plz` und `bestell_nr` abhängt.
[ ] Die transitive Abhängigkeit `bestell_nr → plz → ort` verletzt die 3NF; die Reparatur lagert `plz(plz, ort)` aus und verweist aus `bestellung` per Fremdschlüssel auf `plz`.

### 10. SQL: Self-JOIN

Du willst mit einem Self-JOIN alle Künstlerpaare finden, die sich dasselbe Label teilen. Welche Aussagen sind richtig?

**Nachschlagen im Repo:** `unterricht/KM5-04-wiederholung-diagnose/lesson.html`, `3ahwii/2026-09-29_rep-ohne-node/main.ts`, `3ahwii/2026-09-29_rep-ohne-node/seed-musik-mini.sql`

[ ] Ein Self-JOIN braucht zwei Aliase für dieselbe Tabelle, zum Beispiel `kuenstler x JOIN kuenstler y ON x.label_id = y.label_id`.
[ ] Die Bedingung `x.id < y.id` ist nötig, damit NULL-Werte nicht miteinander verglichen werden.
[ ] Ohne `x.id < y.id` würde jedes Paar doppelt (A–B und B–A) und zusätzlich jedes Element mit sich selbst (A–A) erscheinen.
[ ] Ein Self-JOIN ist in SQL nur zusammen mit einer `GROUP BY`-Klausel gültig.

### 11. SQL: COUNT und WHERE/HAVING

Die Tabelle `kuenstler` enthält 6 Zeilen; 5 davon haben eine `label_id`, eine hat NULL. Welche Aussage ist richtig?

**Nachschlagen im Repo:** `unterricht/KM5-04-wiederholung-diagnose/lesson.html`, `3ahwii/2026-09-29_rep-ohne-node/main.ts`, `3ahwii/2026-09-29_rep-ohne-node/seed-musik-mini.sql`

[ ] `COUNT(*)` und `COUNT(label_id)` liefern beide 6, weil `COUNT` NULL-Werte immer mitzählt.
[ ] `WHERE COUNT(*) > 1` ist korrekt, solange eine `GROUP BY`-Klausel vorhanden ist.
[ ] `COUNT(*)` liefert 6, `COUNT(label_id)` liefert 5; ein Filter auf `COUNT(*)` gehört in `HAVING`, weil `WHERE` einzelne Zeilen vor der Gruppierung filtert.
[ ] `HAVING` filtert einzelne Zeilen vor der Gruppierung, `WHERE` dagegen die Gruppen danach.

### 12. SQL: Abfrage lesen

Gegeben ist:

**Nachschlagen im Repo:** `unterricht/KM5-04-wiederholung-diagnose/lesson.html`, `3ahwii/2026-09-29_rep-ohne-node/main.ts`

```sql
SELECT k.name, COUNT(*) AS n
FROM kuenstler k
JOIN song s ON s.kuenstler_id = k.id
WHERE s.dauer_sek > 200
GROUP BY k.id
HAVING COUNT(*) >= 2
ORDER BY n DESC
LIMIT 5;
```

Welche Aussagen zur Abfrage sind richtig?

[ ] `WHERE s.dauer_sek > 200` filtert die Songs vor der Gruppierung, sodass nur Songs über 200 Sekunden in die Zählung eingehen.
[ ] `GROUP BY k.id` fasst die Songs je Künstler zu einer Gruppe zusammen; `COUNT(*)` zählt innerhalb jeder Gruppe.
[ ] `HAVING COUNT(*) >= 2` behält nur Gruppen mit mindestens zwei verbliebenen Songs; `ORDER BY n DESC LIMIT 5` liefert die fünf Gruppen mit dem größten Zähler.
[ ] `ORDER BY n DESC` sortiert aufsteigend; für die fünf größten Werte müsste man `ASC` verwenden.

### 13. Prisma 7

Welche Aussagen zu Prisma 7 im Unterrichtssetup sind richtig?

**Nachschlagen im Repo:** `3ahwii/2026-09-29_nodejs-prisma/KM5-01-nodejs-prisma.md`, `3ahwii/2026-09-29_nodejs-prisma/praxis/src/prisma.js`, `3ahwii/2026-09-29_nodejs-prisma/praxis/src/queries.js`

[ ] Prisma 7 nutzt wieder eine eingebaute Rust-Query-Engine und braucht deshalb keinen Driver Adapter.
[ ] Prisma 7 braucht zwingend einen Driver Adapter; unter Node nutzt man für SQLite zum Beispiel `@prisma/adapter-better-sqlite3` mit `better-sqlite3`.
[ ] Die Datenbank-URL für die Prisma-CLI gehört in den `generator`-Block von `schema.prisma`.
[ ] Für einen Self-JOIN hat Prisma keinen direkten Query-API-Weg; dafür gibt es den Fluchtweg `prisma.$queryRaw`.

### 14. Drizzle: Schema und Verbindung

Welche Aussage über Drizzle ORM im Unterrichtsprojekt ist richtig?

**Nachschlagen im Repo:** `Beispielprojekte/km5-05-drizzle-orm/db.ts`, `Beispielprojekte/km5-05-drizzle-orm/schema.ts`, `unterricht/KM5-05-drizzle-orm/lesson.html`

[ ] `drizzle-orm/node-sqlite` verbindet Drizzle mit `node:sqlite` (`DatabaseSync`); der Aufruf `drizzle({ client })` vermeidet die „no such table“-Falle des Pfad-Overloads.
[ ] `sqliteTable("album", ...)` legt die Tabelle sofort per `CREATE TABLE` in der SQLite-Datenbank an.
[ ] Eine Drizzle-Query wie `db.select().from(album)` wird schon beim Aufbau des Query-Builders ausgeführt; `await` ist nicht nötig.
[ ] Drizzle schreibt alle Werte direkt in den SQL-Text; `.toSQL().params` ist nur eine Anzeigehilfe ohne Bedeutung für die Sicherheit.

### 15. Drizzle: Schema, SQL und Schreiben

Welche Aussagen zur Drizzle-Nutzung sind richtig?

**Nachschlagen im Repo:** `Beispielprojekte/km5-05-drizzle-orm/schema.ts`, `Beispielprojekte/km5-05-drizzle-orm/demo.ts`, `unterricht/KM5-05-drizzle-orm/lesson.html`

[ ] Im Drizzle-Schema muss der TypeScript-Name eines Feldes immer mit dem DB-Spaltennamen übereinstimmen; `artistId` und `artist_id` gehen nicht.
[ ] Mit `.toSQL()` kann man das erzeugte SQL ansehen: Die Spaltennamen kommen aus dem Schema, die Werte stehen im `params`-Array.
[ ] Ein `db.update(track).set({ dauerSek: 0 })` ohne `.where(...)` ändert alle Zeilen der Tabelle `track`; Drizzle verhindert das nicht.
[ ] Ein `insert` mit `artistId: 99`, obwohl Artist 99 nicht existiert, wird von Drizzle automatisch repariert und legt den fehlenden Artist an.

---

## Freitext-Fragen (2 × 15 Punkte = 30 Punkte)

Beantworte die Fragen in ganzen Sätzen und begründe deine Antworten. Schreibe deine Antwort jeweils direkt unter die Frage.

### 16. Kühlkette: Blockchain als Nachweis

Ein Logistikverband aus 40 Speditionen, die einander nicht vertrauen, will die Temperaturmessungen einer Kühlkette lückenlos und nachprüfbar belegen. Ein Mitglied schlägt vor, alle Messwerte direkt on-chain zu speichern.

**Nachschlagen im Repo:** `unterricht/SA-01-blockchain-als-datenbank/lesson.html`, `unterricht/SA-01-blockchain-als-datenbank/aufgabe.md`, `Beispielprojekte/sa-01-blockchain-als-datenbank/demo.ts`

**a)** Nenne zwei Vorteile der Blockchain-Konstruktion, die für diesen Fall sprechen, und begründe, warum eine relationale Datenbank mit einem zentralen Betreiber hier weniger passend ist. (4 Punkte)

**b)** Erkläre das Oracle-Problem an diesem Beispiel und beschreibe eine Alternative, die die Unveränderlichkeit der Kette nutzt, ohne alle Rohdaten on-chain zu speichern. (4 Punkte)

**c)** Jemand ändert nachträglich einen Temperaturwert in Block 1. Beschreibe, welche Felder im Block neu berechnet werden müssen und warum es nicht genügt, nur Block 1 neu zu minen. (4 Punkte)

**d)** Nenne zwei Kosten oder Nachteile, die der Verband bei einer öffentlichen Proof-of-Work-Kette einkalkulieren muss. (3 Punkte)

Deine Antwort:

```

```

### 17. Normalisierung: Ausleihen zerlegen

Eine Bibliothek speichert Ausleihen in der Tabelle `ausleihe(ausleih_nr, medium_nr, leser_name, plz, ort, medium_titel, tage)` mit dem Primärschlüssel `(ausleih_nr, medium_nr)`. Es gelten die Abhängigkeiten `ausleih_nr → leser_name, plz`, `plz → ort` und `medium_nr → medium_titel`.

**Nachschlagen im Repo:** `unterricht/KM5-02-normalisierung/lesson.html`, `3ahwii/2026-10-06_normalformen/Aufgabe.md`

**a)** Prüfe die 1NF und die 2NF der Tabelle und begründe, welche Abhängigkeiten verletzt sind. (6 Punkte)

**b)** Zerlege die Tabelle schrittweise bis zur 3NF. Gib alle resultierenden Tabellen mit Primärschlüsseln und Fremdschlüsseln an und begründe, warum `ort` ausgelagert wird. (6 Punkte)

**c)** Welche Anomalie beseitigt die Auslagerung von `plz(plz, ort)`? Erkläre sie am Beispiel dieser Bibliothek. (3 Punkte)

Deine Antwort:

```

```

---

**Gesamtpunkte: 90** (60 MC + 30 Freitext)

Gutes Gelingen!
