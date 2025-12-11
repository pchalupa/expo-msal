import * as React from 'react';

import { ExpoMsalViewProps } from './ExpoMsal.types';

export default function ExpoMsalView(props: ExpoMsalViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
