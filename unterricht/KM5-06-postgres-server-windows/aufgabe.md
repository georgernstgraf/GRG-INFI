# Aufgabe KM5-06 — PostgreSQL-Server unter Windows

Die drei Beispiele sind deine Mitarbeit. Die vollständige Erklärung steht in
`lesson.html`; hier stehen die Aufgaben zum Abgeben. Abgabe nach Vorgabe
deiner Lehrperson (Markdown mit Befehlen, Ausgaben und Begründungen).

---

## Beispiel 1: Server freigeben und Rechte vergeben

Dein PostgreSQL-18-Dienst läuft lokal auf `localhost:5432`. Du willst deinen
Server für das Klassenzimmer-WLAN freigeben und danach mit abgestuften
Rechten betreiben.

**Teilaufgaben:**

1. **Vorhersage (vor dem Ausführen notieren):** Du öffnest der Reihe nach nur
   *ein* Tor: (a) nur `listen_addresses = '*'` und Neustart, (b) zusätzlich
   die Firewall-Regel für das Subnetz, (c) zusätzlich der passende
   `pg_hba.conf`-Eintrag. Notiere für jede Stufe, was deine Sitznachbarin
   bei `Test-NetConnection` und bei `psql` sieht. Begründe mit den drei Toren.
2. **Freigabe konfigurieren:** Ermittle deine WLAN-IP und dein Subnetz
   (`ipconfig`, `Get-NetConnectionProfile`). Setze `listen_addresses` per
   `ALTER SYSTEM`, starte den Dienst neu und prüfe mit
   `Get-NetTCPConnection -LocalPort 5432 -State Listen`. Lege eine
   eingehende Firewall-Regel nur für TCP 5432 und nur für dein Subnetz an,
   ergänze den passenden `pg_hba.conf`-Eintrag (`scram-sha-256`) und lade
   per `SELECT pg_reload_conf();`. Belege jeden Schritt mit dem Befehl und
   der Ausgabe.
3. **Datenbank und Rollen:** Lege zuerst die Login-Rolle `app` mit Passwort
   an, dann die Datenbank `blockchain` mit Owner `app` (nicht in `postgres`
   arbeiten) und wechsle mit `\c blockchain` hinein.
   Lege die Gruppenrollen `leser` und `schreiber` (`NOLOGIN`) sowie die
   Login-Rolle `app_user` mit Passwort an. Lege als `app` die Tabellen
   `block(id, hash)` und `transaktion(id, block_id, betrag)` an und befülle
   sie mit je zwei Zeilen. Gib `leser` das Recht, beide Tabellen zu lesen,
   und `schreiber` zusätzlich das Recht, in `transaktion` einzufügen.
   `app_user` soll Mitglied von `leser` und `schreiber` sein. Richte
   Default Privileges für künftige Tabellen von `app` ein.
4. **Nachweis und Aufräumen:** Verbinde dich von einem zweiten Rechner als
   `app_user` auf `blockchain`. Zeige mit je einem Befehl, dass `SELECT`
   funktioniert und `INSERT` in `block` sowie `CREATE TABLE` verweigert
   werden. Gib die Ausgaben von `\du`, `\l blockchain`, `\dn+` und `\dp`
   wieder. Entferne danach die Firewall-Regel und den
   `pg_hba.conf`-Eintrag wieder (bzw. setze `listen_addresses` zurück) und
   erkläre, warum das Aufräumen zur Freigabe dazugehört.

---

## Beispiel 2: Selbsttest im WÜ-Format

Kreuze jeweils **alle** zutreffenden Optionen an (0 bis 4 können richtig
sein). Schreibe danach die Musterlösung mit einer kurzen Begründung zu jeder
Option.

**Frage 1 — Betrieb und Konfiguration**

- [ ] `listen_addresses = '*'` wird erst nach einem Neustart des
  PostgreSQL-Dienstes wirksam.
- [ ] Eine Änderung an `pg_hba.conf` wird durch `SELECT pg_reload_conf();`
  ohne Dienst-Neustart wirksam.
- [ ] Eine Rolle ohne `LOGIN` kann als Gruppenrolle Rechte bündeln.
- [ ] Ein `GRANT SELECT` in der Datenbank `postgres` gilt automatisch auch
  für Tabellen in `blockchain`.

**Frage 2 — Rollen und Rechte**

- [ ] `GRANT SELECT ON TABLE block TO leser;` gilt nur in der Datenbank, in
  der der Befehl ausgeführt wurde.
- [ ] Rollen werden pro Datenbank angelegt und existieren nur dort.
- [ ] Der Owner einer Datenbank verliert seine eigenen Rechte, sobald
  `REVOKE CONNECT ON DATABASE ... FROM PUBLIC;` ausgeführt wird.
- [ ] Neue Rollen haben in PostgreSQL 18 automatisch das Attribut `LOGIN`.

**Frage 3 — Werkzeuge und Diagnose**

- [ ] pgAdmin 4 ist das offizielle PostgreSQL-Administrationswerkzeug und wird
  beim Windows-Installer mitinstalliert.
- [ ] Azure Data Studio wurde am 28. Februar 2026 eingestellt.
- [ ] DBeaver Community ist das offizielle PostgreSQL-Admin-Tool.
- [ ] `Test-NetConnection <ip> -Port 5432` mit `TcpTestSucceeded : True`
  beweist, dass die Anmeldung per Passwort funktioniert.

**Musterlösung:**

- Frage 1: richtig sind 1, 2 und 3. Option 4 ist falsch, weil ein `GRANT`
  an Objekten der gerade verbundenen Datenbank hängt; Rollen sind zwar
  cluster-weit, Tabellenrechte aber nicht.
- Frage 2: richtig ist nur 1. Rollen sind cluster-weit (2 falsch), der Owner
  behält seine Rechte unabhängig von `REVOKE ... FROM PUBLIC` (3 falsch),
  und neue Rollen haben standardmäßig kein `LOGIN` (4 falsch).
- Frage 3: richtig sind 1 und 2. DBeaver Community ist ein universeller,
  kostenloser Client, aber nicht das offizielle PostgreSQL-Werkzeug (3
  falsch). `Test-NetConnection` prüft nur TCP-Erreichbarkeit — also Tor 1
  und 2 —, nicht die Anmeldung (4 falsch).

---

## Beispiel 3: Transfer — zweite Datenbank, neues Rollenmodell

Auf demselben PostgreSQL-Cluster soll eine zweite Datenbank `bibliothek`
entstehen. Die Rollen aus Beispiel 1 existieren bereits im Cluster.

**Teilaufgaben:**

1. **Entwerfen:** Lege ein Rollenmodell mit den Gruppenrollen `lehrer` und
   `schueler` sowie mindestens je einer Login-Rolle an. Entscheide, welche
   Rechte jede Gruppe auf die Tabellen `buch(id, titel, autor)` und
   `ausleihe(id, buch_id, schueler_name, ausgeliehen_am)` braucht.
   Begründe jede Entscheidung nach dem Least-Privilege-Prinzip.
2. **Umsetzen:** Schreibe die vollständige SQL-Folge für die Datenbank
   `bibliothek` (Datenbank anlegen, Verbindung wechseln, Tabellen anlegen,
   Rollen anlegen bzw. wiederverwenden, `GRANT` für Datenbank, Schema,
   Tabellen und Sequenzen, Default Privileges). Achte darauf, dass die
   Rollen nicht doppelt angelegt werden und dass du dich vor den Grants mit
   der richtigen Datenbank verbindest.
3. **Vergleichen und begründen:** Zeige, dass dieselbe Rolle in `blockchain`
   und `bibliothek` unterschiedliche Rechte haben kann. Erkläre, warum ein
   `GRANT ON ALL TABLES IN SCHEMA public` allein nicht reicht, sobald später
   neue Tabellen dazukommen, und welches Werkzeug (pgAdmin 4, DBeaver,
   `psql`) du für die Rechteverwaltung wählst — mit Begründung.
4. **Ausblick:** Beschreibe in zwei bis drei Sätzen, wie Row-Level Security
   (RLS) ergänzend sicherstellen könnte, dass eine Schülerin nur ihre
   eigenen Ausleihen sieht, ohne die Tabellenrechte zu ändern.
