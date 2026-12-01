# Age Calculator - Local Server Launcher (PowerShell)
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   Age Calculator - Local Server" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting server on http://localhost:8080" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Check if Python is available
if (Get-Command python -ErrorAction SilentlyContinue) {
    python -m http.server 8080
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    python3 -m http.server 8080
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    py -m http.server 8080
} else {
    Write-Host "Python not found. Trying Node.js..." -ForegroundColor Red
    if (Get-Command npx -ErrorAction SilentlyContinue) {
        npx serve -l 8080
    } else {
        Write-Host "No suitable server found. Please install Python or Node.js." -ForegroundColor Red
    }
}

Read-Host "Press Enter to exit"