
'use client';

import { app } from '@/firebase/config';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from 'react';
import { FirebaseApp } from 'firebase/app';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

type FirebaseContextType = {
  app: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
} | null;

const FirebaseContext = createContext<FirebaseContextType>(null);

export const FirebaseProvider = ({ children }: { children: ReactNode }) => {
  const [firebase, setFirebase] = useState<FirebaseContextType>(null);

  useEffect(() => {
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    setFirebase({ app, firestore, auth });
  }, []);

  if (!firebase) {
    // You can return a loader here
    return null;
  }

  return (
    <FirebaseContext.Provider value={firebase}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export const useFirestore = () => {
  const context = useFirebase();
  return context?.firestore;
};

export const useAuth = () => {
  const context = useFirebase();
  return context?.auth;
};
