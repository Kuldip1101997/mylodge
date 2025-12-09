import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mylodgerental.app',
  appName: 'MyLodge',
  webDir: 'www',
  ios: {
    // ... additional configuration
    handleApplicationNotifications: false
  }

};

export default config;
