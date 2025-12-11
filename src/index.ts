// Reexport the native module. On web, it will be resolved to ExpoMsalModule.web.ts
// and on native platforms to ExpoMsalModule.ts
export { default } from './ExpoMsalModule';
export { default as ExpoMsalView } from './ExpoMsalView';
export * from  './ExpoMsal.types';
