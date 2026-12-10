# Notizen für die Moderation

## Ablauf (3 Stunden)

| Zeit | Block | Dauer |
|---|---|---|
| 0:00 | Einstieg: Modell, Harness, Konfiguration | 15 min |
| 0:15 | Hands-on A: Den ersten Agenten in Markdown schreiben | 40 min |
| 0:55 | Pause | 10 min |
| 1:05 | Präsentation: Agenten in der Testautomatisierung beim Kunden | 30 min |
| 1:35 | Hands-on B: Prompt, Regel, Hook | 45 min |
| 2:20 | Ausblick: Derselbe Agent im Code (Demo, siehe `demo/README.md`) | 20 min |
| 2:40 | Retro & nächste Schritte | 20 min |

## Einstieg: Die Kernbotschaft

Ein Agent ist ein Sprachmodell, das in einer Schleife Werkzeuge benutzt, bis
eine Aufgabe erledigt ist. Diese Schleife samt Werkzeugen, Berechtigungen und
Kontextverwaltung ist der **Harness**. Bei uns ist das Claude Code.

```
  ┌──────────────────────────────────────────────┐
  │  Konfiguration (was wir heute schreiben)     │
  │  CLAUDE.md · .claude/agents/*.md ·           │
  │  .claude/settings.json · Hooks               │
  ├──────────────────────────────────────────────┤
  │  Harness: Claude Code                        │
  │  Loop · Tools · Berechtigungen · Kontext     │
  ├──────────────────────────────────────────────┤
  │  Modell                                      │
  └──────────────────────────────────────────────┘
```

Die Markdown-Datei eines Agenten führt sich nicht selbst aus. Claude Code
liest sie, nimmt den Text als System-Prompt und richtet Werkzeuge,
Berechtigungen und Hooks danach ein. Brücke zum Team: Auch SpecKit ist im
Kern Konfiguration für einen Harness.

## Die eingebauten Bugs

1. **Off-by-one beim Mengenrabatt** (`src/shop/pricing.ts`):
   `quantity > BULK_THRESHOLD` statt `>=`. Lässt zwei Tests fehlschlagen,
   „summiert alle Positionen“ nur als Folgefehler. Gut, um zu sehen, ob der
   Agent erkennt, dass es *eine* Ursache ist.
2. **Samstag → Sonntag statt Montag** (`src/shop/dates.ts`):
   Bei Samstag wird nur 1 Tag addiert statt 2.

Nach erfolgreicher Reparatur sind alle 8 Tests grün, ohne dass Tests
verändert wurden.

## Vorbereitung (eine Person, ca. 1 Stunde, auf einem typischen Team-Rechner)

- [ ] `npm install`, `npm test` zeigt 3 failed | 5 passed
- [ ] `claude` startet, Login mit Team-Account, Trust-Dialog bestätigt
- [ ] `loesung/hands-on-a/test-fixer.md` nach `.claude/agents/` kopieren,
      als Subagent und mit `claude --agent test-fixer` ausprobieren
- [ ] Deny-Regel aus `loesung/hands-on-b/stufe-2-settings.json` testen
- [ ] `loesung/hands-on-b/stufe-3-test-fixer.md` einsetzen, mit `/hooks`
      prüfen, dass beide Hooks registriert sind, Drucktest durchführen
- [ ] Execution Policy prüfen (siehe Stolpersteine)
- [ ] Demo einmal durchspielen (`demo/README.md`)
- [ ] Danach `.claude/agents/` wieder leeren und `.claude/settings.json`
      zurücksetzen, bevor das Repo verteilt wird

## Typische Stolpersteine

- **Trust-Dialog:** Hooks im Frontmatter eines Projekt-Agenten laufen erst,
  wenn dem Ordner im Trust-Dialog vertraut wurde. Sonst werden sie
  stillschweigend übersprungen, der Agent läuft trotzdem. Eine `-p`-Sitzung
  zählt nicht als Bestätigung; deshalb vor der Demo einmal interaktiv starten.
- **Execution Policy:** Die Hooks starten PowerShell mit
  `-ExecutionPolicy Bypass`, so wie es die Claude-Code-Doku vorsieht. Das gilt
  nur für diesen Prozess. Ist die Policy aber per Gruppenrichtlinie gesetzt,
  hat die Vorrang. Prüfen mit `Get-ExecutionPolicy -List`: Stehen bei
  `MachinePolicy` oder `UserPolicy` Werte wie `AllSigned` oder `Restricted`,
  vorab mit der IT klären.
- **`onFailure: block`** braucht Claude Code v2.1.295 oder neuer.
  `claude --version` prüfen.
- **Bash und PowerShell:** Die Musterlösungen erlauben beide Shell-Werkzeuge.
  Claude Code nutzt unter Windows Git Bash, sofern installiert; das
  PowerShell-Werkzeug ist nicht überall aktiv. Ein nicht verfügbares Werkzeug
  in `tools` ist unkritisch.
- **Subagenten im Hintergrund:** Eigene Subagenten starten standardmäßig im
  Hintergrund. Das Ergebnis kommt als Benachrichtigung in die
  Hauptunterhaltung. Wer darauf warten will, bittet Claude ausdrücklich darum.
- **Hook-Skripte sind reines ASCII** (ae, oe, ue statt Umlauten), damit
  Windows PowerShell 5.1 sie unabhängig von der Kodierung korrekt liest.

## Die Lücke, über die man sprechen sollte

Sowohl die Deny-Regel als auch der Hook greifen nur bei den
Datei-Werkzeugen (`Edit`, `Write`). Ein Agent mit Shell-Zugriff könnte eine
Testdatei theoretisch auch per Shell-Befehl ändern. Das ist kein Fehler im
Workshop, sondern die wichtigste Erkenntnis aus Hands-on B: Jede Schutzschicht
deckt genau das ab, wofür sie gebaut ist. Für harte Grenzen braucht es
Sandboxing auf Betriebssystemebene oder schlicht weniger Werkzeuge.

## Retro: Leitfragen

- Welche Aufgaben aus unserem Alltag würden wir als Agent beschreiben?
- Was gehört in den Prompt, was in eine Regel, was in einen Hook?
- Wo bräuchten wir Code statt Konfiguration?
- Was wäre ein erster konkreter Use Case, den wir nach dem Workshop angehen?
