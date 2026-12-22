# AGENTS.md

This document contains operational guidelines for AI agents working in the `GRG-INFI` repository.
It defines build commands, code style, and project structure conventions.

---

## 1. Project Overview & Environment

This repository contains coursework and exercises for "GRG-INFI", a Computer Science class.
Key technologies:

- **Runtime:** Deno (TypeScript).
- **Database:** SQLite.
- **Languages:** TypeScript, SQL.

### Directory Structure

- `ARCHIV/`: Abgeschlossene Schuljahre, z. B. `2025-26-2ahwii/` (Deno + SQLite). Jährlich wird ein neuer Ordner angelegt.
- `lehrplan/`: Standard-Lehrplan-Layout mit Zweig-Ebene (Skill `lehrplan`): Zweig-Ordner `hwii/` (HWII, Anlage 1.24) mit `LEHRPLAN.md` (offizieller ①-Extrakt), `RIS.md` (Rechtsstand/Schichten-Vergleich), `HWII_INFI.pdf` (② Schuladaption), Klassen-Extrakten `2HWII/`–`5HWII/` je mit `<KLASSE>.lehrplan.md` und — im aktuellen Ordner `3HWII/` — Klassen-Drehscheibe (`README.md`), plus den Planungsdateien `jgN-einheiten.md` und `jg3-semesterplan-{ws,ss}.md` (PMM-Stil, 13 UE + 2 PLF, SJ 2026/27, KM5/KM6, SWP-Verbund-Doku). `kompetenzmodule/` (Didaktische Steckbriefe, `README.md` = Matrix, `kmN.md` pro KM) und `METADATA.md` liegen auf `lehrplan/`-Ebene; Skelett `hwit/` (Anlage 1.28, HWIT; Extraktion ausstehend, primäre Verwaltung im Fachgruppen-Repo). `unterricht/` enthält **ausschließlich** Prepared Lessons (`<PREFIX>-<NN>-<slug>/`); Referenzen (z. B. `GLOSSAR.md`) liegen im Repo-Root. Klassenordner groß geschrieben (mögliche Parallelklassen).
- `docs/`: Session-Doku (`docs/ai/`).
- `Leetcodes/`: Algorithmic and SQL problems. Each problem has its own folder.
- `sqlite-datenbanken/`: Common database files (`.db`, `.sqlite`) and seed scripts (`.sql`).
- `_Experimente/`: Experimental projects and prototyping.
- `Beispielprojekte/`: Lauffähige Referenzprojekte zu den Prepared Lessons (KM5-01, KM5-02, KM5-03, KM6-01, KM6-02), außerhalb des `unterricht/`-Ordners. `unterricht/` enthält ausschließlich Unterrichtsmaterial (HTML/Markdown + `assets/`), keinen lauffähigen Code (Skill `create-lesson`, Issue #8).

### Lernplattform (Lesson-Manifest)

- `assets/lessons.js` ist die **einzige Quelle** der Lesson-Liste (Pfad, Titel, Ein-Zeiler, Gruppe). Neue Lessons werden dort eingetragen — nicht mehr in `index.html`.
- Die Root-`index.html` ist die Landing Page; die Lesson-Liste (`#lesson-index`) und die linke Navigations-Leiste rendert `assets/nav.js` aus dem Manifest (rechtes TOC auf Lesson-Seiten).
- Zentrale Assets: `lesson.css`, `theme.js`, `quiz.js`, `loader.js`, `site.js`, `tables.js`, `github-pages-link.js`, `lessons.js`, `nav.js`. `assets/loader.js` lädt `site.js`, `tables.js`, `github-pages-link.js`, `lessons.js`, `nav.js` (Manifest vor Logik).
- Jede `lesson.html` braucht den Inline-Bootstrap auf `assets/loader.js`; Details und Konventionen in `docs/ai/CONVENTIONS.md`.

---

## Knowledge Bootstrap

Before starting any task, read the following files in order:

1. `docs/ai/HANDOFF.md` ← **read first, act on it**
2. `docs/ai/CONVENTIONS.md`
3. `docs/ai/DECISIONS.md`
4. `docs/ai/ARCHITECTURE.md`
5. `docs/ai/PITFALLS.md`
6. `docs/ai/STATE.md`
7. `docs/ai/DOMAIN.md` (if task involves business logic)
8. `docs/ai/HISTORY.md` (reference only — read last, as needed)

If `HANDOFF.md` contains open tasks, complete them before starting any new work unless the user explicitly says otherwise.

---

## 2. Build, Test, and Lint Commands

### Deno Projects (e.g., in `ARCHIV/2025-26-2ahwii/`)

Always check for a `deno.json` configuration file first.

**Running Code:**

- **Standard Task:** `deno task run` (Preferred if defined).
- **Manual Run:** `deno run --allow-read --allow-write main.ts`
  - Note: Many scripts require file system permissions (`--allow-read`, `--allow-write`).
  - Use `-A` (allow all) only during prototyping or if permissions are complex.

**Testing:**

- **Run All Tests:** `deno test`
- **Run Single Test File:**

  ```bash
  deno test tests/my_test.ts
  ```

- **Run Specific Test Case:**

  ```bash
  deno test --filter "name of test"
  ```

- **Watch Mode:** `deno test --watch`

**Linting & Formatting:**

- **Lint:** `deno lint` (Follows standard Deno rules).
- **Format:** `deno fmt` (Standard Deno formatting: 2 spaces, double quotes, semicolons).

### SQL / Database Tasks

- **Execution:** Use `sqlite3` CLI.

  ```bash
  sqlite3 database.db < script.sql
  ```

- **Makefile:** Some directories (e.g., `sqlite-datenbanken/`) use `make`.
  - `make`: Builds/resets the default database.
  - `make dump`: Dumps the database schema/data.

---

## 3. Code Style & Conventions

### TypeScript (Deno)

- **Imports:**
  - Use **Deno-native imports** (URL-based or JSR).
  - Use `node:` prefix for Node.js compatibility (e.g., `import { DatabaseSync } from "node:sqlite";`).
  - **Do not** use NPM requires or `package.json` unless explicitly present.
- **Formatting:**
  - Strictly adhere to `deno fmt`.
  - Use double quotes `"` for strings.
  - Use semicolons `;`.
- **Language & Comments:**
  - **German Comments:** Existing code uses German for comments (e.g., `// Sync Adapter für SQLite`).
  - **Action:** Continue using German for comments if the file already uses it. Use English for completely new modules unless context dictates otherwise.
  - **Docs:** Minimal JSDoc is acceptable, but code should be self-documenting.
- **Naming:**
  - Variables/Functions: `camelCase` (e.g., `rows`, `stmt`, `executeSql`).
  - Classes: `PascalCase`.
  - Files: `snake_case` or `camelCase` (consistency within directory wins).

### SQL

- **Keywords:** UPPERCASE (e.g., `SELECT`, `FROM`, `WHERE`, `INSERT`).
- **Indentation:** 2 or 4 spaces.
- **Filenames:**
  - `.sql`: Script files.
  - `.db` / `.sqlite`: Binary database files.

### Error Handling

- **TypeScript:** Use `try/catch` blocks for database operations or I/O.
- **SQL:** Ensure scripts are idempotent where possible (use `DROP TABLE IF EXISTS`).

---

## 4. Specific Rules for Agents

### 1. File Manipulation

- **Paths:** Always use absolute paths when reading/writing files.
- **Verification:** Read `deno.json` or `Makefile` before executing commands to confirm task names.

### 2. Dependency Management

- **Deno:** Add dependencies to `deno.json` imports map if valid, or use direct URL imports.
- **Std Lib:** Use JSR for standard library (e.g., `jsr:@std/assert`).

### 3. Testing New Code

- When writing new logic, create a companion test file (e.g., `main_test.ts`) if one doesn't exist.
- Use `@std/assert` for assertions:

  ```typescript
  import { assertEquals } from "jsr:@std/assert";

  Deno.test("example test", () => {
    assertEquals(1 + 2, 3);
  });
  ```

### 4. Existing Rule Files

- **Cursor/Copilot:** No specific `.cursorrules` or `.github/copilot-instructions.md` were found at the root. Follow the guidelines in this file.
- **General Rules:** See `RULES.md` for course grading information (context only).

---

## 5. Example Workflows

**Scenario: Adding a new Deno SQL script**

1. Create `script.ts`.
2. Import SQLite: `import { DatabaseSync } from "node:sqlite";`.
3. Add comments in German describing the query.
4. Run `deno fmt script.ts`.
5. Execute with `deno run -A script.ts`.

**Scenario: Solving a Leetcode SQL problem**

1. Navigate to `Leetcodes/<problem_folder>/`.
2. Create `sol.sql`.
3. Write the SQL query (UPPERCASE keywords).
4. Verify by running against a test DB if available: `sqlite3 test.db < sol.sql`.
