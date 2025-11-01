'use client'
import type { ReactNode } from 'react';
import { Provider as JotaiProvider } from 'jotai';
import BottomNav from '@/components/layout/bottom-nav';
import AppHeader from '@/components/layout/app-header';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <JotaiProvider>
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
