import ConfigPlugins from 'expo/config-plugins.js';

const KEYCHAIN_ACCESS_GROUP = '$(AppIdentifierPrefix)com.microsoft.adalcache';

/**
 * Expo config plugin to configure MSAL for iOS.
 *
 * @param {import('@expo/config').ExpoConfig} config
 * @param {{authority: string, clientId: string}} props
 */
export function withIosConfiguration(config, props) {
  config = ConfigPlugins.withInfoPlist(config, (infoPlistConfig) => {
    infoPlistConfig.modResults.MSALAuthority = props.authority;
    infoPlistConfig.modResults.MSALClientId = props.clientId;

    return infoPlistConfig;
  });

  config = ConfigPlugins.withEntitlementsPlist(config, (entitlementsConfig) => {
    entitlementsConfig.modResults['keychain-access-groups'] = [KEYCHAIN_ACCESS_GROUP];
    return entitlementsConfig;
  });

  return config;
}
