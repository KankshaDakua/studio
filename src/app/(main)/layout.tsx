'use client'
import type { ReactNode } from 'react';
import { Provider as JotaiProvider, useSetAtom } from 'jotai';
import BottomNav from '@/components/layout/bottom-nav';
import AppHeader from '@/components/layout/app-header';
import { userAtom, useHydrateAtoms } from '@/lib/store';
import type { UserData } from '@/lib/types';
import { useEffect } from 'react';

// This component will run on the client and hydrate the atom from localStorage.
function HydrateUserAtom() {
  const setUser = useSetAtom(userAtom);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = window.localStorage.getItem('smart-save-user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          console.error("Failed to parse user data from localStorage on hydration", e);
        }
      }
    }
  }, [setUser]);

  return null;
}

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <JotaiProvider>
      <HydrateUserAtom />
      <div className="flex h-svh flex-col bg-background text-foreground">
        <AppHeader />
        <main className="flex-1 overflow-y-auto pb-20">
          <div className="mx-auto max-w-4xl p-4 sm:p-6">
            {children}
          </div>
        </main>
        <BottomNav />
      </div>
    </JotaiProvider>
  );
}
