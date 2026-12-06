import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.reckip.spend',
  appName: 'RecKip Spend',
  webDir: 'dist',
  android: { backgroundColor: '#F4F5F9' },
  ios: {
    backgroundColor: '#F4F5F9',
    contentInset: 'never',
    // Google sign-in on iPhone uses the Firebase plugin with ios/App/App/GoogleService-Info.plist
    includePlugins: ['@capacitor-firebase/authentication', '@capacitor/filesystem', '@capacitor/local-notifications', '@capacitor/share', '@capgo/capacitor-native-biometric'],
  },
  plugins: {
    SystemBars: { insetsHandling: 'css', initialViewportFitValueHint: 'cover' },
    LocalNotifications: { smallIcon: 'ic_stat_reckip_spend', iconColor: '#3B5BDB' },
    // Native Google sign-in on Android; the Firebase JS SDK then signs in with the returned token.
    FirebaseAuthentication: { skipNativeAuth: true, providers: ['google.com'] },
  },
};

export default config;
