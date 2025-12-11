import { createContext, type PropsWithChildren } from 'react';
import Msal from '.';
import { useReleasingSharedObject } from 'expo-modules-core';
import { type SignInRequest } from './expo-msal-module';

interface AuthenticationContextValue {
  signInWithEmail?: (email: string) => SignInRequest;
  verifyCode?: (code: string) => SignInRequest;
  resendCode?: () => SignInRequest;
}

export const AuthenticationContext = createContext<AuthenticationContextValue>({});

export const AuthenticationProvider = ({ children }: PropsWithChildren) => {
  const signInRequest = useReleasingSharedObject(() => new Msal.SignInRequest(), []);

  const signInWithEmail = (email: string) => {
    signInRequest.signInWithEmail(email);

    return signInRequest;
  };

  const verifyCode = (code: string) => {
    signInRequest.verifyCode(code);

    return signInRequest;
  };

  const resendCode = () => {
    signInRequest.resendCode();

    return signInRequest;
  };

  return (
    <AuthenticationContext.Provider value={{ signInWithEmail, verifyCode, resendCode }}>
      {children}
    </AuthenticationContext.Provider>
  );
};
