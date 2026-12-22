# PostgreSQL unter Windows installieren — localhost:5432 als Dienst

> Anleitung für die 3AHWII: PostgreSQL 18 lokal installieren, als Windows-Dienst
> mit Autostart einrichten und prüfen. Danach lauscht der Server auf
> `localhost:5432` — nichts davon braucht Admin-Rechte im Unterricht, nur die
> Installation selbst einmal.

---

## Schritt 0 — Installer herunterladen **und** SHA256 prüfen

1. Installer von der offiziellen Seite laden:
   <https://www.postgresql.org/download/windows/> → Link zu **EDB** (Installer x64, Version 18).
2. Die Seite EDB zeigt eine **SHA256-Summe** für die geladene Datei. Diese prüfen,
   **bevor** man sie ausführt — Power Shell öffnen (reicht, kein Admin nötig), im
   Download-Ordner:

   ```powershell
   Get-FileHash .\postgresql-18.x-x-x-windows-x64.exe -Algorithm SHA256
   ```

   oder in der klassischen Eingabeaufforderung:

   ```cmd
   certutil -hashfile postgresql-18.x-x-x-windows-x64.exe SHA256
   ```

3. Den ausgegebenen Hash mit der Summe auf der EDB-Seite vergleichen
   (Groß-/Kleinschreibung ist egal). Stimmen sie überein, ist die Datei
   unversehrt angekommen. Einzeilig als `True`/`False`:

   ```powershell
   (Get-FileHash .\postgresql-18.x-x-x-windows-x64.exe -Algorithm SHA256).Hash `
     -eq "HIER_DIE_SUMME_VON_DER_SEITE"
   ```

## Schritt 1 — Installation (alles auf Default lassen)

Installer mit Doppelklick starten (Windows fragt nach Admin-Rechten — erlaubt):

| Dialogfeld | Einstellung |
|---|---|
| Installationsordner | Default lassen |
| Komponenten | alles angehakt lassen (Server, pgAdmin 4, Command Line Tools) |
| Datenverzeichnis | Default lassen |
| **Superuser-Passwort** | **sorgfältig wählen und notieren** — das ist das Passwort für den DB-User `postgres` |
| **Port** | **5432** belassen |
| **Locale** | Default lassen |
| Stack Builder am Ende | abwählen (brauchen wir nicht) |

Der Installer richtet dabei automatisch ein:

- **Windows-Dienst** `postgresql-x64-18` mit Starttyp **Automatisch**
  → Server startet bei jedem Boot von selbst,
- Dienst-Account `NT AUTHORITY\NetworkService` (kein eigenes Passwort nötig),
- `listen_addresses = localhost` → der Server ist **nur von diesem Rechner**
  erreichbar, kein Firewall-Problem.

## Schritt 2 — Verifizieren

Neues PowerShell-Fenster aufmachen (damit `psql` im PATH landet):

```powershell
Get-Service postgresql*                     # Status: Running, StartType: Automatic
Test-NetConnection localhost -Port 5432     # TcpTestSucceeded : True
psql -h localhost -U postgres -d postgres   # Passwort aus Schritt 1 eingeben
```

In der psql-Shell `SELECT version();` eintippen — erscheint `PostgreSQL 18…`,
ist alles fertig. Verlassen mit `\q`.

> **Windows-Besonderheit:** Immer `psql -h localhost …` mitgeben. Unter Windows
> ist `localhost` zwar der Standard-Host von libpq, aber ohne `-h` ist nicht
> sichtbar, dass TCP gemeint ist — und sobald der Server auf einer anderen
> Adresse lauscht oder du einen anderen Rechner ansprichst, brauchst du die
> Angabe ohnehin.

## Schritt 3 — Eigene Datenbank anlegen (empfohlen)

Nicht in der System-Datenbank `postgres` arbeiten, sondern eine eigene:

```bash
psql -h localhost -U postgres
CREATE DATABASE schule;
\c schule          -- hineinwechseln
```

## Passwort ändern oder neu setzen

Wenn das Passwort aus Schritt 1 verloren geht oder geändert werden soll:

```bash
psql -h localhost -U postgres -c "\password"
```

Fragt zweimal interaktiv ab (nichts sichtbar im Terminal, nichts in der History).
Funktioniert nur, wenn man noch eingeloggt ist — sonst:

```powershell
# Dienst stoppen, Server einmalig im Einzelbenutzermodus starten:
net stop postgresql-x64-18
& "C:\Program Files\PostgreSQL\18\bin\postgres.exe" --single -D "C:\Program Files\PostgreSQL\18\data" postgres
# dann:  ALTER USER postgres WITH PASSWORD 'neues-passwort';   und Strg+C, danach:
net start postgresql-x64-18
```

## Stolperfallen

| Symptom | Ursache | Behebung |
|---|---|---|
| Server läuft heute, aber nach Reboot nicht | Dienst-Starttyp steht auf *Manuell* | `Set-Service postgresql-x64-18 -StartupType Automatic` (PowerShell als Admin) |
| `Test-NetConnection` schlägt fehl | Port belegt (alter XAMPP/Postgres-Rest) | `netstat -ano \| findstr 5432` — anderen Prozess beenden oder Installer mit anderem Port wiederholen |
| `psql: error: could not connect` | falscher Host, Dienst aus oder falscher Port | `Get-Service postgresql*` prüfen und `psql -h localhost -U postgres …` mit explizitem Host verwenden |
| Passwort vergessen | — | Einzelbenutzermodus, siehe oben |
| Installer meldet „user already exists" | alte Postgres-Installation vorhanden | erst deinstallieren oder anderen Dienstnamen wählen |

## Alternative: Zip-Archiv statt Installer

Wer den Installer nicht will (z. B. keine Admin-Rechte dauerhaft ändern dürfen):
die [Binär-Zip von EDB](https://www.enterprisedb.com/download-postgresql-binaries)
entpacken, einmalig als **Admin** registrieren:

```cmd
initdb -D "C:\pgsql\data" -U postgres -E UTF8
icacls "C:\pgsql\data" /grant "NetworkService:(OI)(CI)F"
pg_ctl register -N postgresql-18 -D "C:\pgsql\data" -U "NT AUTHORITY\NetworkService" -S auto
sc start postgresql-18
```

Ergebnis ist derselbe Dienst wie beim Installer — der Weg mit dem Installer ist
aber einfacher und im Unterricht der Standard.
