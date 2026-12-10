# Ausblick: Derselbe Agent ohne Chat (Demo, 20 min)

Diese Demo zeigt die Moderation, das Team schaut zu. Vorher einmal
zurücksetzen: `git checkout -- src tests`

## Schritt 1: Der Markdown-Agent headless

Voraussetzung: Die Musterlösung `loesung/hands-on-b/stufe-3-test-fixer.md`
liegt als `.claude/agents/test-fixer.md` im Projekt, und dem Ordner wurde
vorher in einer normalen `claude`-Sitzung vertraut.

```powershell
claude -p --agent test-fixer "Bringe alle Tests zum Laufen."
```

Kein Chat, keine Rückfragen: Der Agent läuft durch und gibt am Ende seinen
Bericht aus. Genau so könnte er in einer CI-Pipeline laufen.

Gesprächsanlass: Was müsste man noch klären, bevor so etwas beim Kunden in
der Pipeline läuft? (Berechtigungen, Kosten, wer prüft die Änderungen,
was passiert bei Fehlschlag?)

## Schritt 2: Derselbe Agent als Code

```powershell
git checkout -- src tests
npm run demo
```

Das Skript `test-fixer-sdk.ts` nutzt das Claude Agent SDK, also den Harness
von Claude Code als Bibliothek. Zeigt die Tabelle oben im Skript: Jedes Feld
aus dem Frontmatter hat dort eine Entsprechung. Die Hooks sind jetzt
TypeScript-Funktionen statt PowerShell-Skripte.

Kernbotschaft: Markdown-Agent und Code-Agent sind derselbe Mechanismus.
Code braucht man erst, wenn der Agent in eine eigene Anwendung oder Pipeline
eingebaut werden soll oder die Logik zu komplex für ein Skript wird.
