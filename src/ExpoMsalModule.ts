import { NativeModule, requireNativeModule } from 'expo';

import { ExpoMsalModuleEvents } from './ExpoMsal.types';

declare class ExpoMsalModule extends NativeModule<ExpoMsalModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoMsalModule>('ExpoMsal');
