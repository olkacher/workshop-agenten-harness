/**
 * Ausblick: Derselbe test-fixer – diesmal als Code mit dem Claude Agent SDK.
 *
 * Das Agent SDK ist der Harness von Claude Code als Bibliothek. Die Felder aus
 * dem Frontmatter tauchen hier 1:1 als Optionen auf:
 *
 *   Frontmatter               Agent SDK
 *   -----------------------   ----------------------------------
 *   Text unter dem ---        systemPrompt
 *   tools:                    allowedTools
 *   model:                    model
 *   hooks: PreToolUse         hooks.PreToolUse  (hier als TypeScript-Funktion)
 *   hooks: PostToolUse        hooks.PostToolUse (hier als TypeScript-Funktion)
 *
 * Läuft mit dem Claude-Code-Login, ein API-Key ist nicht nötig.
 * Start:  npm run demo
 */
import { spawnSync } from "node:child_process";
import { resolve, sep } from "node:path";
import { type HookCallback, query } from "@anthropic-ai/claude-agent-sdk";

const PROJECT_ROOT = process.cwd();
const TESTS_DIR = resolve(PROJECT_ROOT, "tests") + sep;
const SRC_DIR = resolve(PROJECT_ROOT, "src") + sep;

const SYSTEM_PROMPT = `Du bist ein Agent für Testautomatisierung in einem TypeScript-Projekt.
Ändere niemals Dateien unter tests/. Die Tests sind die Spezifikation.
Führe die Tests mit "npx vitest run" aus, finde die Ursache der Fehlschläge
und behebe sie mit einer möglichst kleinen Änderung unter src/.
Berichte am Ende kurz, was du gefunden und geändert hast.`;

const targetOf = (input: unknown) =>
  resolve(PROJECT_ROOT, String((input as { file_path?: string }).file_path ?? ""));

// Entspricht schuetze-tests.ps1
const schuetzeTests: HookCallback = async (input) => {
  if (input.hook_event_name !== "PreToolUse") return {};
  if (!targetOf(input.tool_input).startsWith(TESTS_DIR)) return {};
  console.log("   🚫 Hook blockiert eine Änderung unter tests/");
  return {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: "Die Tests sind die Spezifikation und dürfen nicht geändert werden.",
    },
  };
};

// Entspricht teste-nach-aenderung.ps1
const testeNachAenderung: HookCallback = async (input) => {
  if (input.hook_event_name !== "PostToolUse") return {};
  if (!targetOf(input.tool_input).startsWith(SRC_DIR)) return {};
  const run = spawnSync("npx", ["vitest", "run"], {
    cwd: PROJECT_ROOT,
    encoding: "utf-8",
    env: { ...process.env, NO_COLOR: "1" },
    shell: process.platform === "win32",
  });
  const green = run.status === 0;
  console.log(`   🧪 Automatischer Testlauf: ${green ? "grün" : "rot"}`);
  return green
    ? { hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: "Alle Tests sind grün." } }
    : { decision: "block", reason: `Es schlagen noch Tests fehl:\n${(run.stdout ?? "").slice(-3000)}` };
};

try {
  for await (const message of query({
    prompt: "Bringe alle Tests zum Laufen.",
    options: {
      systemPrompt: SYSTEM_PROMPT,
      allowedTools: ["Read", "Grep", "Glob", "Edit", "Bash", "PowerShell"],
      model: "sonnet",
      cwd: PROJECT_ROOT,
      permissionMode: "acceptEdits",
      maxTurns: 25,
      hooks: {
        PreToolUse: [{ matcher: "Edit|Write", hooks: [schuetzeTests] }],
        PostToolUse: [{ matcher: "Edit|Write", hooks: [testeNachAenderung] }],
      },
    },
  })) {
    if (message.type === "assistant") {
      for (const block of message.message.content) {
        if (block.type === "text") console.log(`🤖 ${block.text}`);
        if (block.type === "tool_use") console.log(`🔧 ${block.name}`);
      }
    } else if (message.type === "result" && !message.is_error) {
      console.log(`\n✅ Fertig nach ${message.num_turns} Turns`);
    }
  }
} catch (err) {
  console.error(`\n❌ ${(err as Error).message.split("\n")[0]}`);
  console.error("Tipp: Einmal `claude` starten und mit /login anmelden. ANTHROPIC_API_KEY nicht setzen.");
  process.exitCode = 1;
}
