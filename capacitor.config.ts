import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.motivity.lughat',
  appName: 'LUGHAT GLOBAL',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#F3F6FB',
  android: { allowMixedContent: false },
  ios: { contentInset: 'automatic' }
};

export default config;
