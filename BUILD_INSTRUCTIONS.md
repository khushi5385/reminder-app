# Building the APK for Reminder App

Follow these steps to build a signed APK of the Reminder App:

## Prerequisites

1. Node.js (v14 or later)
2. Java JDK (version 11 or later)
3. Android Studio with Android SDK
4. Capacitor CLI (install with `npm install -g @capacitor/cli`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Generate a keystore:
   - Run the `generate-keystore.ps1` script in PowerShell (as Administrator)
   - Follow the prompts to set up your keystore
   - Note down the keystore password and alias password

3. Set up environment variables:
   ```bash
   $env:ANDROID_KEYSTORE_PASSWORD="your_keystore_password"
   $env:ANDROID_KEYSTORE_ALIAS_PASSWORD="your_alias_password"
   ```

## Building the APK

1. Build the React app:
   ```bash
   npm run build
   ```

2. Sync with Android:
   ```bash
   npx cap sync android
   ```

3. Open Android Studio:
   ```bash
   npx cap open android
   ```

4. In Android Studio:
   - Wait for the project to sync
   - Select "Build" > "Generate Signed Bundle / APK"
   - Choose "APK"
   - Select your keystore file (`keystore/reminder-app.keystore`)
   - Enter the keystore password and alias password
   - Select "release" build variant
   - Click "Finish" to build the APK

5. The signed APK will be available at:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```

## Alternative: Build from command line

You can also build the APK directly from the command line:

```bash
# Navigate to the Android directory
cd android

# Clean the project
./gradlew clean

# Build the release APK
./gradlew assembleRelease

# The APK will be available at:
# android/app/build/outputs/apk/release/app-release-unsigned.apk
```

## Troubleshooting

- If you get build errors, try:
  - Cleaning the project in Android Studio
  - Running `npx cap sync android` again
  - Making sure all environment variables are set correctly
  - Checking that the keystore file exists at the specified path
