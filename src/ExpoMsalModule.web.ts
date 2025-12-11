import { registerWebModule, NativeModule } from 'expo';

import { ExpoMsalModuleEvents } from './ExpoMsal.types';

class ExpoMsalModule extends NativeModule<ExpoMsalModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoMsalModule, 'ExpoMsalModule');
