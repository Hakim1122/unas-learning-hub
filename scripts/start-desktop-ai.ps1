param(
  [string]$ModelPath = "models/Qwen3.5-2B-Q4_K_M.gguf",
  [string]$ServerPath = "tools/llama.cpp/llama-server.exe",
  [int]$Port = 8080,
  [int]$ContextSize = 4096
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Model = Join-Path $Root $ModelPath
$Server = Join-Path $Root $ServerPath

if (-not (Test-Path -LiteralPath $Server -PathType Leaf)) {
  throw "llama-server.exe tidak ditemukan: $Server. Unduh build Windows llama.cpp dari https://github.com/ggml-org/llama.cpp/releases lalu letakkan di tools/llama.cpp/llama-server.exe."
}
if (-not (Test-Path -LiteralPath $Model -PathType Leaf)) {
  throw "Model Qwen tidak ditemukan: $Model. Unduh Qwen3.5-2B-Q4_K_M.gguf dan letakkan di folder models."
}

Write-Host "Menjalankan AI BELAJAR desktop dengan model lokal..." -ForegroundColor Cyan
Write-Host "Alamat hanya localhost: http://127.0.0.1:$Port"
Write-Host "Jangan tutup jendela ini selama AI Tutor digunakan."

& $Server --model $Model --host 127.0.0.1 --port $Port --ctx-size $ContextSize --n-predict 900 --n-gpu-layers 0 --parallel 1 --cors-allow-origin "*"
if ($LASTEXITCODE -ne 0) { throw "llama-server berhenti dengan kode $LASTEXITCODE." }
