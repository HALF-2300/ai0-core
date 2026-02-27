$ErrorActionPreference = "Stop"

Write-Host "[smoke] Checking web index..."
Invoke-WebRequest -Uri "http://localhost:8080/" -UseBasicParsing | Out-Null

Write-Host "[smoke] Checking AI-technology page..."
Invoke-WebRequest -Uri "http://localhost:8080/ai-technology.html" -UseBasicParsing | Out-Null

Write-Host "[smoke] OK"

