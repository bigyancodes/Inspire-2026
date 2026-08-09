$ErrorActionPreference = 'Stop'

Write-Host "Building Production Ready Standalone Deploy Package for HostBuddy..."

# 1. Run the Next.js standalone build
npm run build

# 2. Clean up previous payload folders
if (Test-Path deploy-build) { Remove-Item -Recurse -Force deploy-build }
New-Item -ItemType Directory -Path deploy-build -Force | Out-Null

# 3. Copy the standalone core (this INCLUDES node_modules and server.js)
Copy-Item -Path .next\standalone\* -Destination deploy-build\ -Recurse -Force

# 4. Copy public assets (images, videos, etc.)
New-Item -ItemType Directory -Path deploy-build\public -Force | Out-Null
Copy-Item -Path public\* -Destination deploy-build\public\ -Recurse -Force

# 5. Create the required .next folder structural path
New-Item -ItemType Directory -Path deploy-build\.next -Force | Out-Null

# 6. Copy the static assets (CSS, JS chunks)
Copy-Item -Path .next\static -Destination deploy-build\.next\static -Recurse -Force

# 7. Copy the data folder (json databases for jobs, admins)
if (Test-Path data) {
    Copy-Item -Path data -Destination deploy-build\data -Recurse -Force
}

# 8. Patch server.js for cPanel/Passenger Unix Sockets
Write-Host "Patching server.js to support HostBuddy Unix Sockets..."
$serverJsPath = "deploy-build\server.js"
if (Test-Path $serverJsPath) {
    $serverJsContent = Get-Content $serverJsPath -Raw
    $serverJsContent = $serverJsContent -replace 'parseInt\(process\.env\.PORT,\s*10\)', 'process.env.PORT'
    Set-Content -Path $serverJsPath -Value $serverJsContent -Encoding utf8
}

# 9. Create the deployment guide for reference
@"
=========================================================
  INSPIRE INTERNATIONAL DEPLOYMENT GUIDE - HostBuddy/cPanel
=========================================================

IMPORTANT: DO NOT RUN "npm install" on the server!
This package is a standalone build that already contains
all required node_modules. Running npm install will
BREAK the application due to shared hosting memory limits.

---------------------------------------------------------
  HOW TO DEPLOY
---------------------------------------------------------

STEP 1: Delete all files in your cPanel App folder.
STEP 2: Upload "inspire-hostbuddy.zip"
STEP 3: Extract the ZIP.
STEP 4: DO NOT DELETE node_modules. DO NOT click Run NPM Install.
STEP 5: Click RESTART in the Node.js App page.
"@ | Out-File -FilePath deploy-build\DEPLOYMENT_GUIDE.txt -Encoding utf8

# 10. ZIP it all up using tar (More reliable than Compress-Archive for large node_modules folders)
Write-Host "Creating zip file using tar..."
if (Test-Path inspire-hostbuddy.zip) { Remove-Item -Force inspire-hostbuddy.zip }
Set-Location deploy-build
tar.exe -a -c -f ..\inspire-hostbuddy.zip *
Set-Location ..

# 11. Clean up payload folder
Remove-Item -Recurse -Force deploy-build

Write-Host ""
Write-Host "==========================================================="
Write-Host "✅ SUCCESS! Deploy Package Ready: inspire-hostbuddy.zip"
Write-Host "==========================================================="
