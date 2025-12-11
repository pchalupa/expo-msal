import { withIosConfiguration } from './with-ios-configuration.js';
import { withAndroidConfiguration } from './with-android-configuration.js';

/**
 * Expo config plugin to configure MSAL for iOS and Android.
 *
 * @param {import('@expo/config').ExpoConfig} config
 * @param {{authority: string, clientId: string}} props
 */
export default function withExpoMsal(config, props = {}) {
  config = withIosConfiguration(config, props);
  config = withAndroidConfiguration(config, props);

  return config;
}
