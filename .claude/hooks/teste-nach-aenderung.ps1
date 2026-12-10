# PostToolUse-Hook: startet nach jeder Aenderung unter src/ automatisch die Tests
#
# Sind alle Tests gruen, bekommt der Agent eine kurze Bestaetigung als Kontext.
# Schlagen Tests fehl, geht die Vitest-Ausgabe per Exit-Code 2 an den Agenten
# zurueck. Die Aenderung selbst ist dann schon passiert; der Agent soll aber
# sofort sehen, was sie bewirkt hat.

$hookInput = [Console]::In.ReadToEnd() | ConvertFrom-Json
$filePath = [string]$hookInput.tool_input.file_path
if (-not $filePath) { exit 0 }

$projectDir = [string]$env:CLAUDE_PROJECT_DIR
if (-not $projectDir) { $projectDir = [string]$hookInput.cwd }

$path = $filePath.Replace('\', '/')
$root = $projectDir.Replace('\', '/').TrimEnd('/')
if ($path.StartsWith($root + '/', [System.StringComparison]::OrdinalIgnoreCase)) {
    $path = $path.Substring($root.Length + 1)
}

# Nur Aenderungen am Produktivcode loesen einen Testlauf aus
if ($path -notmatch '^(\./)?src/') { exit 0 }

$env:NO_COLOR = '1'
$env:FORCE_COLOR = '0'
Push-Location $projectDir
$lines = & npx vitest run 2>&1 | ForEach-Object { "$_" }
$exitCode = $LASTEXITCODE
Pop-Location

if ($exitCode -eq 0) {
    @{
        hookSpecificOutput = @{
            hookEventName     = 'PostToolUse'
            additionalContext = "Automatischer Testlauf nach der Aenderung an ${path}: alle Tests sind gruen."
        }
    } | ConvertTo-Json -Compress
    exit 0
}

$failed = ($lines | Where-Object { $_ -match '^\s*FAIL\s' }) -join "`n"
$tail = ($lines | Select-Object -Last 30) -join "`n"
[Console]::Error.WriteLine(
    "Automatischer Testlauf nach der Aenderung an ${path}: Es schlagen noch Tests fehl.`n" +
    "$failed`n...`n$tail"
)
exit 2
