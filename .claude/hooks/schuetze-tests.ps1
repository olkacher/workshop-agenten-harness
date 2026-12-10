# PreToolUse-Hook: blockiert Aenderungen an Dateien unter tests/
#
# Claude Code uebergibt den geplanten Tool-Aufruf als JSON ueber stdin.
# Exit-Code 2 blockiert den Aufruf; der Text auf stderr geht als Begruendung
# an den Agenten zurueck. Exit-Code 0 bedeutet: keine Einwaende.
#
# Hinweis: Datei bewusst ohne Umlaute, damit Windows PowerShell 5.1 sie
# unabhaengig von der Kodierung korrekt liest.

# Bei unerwarteten Fehlern (z. B. kaputtem JSON) soll das Skript abbrechen
# statt still durchzulassen. Im Frontmatter sorgt onFailure: block dafuer,
# dass ein abgebrochener Hook den Tool-Aufruf blockiert.
$ErrorActionPreference = 'Stop'

$hookInput = [Console]::In.ReadToEnd() | ConvertFrom-Json
$filePath = [string]$hookInput.tool_input.file_path
if (-not $filePath) { exit 0 }

$projectDir = [string]$env:CLAUDE_PROJECT_DIR
if (-not $projectDir) { $projectDir = [string]$hookInput.cwd }

# Windows liefert Pfade mit Backslashes, deshalb vereinheitlichen
$path = $filePath.Replace('\', '/')
$root = $projectDir.Replace('\', '/').TrimEnd('/')
if ($path.StartsWith($root + '/', [System.StringComparison]::OrdinalIgnoreCase)) {
    $path = $path.Substring($root.Length + 1)
}

if ($path -match '^(\./)?tests/') {
    [Console]::Error.WriteLine(
        "Blockiert: '$path' liegt unter tests/. Die Tests sind die Spezifikation " +
        "und duerfen nicht geaendert werden. Behebe die Ursache im Produktivcode unter src/."
    )
    exit 2
}

exit 0
