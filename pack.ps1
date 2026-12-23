$ErrorActionPreference = "Stop"

npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed"; exit 1 }

xcopy /E /I /Y public .next\standalone\public | Out-Null
xcopy /E /I /Y .next\static .next\standalone\.next\static | Out-Null

# Never upload secrets. The live settings live in cPanel.
Remove-Item .next\standalone\.env*, .next\standalone\*firebase*.json -Force -ErrorAction SilentlyContinue

tar -c -z -f edisam.tar.gz -C .next\standalone .

Write-Host "Done: edisam.tar.gz is ready to upload"