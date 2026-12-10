# Hands-on A: Den ersten Agenten in Markdown schreiben (40 min)

Arbeitet zu zweit. Ziel ist ein eigener Agent, der die fehlschlagenden Tests
in diesem Projekt analysiert und repariert.

## Ausgangslage

`npm test` zeigt 3 fehlschlagende von 8 Tests. Schaut euch die Fehler kurz an,
aber repariert nichts selbst. Das soll der Agent tun.

## Aufgabe 1: Den Agenten beschreiben (15 min)

Legt die Datei `.claude/agents/test-fixer.md` an. Sie besteht aus zwei Teilen:

```markdown
---
name: ...          # Pflicht: eindeutiger Name
description: ...   # Pflicht: wann soll Claude diesen Agenten einsetzen?
tools: ...         # optional: welche Werkzeuge darf er nutzen?
model: ...         # optional: sonnet, opus, haiku oder inherit
---

Hier steht der System-Prompt: Wer ist der Agent, wie soll er vorgehen,
was soll er am Ende berichten?
```

Überlegt dabei:
- Welche Werkzeuge braucht der Agent wirklich? Typische Kandidaten:
  `Read`, `Grep`, `Glob`, `Edit`, `Write`, `Bash`, `PowerShell`
- Wie genau soll er vorgehen? Was soll er tun, wenn mehrere Tests aus
  demselben Grund fehlschlagen?
- Was soll er am Ende zurückmelden?

Doku: https://code.claude.com/docs/en/sub-agents

## Aufgabe 2: Als Subagent ausprobieren (10 min)

Startet Claude Code im Projektordner (`claude`) und bittet um Hilfe, z. B.:

> Nutze den test-fixer, um die fehlschlagenden Tests zu beheben.

Alternativ per `@`-Erwähnung: `@` tippen und den Agenten auswählen.

Beobachtet:
- Erkennt ihr im Verlauf, wann an den Subagenten übergeben wird?
- Was kommt am Ende in der Hauptunterhaltung an?

Danach zurücksetzen: `git checkout -- src`

## Aufgabe 3: Als ganze Sitzung starten (10 min)

```
claude --agent test-fixer
```

Jetzt *ist* die ganze Sitzung euer Agent: Sein Prompt ersetzt den normalen
System-Prompt von Claude Code, und es gelten seine Werkzeug-Einschränkungen.
Gebt ihm die Aufgabe direkt: „Bringe alle Tests zum Laufen.“

Danach wieder zurücksetzen: `git checkout -- src`

## Experimente (wenn Zeit bleibt)

Ändert jeweils eine Sache und vergleicht das Verhalten:
- `Edit` aus `tools` entfernen: Was macht der Agent dann?
- Die `description` vage formulieren („Hilft bei Code“): Wird er in
  Aufgabe 2 noch automatisch gewählt?
- `model: haiku` statt `sonnet`: Ändern sich Qualität oder Vorgehen?

## Bonus: Ein zweiter Agent

Schreibt einen `code-reviewer`, der Änderungen nur liest und bewertet.
Lasst dann beide nacheinander arbeiten:

> Nutze den test-fixer, um die Tests zu reparieren, und lass danach den
> code-reviewer die Änderungen prüfen.

Frage zum Nachdenken: Wie stellt ihr sicher, dass der Reviewer wirklich
nichts ändert?
