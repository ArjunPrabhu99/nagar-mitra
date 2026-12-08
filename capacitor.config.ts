/**
 * Capacitor configuration for building the Android .apk package.
 * Install Capacitor locally before running:
 *   npm i -D @capacitor/cli && npm i @capacitor/core @capacitor/android
 * See BUILD_DESKTOP_AND_MOBILE.md for full instructions.
 */
const serverUrl = process.env.CAPACITOR_SERVER_URL;

const config = {
  appId: 'in.belagavi.nagarmitra',
  appName: 'Nagar Mitra',
  webDir: 'dist',
  backgroundColor: '#F4F7F5',
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: serverUrl.startsWith('http://'),
        },
      }
    : {}),
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#146B45',
      showSpinner: false,
    },
    StatusBar: {
      backgroundColor: '#146B45',
      style: 'LIGHT',
    },
  },
};

export default config;
