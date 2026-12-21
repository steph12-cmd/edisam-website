$ErrorActionPreference = "Stop"

npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed"; exit 1 }

xcopy /E /I /Y public .next\standalone\public | Out-Null
xcopy /E /I /Y .next\static .next\standalone\.next\static | Out-Null

if (Test-Path edisam.zip) { Remove-Item edisam.zip }
tar -a -c -f edisam.zip -C .next\standalone .

Write-Host "Done: edisam.zip is ready to upload"