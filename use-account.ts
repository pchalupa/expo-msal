import { useEvent } from 'expo';
import Msal from '.';

export const useAccount = () => {
  const account = useEvent(Msal.client, 'onAuthStateChanged', Msal.getAccount());

  return account;
};
