# [WIP] Expo MSAL Module

This module provides a wrapper around Microsoft Authentication Library (MSAL) for React Native Expo apps, specifically tailored for a custom sign-in flow involving email and OTP verification.

## Features

- **Native MSAL Integration**: Uses native MSAL libraries on Android and iOS.
- **Custom Sign-In Flow**: Supports `signInWithEmail`, `verifyCode`, and `resendCode` operations.
- **Reactive State**: Provides hooks and context for managing authentication state and events.
- **Expo Modules API**: Built using the modern Expo Modules API with SharedObjects.

## Installation

TBD

## API Reference

### Hooks

#### `useAccount`

A hook that returns the current authenticated account or `null`. It listens to the `onAuthStateChanged` event from the native module.

```typescript
import { useAccount } from 'modules/expo-msal/use-account';

const MyComponent = () => {
  const account = useAccount();

  if (account) {
    return <Text>Welcome, User!</Text>;
  }

  return <Text>Please sign in.</Text>;
};
```

### Context & Provider

#### `AuthenticationProvider`

A context provider that manages the `SignInRequest` lifecycle and exposes methods to drive the sign-in flow.

```typescript
import { AuthenticationProvider } from 'modules/expo-msal/authentication-context';

const App = () => (
  <AuthenticationProvider>
    <RootNavigation />
  </AuthenticationProvider>
);
```

#### `AuthenticationContext`

Consumes the authentication methods provided by the provider.

```typescript
import { useContext } from 'react';
import { AuthenticationContext } from 'modules/expo-msal/authentication-context';

const SignInScreen = () => {
  const { signInWithEmail, verifyCode, resendCode } = useContext(AuthenticationContext);

  const handleSignIn = () => {
    const request = signInWithEmail('user@example.com');

    // Listen to events on the request object
    request.addListener('onSignInCodeRequired', () => {
      console.log('Code required');
    });
  };

  // ...
};
```

### Native Module Interface

The default export from `modules/expo-msal` is the native module instance.

```typescript
import Msal from 'modules/expo-msal';
```

#### Methods

- **`getAccount()`**: Returns the current `Account` object or `null`.
- **`getAccessToken()`**: Returns a promise that resolves to the access token string.
- **`signOut()`**: Signs the user out.

#### Properties

- **`client`**: An instance of `MsalClient` (SharedObject).
- **`SignInRequest`**: A class constructor for creating sign-in requests.

### Types

#### `Account`

```typescript
type Account = {
  idToken: string;
};
```

#### `SignInRequestEvents`

Events emitted by the `SignInRequest` shared object:

- `onSignInCodeRequired`: Triggered when the server requires an OTP code.
- `onSignInCompleted`: Triggered when sign-in is successful.
- `onSignInError`: Triggered when an error occurs during sign-in.
- `onValidateCodeError`: Triggered when the provided code is invalid.
- `onResendCodeError`: Triggered when resending the code fails.

## Configuration

The module includes Expo Config Plugins in `plugin/` to configure native projects (Android/iOS) automatically.

- **Android**: Configures `AndroidManifest.xml` and other Gradle settings.
- **iOS**: Configures `Info.plist` and entitlements.

Ensure your `app.config.ts` or `app.json` includes the plugin:

```json
{
  "plugins": ["./modules/expo-msal"]
}
```
