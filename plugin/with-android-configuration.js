import ConfigPlugins from 'expo/config-plugins.js';

/**
 * Expo config plugin to configure MSAL for Android.
 *
 * @param {import('@expo/config').ExpoConfig} config
 * @param {{authority: string, clientId: string}} props
 */
export function withAndroidConfiguration(config, props) {
  config = ConfigPlugins.withAndroidManifest(config, (androidConfig) => {
    const mainApplication = ConfigPlugins.AndroidConfig.Manifest.getMainApplicationOrThrow(
      androidConfig.modResults
    );

    ConfigPlugins.AndroidConfig.Manifest.addMetaDataItemToMainApplication(
      mainApplication,
      'MSALAuthority',
      props.authority
    );

    ConfigPlugins.AndroidConfig.Manifest.addMetaDataItemToMainApplication(
      mainApplication,
      'MSALClientId',
      props.clientId
    );

    return androidConfig;
  });

  config = ConfigPlugins.withProjectBuildGradle(config, (projectGradleConfig) => {
    projectGradleConfig.modResults.contents = projectGradleConfig.modResults.contents.replace(
      /allprojects\s*\{\s*repositories\s*\{/,
      `allprojects {
  repositories {
    maven {
      url 'https://pkgs.dev.azure.com/MicrosoftDeviceSDK/DuoSDK-Public/_packaging/Duo-SDK-Feed/maven/v1'
      name 'Duo-SDK-Feed'
    }`
    );

    return projectGradleConfig;
  });

  return config;
}
