# Build APK Script for Reminder App
# Make sure to run this script from the project root directory

# Check if environment variables are set
if (-not $env:ANDROID_KEYSTORE_PASSWORD -or -not $env:ANDROID_KEYSTORE_ALIAS_PASSWORD) {
    Write-Host "Error: Please set the following environment variables:" -ForegroundColor Red
    Write-Host "- ANDROID_KEYSTORE_PASSWORD" -ForegroundColor Yellow
    Write-Host "- ANDROID_KEYSTORE_ALIAS_PASSWORD" -ForegroundColor Yellow
    Write-Host "Example: `$env:ANDROID_KEYSTORE_PASSWORD='yourpassword'" -ForegroundColor Gray
    exit 1
}

# Build the React app
Write-Host "Building React app..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to build React app" -ForegroundColor Red
    exit 1
}

# Sync with Android
Write-Host "Syncing with Android..." -ForegroundColor Cyan
npx cap sync android

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to sync with Android" -ForegroundColor Red
    exit 1
}

# Navigate to Android directory
Push-Location android

# Clean the project
Write-Host "Cleaning project..." -ForegroundColor Cyan
./gradlew clean

# Build the release APK
Write-Host "Building release APK..." -ForegroundColor Cyan
./gradlew assembleRelease

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to build APK" -ForegroundColor Red
    Pop-Location
    exit 1
}

# Return to the original directory
Pop-Location

# Show where the APK was generated
$apkPath = "$PSScriptRoot\android\app\build\outputs\apk\release\app-release.apk"

if (Test-Path $apkPath) {
    Write-Host "`n✅ APK successfully built!" -ForegroundColor Green
    Write-Host "APK location: $apkPath" -ForegroundColor Cyan
    Write-Host "`nTo install on a connected device:"
    Write-Host "adb install -r $apkPath" -ForegroundColor Yellow
} else {
    Write-Host "Error: APK not found at expected location" -ForegroundColor Red
    exit 1
}
