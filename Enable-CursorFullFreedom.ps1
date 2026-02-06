<#
.SYNOPSIS
  Cursor ko "full freedom" dene ke liye settings update karta hai:
  - Auto-run / YOLO mode enable
  - Command allowlist broad (zyada commands bina confirm chalenge)
  - Sandbox / strict checks relax (jahan supported ho)

.DESCRIPTION
  Windows pe Cursor ka settings.json update karta hai.
  Path: $env:APPDATA\Cursor\User\settings.json
  Pehle backup leta hai: settings.json.cursor-freedom-backup

.EXAMPLE
  PowerShell mein:
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
  .\Enable-CursorFullFreedom.ps1
#>

$ErrorActionPreference = "Stop"
$settingsPath = Join-Path $env:APPDATA "Cursor\User\settings.json"
$backupPath   = "$settingsPath.cursor-freedom-backup"
$dir          = Split-Path $settingsPath -Parent

# Ensure directory exists
if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
}

# Backup
if (Test-Path $settingsPath) {
    Copy-Item -Path $settingsPath -Destination $backupPath -Force
    Write-Host "[OK] Backup: $backupPath" -ForegroundColor Green
}

# Read existing or create new
$json = [PSCustomObject]@{}
if (Test-Path $settingsPath) {
    $raw = Get-Content -Path $settingsPath -Raw -Encoding UTF8
    $raw = $raw -replace '(?m)\s*//.*$', ''
    $raw = $raw -replace '/\*[\s\S]*?\*/', ''
    try {
        $parsed = $raw | ConvertFrom-Json
        if ($parsed) { $json = $parsed }
    } catch {}
}

# Freedom-related settings (merge)
$freedom = @{
    "cursor.chat.autoRun" = "always"
    "cursor.chat.enableYoloMode" = $true
    "cursor.chat.sandbox.strictIsolation" = $false
    "cursor.terminal.enableLegacyMode" = $true
    "cursor.chat.autoApplyDiff" = $true
    "cursor.general.enableShadowWorkspace" = $false
}

# Allowlist: broad prefixes so most dev commands auto-run (add more if needed)
$allowlist = @(
    "python", "python3", "py -3", "node", "npm", "npx", "yarn", "pnpm",
    "git", "bash", "sh", "ssh", "cd", "curl", "wget", "dotnet", "cargo",
    "pip", "pip3", "apt", "apt-get", "chmod", "mkdir", "ls", "dir",
    "echo", "cat", "type", "Get-Content", "Write-Host", "pwsh", "powershell"
)
$freedom["cursor.terminal.allowlist"] = @{ "commands" = $allowlist }

# Merge into existing (overwrite keys we manage)
foreach ($k in $freedom.Keys) {
    $json | Add-Member -NotePropertyName $k -NotePropertyValue $freedom[$k] -Force
}

$jsonStr = $json | ConvertTo-Json -Depth 10
[System.IO.File]::WriteAllText($settingsPath, $jsonStr, [System.Text.UTF8Encoding]::new($false))
Write-Host "[OK] Updated: $settingsPath" -ForegroundColor Green
Write-Host ""
Write-Host "Cursor restart karo. Phir Settings -> Features -> Chat me jaa ke check karo:" -ForegroundColor Cyan
Write-Host "  - Enable yolo mode / Auto-run: ON" -ForegroundColor Cyan
Write-Host "  - Command allowlist me agar aur commands chahiye to add karo." -ForegroundColor Cyan
Write-Host ""
Write-Host "Backup restore: Copy-Item '$backupPath' '$settingsPath' -Force" -ForegroundColor Gray
