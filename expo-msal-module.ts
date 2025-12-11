import { NativeModule, requireNativeModule, SharedObject } from 'expo';

type Account = {
  idToken: string;
};

export type SignInRequestEvents = {
  onSignInCodeRequired: () => void;
  onSignInCompleted: () => void;
  onSignInError: () => void;
  onValidateCodeError: () => void;
  onResendCodeError: () => void;
};

export declare class SignInRequest extends SharedObject<SignInRequestEvents> {
  constructor();

  signInWithEmail(email: string): void;
  verifyCode(code: string): void;
  resendCode(): void;
}

export type MsalClientEvents = {
  onAuthStateChanged: (user?: Account) => void;
};

export declare class MsalClient extends SharedObject<MsalClientEvents> {
  getAccount(): Account | null;
  getAccessToken(): Promise<string>;
  signOut(): void;
}

declare class ExpoMsalModule extends NativeModule {
  SignInRequest: typeof SignInRequest;

  client: MsalClient;
  getAccount(): Account | null;
  getAccessToken(): Promise<string>;
  signOut(): void;
}

export default requireNativeModule<ExpoMsalModule>('ExpoMsal');
