# Building an APK for the Reminder App

## Prerequisites

1. **Java Development Kit (JDK)** - Version 11 or newer
2. **Android Studio** - Latest version
3. **Android SDK** - Installed via Android Studio

## Steps to Build APK

### 1. Install Required Tools

```bash
# These have already been installed in the project
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### 2. Build the React App

```bash
npm run build
```

### 3. Sync the Web Code with Android

```bash
npx cap sync android
```

### 4. Open in Android Studio

```bash
npx cap open android
```

Or manually open the `android` folder in Android Studio.

### 5. Build the APK in Android Studio

1. In Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**
2. Wait for the build to complete
3. Click on the notification that appears or navigate to the APK location

### 6. Alternative: Build from Command Line

If you have Gradle and Android SDK properly configured:

```bash
cd android
./gradlew assembleDebug
```

The APK will be located at: `android/app/build/outputs/apk/debug/app-debug.apk`

## Troubleshooting

- Ensure JAVA_HOME is set correctly to your JDK installation
- Make sure Android SDK is properly installed and configured
- If you encounter Gradle errors, try updating Gradle in Android Studio

## Testing the APK

1. Transfer the APK to your Android device
2. Install it by opening the file on your device
3. Allow installation from unknown sources if prompted

## Notes

- The current configuration builds a debug APK
- For production releases, you would need to sign the APK with a keystore
- The app has been configured for mobile compatibility with responsive design and touch-friendly UI elements