'use client';
import { FirebaseProvider } from '@/firebase/provider';
import type { ReactNode } from 'react';

// This provider ensures that Firebase is initialized only on the client side.
export default function FirebaseClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  return <FirebaseProvider>{children}</FirebaseProvider>;
}
