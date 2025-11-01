'use client';

import { Leaf, Zap } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';
import Link from 'next/link';

function AnimatedPowerIcon() {
  return (
    <div className="relative h-8 w-8">
      <Zap className="h-8 w-8 text-primary/70 animate-pulse" />
      <Zap className="absolute top-0 left-0 h-8 w-8 text-primary animate-ping" />
    </div>
  );
}

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-background/80 p-4 backdrop-blur-sm border-b">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="relative h-8 w-8">
            <Leaf className="h-8 w-8 text-green-500/80" />
            <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-yellow-400/90" />
        </div>
        <h1 className="text-xl font-bold text-primary tracking-tight">SmartSave Energy</h1>
      </Link>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <AnimatedPowerIcon />
      </div>
    </header>
  );
}
