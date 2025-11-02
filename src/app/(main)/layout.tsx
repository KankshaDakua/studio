'use client'
import type { ReactNode } from 'react';
import { Provider as JotaiProvider, useSetAtom, useAtom } from 'jotai';
import BottomNav from '@/components/layout/bottom-nav';
import AppHeader from '@/components/layout/app-header';
import { userAtom } from '@/lib/store';
import { mockUser } from '@/lib/mock-data';
import { useEffect, useState } from 'react';

// This component will run on the client and hydrate the atom from localStorage.
function HydrateUserAtom({ children }: { children: ReactNode }) {
  const setUser = useSetAtom(userAtom);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = window.localStorage.getItem('smart-save-user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } catch (e) {
          console.error("Failed to parse user data from localStorage on hydration", e);
          setUser(mockUser);
        }
      } else {
         setUser(mockUser);
      }
      setHydrated(true);
    }
  }, [setUser]);

  return hydrated ? <>{children}</> : null;
}

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <JotaiProvider>
      <div className="flex h-svh flex-col bg-background text-foreground">
        <AppHeader />
        <main className="flex-1 overflow-y-auto pb-20">
          <div className="mx-auto max-w-4xl p-4 sm:p-6">
            <HydrateUserAtom>{children}</HydrateUserAtom>
          </div>
        </main>
        <BottomNav />
      </div>
    </JotaiProvider>
  );
}
