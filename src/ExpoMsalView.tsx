import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoMsalViewProps } from './ExpoMsal.types';

const NativeView: React.ComponentType<ExpoMsalViewProps> =
  requireNativeView('ExpoMsal');

export default function ExpoMsalView(props: ExpoMsalViewProps) {
  return <NativeView {...props} />;
}
