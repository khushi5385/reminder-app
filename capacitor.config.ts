/// <reference types="@capacitor/cli" />

declare const process: {
  env: {
    ANDROID_KEYSTORE_PASSWORD?: string;
    ANDROID_KEYSTORE_ALIAS_PASSWORD?: string;
  };
};

const config: import('@capacitor/cli').CapacitorConfig = {
  appId: 'com.reminderapp.app',
  appName: 'Reminder App',
  webDir: 'build',
  server: {
    androidScheme: 'https',
    cleartext: true
  },
  android: {
    allowMixedContent: true,
    buildOptions: {
      keystorePath: 'keystore/reminder-app.keystore',
      keystorePassword: process.env.ANDROID_KEYSTORE_PASSWORD || '',
      keystoreAlias: 'reminder-app',
      keystoreAliasPassword: process.env.ANDROID_KEYSTORE_ALIAS_PASSWORD || '',
      releaseType: 'AAB'
    }
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true
    }
  }
};

export default config;
