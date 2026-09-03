param(
    [ValidateSet("demo", "dev", "docker")]
    [string]$Mode = "demo"
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Python = "C:\Users\ADMIN\AppData\Local\Programs\Python\Python313\python.exe"

function Start-Backend {
    Write-Host "[BE] Starting backend on http://localhost:8000 ..." -ForegroundColor Cyan
    $script:be = Start-Process -NoNewWindow -PassThru -FilePath $Python -ArgumentList "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload" -WorkingDirectory "$Root\backend"
}

function Start-Frontend {
    Write-Host "[FE] Starting frontend on http://localhost:5173 ..." -ForegroundColor Magenta
    $script:fe = Start-Process -NoNewWindow -PassThru -FilePath "npm" -ArgumentList "run", "dev" -WorkingDirectory "$Root\frontend"
}

function Stop-All {
    Write-Host "`nShutting down..." -ForegroundColor Yellow
    if ($script:be -and !$script:be.HasExited) { Stop-Process -Id $script:be.Id -Force }
    if ($script:fe -and !$script:fe.HasExited) { Stop-Process -Id $script:fe.Id -Force }
}

switch ($Mode) {
    "demo" {
        Write-Host "=== MODE: DEMO (synthetic data) ===" -ForegroundColor Green
        # Ensure DB is seeded
        & $Python "$Root\backend\seed.py" 2>&1 | Out-Null
        Start-Backend
        Write-Host "API: http://localhost:8000/api/v1" -ForegroundColor Green
        Write-Host "Docs: http://localhost:8000/docs" -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Green
        while ($true) { Start-Sleep -Seconds 1 }
    }
    "dev" {
        Write-Host "=== MODE: DEV (FE + BE hot-reload) ===" -ForegroundColor Green
        & $Python "$Root\backend\seed.py" 2>&1 | Out-Null
        Start-Backend
        Start-Frontend
        Write-Host "API: http://localhost:8000/api/v1" -ForegroundColor Green
        Write-Host "FE: http://localhost:5173" -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Green
        while ($true) { Start-Sleep -Seconds 1 }
    }
    "docker" {
        Write-Host "=== MODE: DOCKER ===" -ForegroundColor Green
        docker compose up --build
    }
}

# Cleanup on exit
Register-EngineEvent -SourceIdentifier PowerShell.Exiting -Action { Stop-All } | Out-Null
