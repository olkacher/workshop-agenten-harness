# Workshop: Eigene Agenten & Harness

Projekt für den Team-Nachmittag. Ihr beschreibt Agenten als Markdown-Dateien
und steuert ihr Verhalten über den Harness, also über Claude Code selbst.

| Block | Aufgabenblatt |
|---|---|
| Hands-on A: Den ersten Agenten in Markdown schreiben | [aufgaben/hands-on-a.md](aufgaben/hands-on-a.md) |
| Hands-on B: Prompt, Regel, Hook | [aufgaben/hands-on-b.md](aufgaben/hands-on-b.md) |

Das Testobjekt ist ein kleiner Shop in TypeScript (`src/shop/`) mit
Vitest-Tests (`tests/`). Drei der acht Tests schlagen absichtlich fehl.

## Setup (bitte vor dem Workshop erledigen)

Voraussetzungen: Windows, Node.js 20.11 oder neuer, Git und Claude Code mit
eurem Team-Account.

```powershell
npm install
git init
git add .
git commit -m "Ausgangszustand"
```

Prüft dann:

1. `npm test` zeigt **3 failed | 5 passed**.
2. `claude` startet im Projektordner, ihr seid angemeldet (sonst `/login`).
3. Beim ersten Start fragt Claude Code, ob ihr dem Ordner vertraut. Bestätigt
   das, sonst laufen die Hooks in Hands-on B nicht.

Ein API-Key ist nicht nötig. Setzt keine Umgebungsvariable `ANTHROPIC_API_KEY`,
sonst nutzt Claude Code die API statt eures Abos.

## Zurücksetzen

Die Agenten ändern Code. Den Ausgangszustand stellt ihr jederzeit wieder her mit:

```powershell
git checkout -- src tests
```

Eure eigenen Agenten unter `.claude/agents/` bleiben dabei erhalten.

## Projektstruktur

```
src/shop/            Produktivcode (mit zwei Bugs)
tests/               Vitest-Tests
CLAUDE.md            Projektkontext, den Claude Code automatisch lädt
.claude/agents/      Hier legt ihr eure Agenten an
.claude/hooks/       Fertige Hook-Skripte für Hands-on B
.claude/settings.json  Projekteinstellungen für Claude Code
aufgaben/            Aufgabenblätter
demo/                Ausblick: derselbe Agent im Code (Agent SDK)
loesung/             Musterlösungen – bitte erst am Ende ansehen
```
