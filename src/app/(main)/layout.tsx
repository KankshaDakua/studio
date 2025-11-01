'use client'
import type { ReactNode } from 'react';
import { Provider as JotaiProvider, useSetAtom, useAtom } from 'jotai';
import BottomNav from '@/components/layout/bottom-nav';
import AppHeader from '@/components/layout/app-header';
import { userAtom, useHydrateAtoms } from '@/lib/store';
import type { UserData } from '@/lib/types';
import { useEffect, useState } from 'react';
import { mockUser } from '@/lib/mock-data';

// This component will run on the client and hydrate the atom from localStorage.
function HydrateUserAtom() {
  const [user, setUser] = useAtom(userAtom);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = window.localStorage.getItem('smart-save-user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          if (JSON.stringify(parsedUser) !== JSON.stringify(user)) {
             setUser(parsedUser);
          }
        } catch (e) {
          console.error("Failed to parse user data from localStorage on hydration", e);
          setUser(mockUser);
        }
      } else {
         setUser(mockUser);
         window.localStorage.setItem('smart-save-user', JSON.stringify(mockUser));
      }
      setHydrated(true);
    }
  }, [setUser, user]);

  return hydrated ? null : <div />;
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
