param([int]$Port = 4178)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCommand) { throw '需要 Node.js 24+；安裝後重新開啟終端。' }
if (-not (Test-Path -LiteralPath 'node_modules/vite/bin/vite.js')) {
  throw '請先在本目錄執行 npm ci 安裝依賴。'
}
& $nodeCommand.Source 'node_modules/vite/bin/vite.js' '--host' '127.0.0.1' '--port' "$Port" '--strictPort'
