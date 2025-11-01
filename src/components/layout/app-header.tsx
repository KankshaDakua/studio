'use client';

import { Zap } from 'lucide-react';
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

const Logo = () => (
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
        <div className="h-5 w-5 rounded-full bg-primary/80 flex items-center justify-center">
            <Zap className="h-3 w-3 text-primary-foreground" />
        </div>
    </div>
)

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-background/80 p-4 backdrop-blur-sm border-b">
      <Link href="/dashboard" className="flex items-center gap-3">
        <Logo />
        <h1 className="text-xl font-bold text-primary tracking-tight">SmartSave Energy</h1>
      </Link>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <AnimatedPowerIcon />
      </div>
    </header>
  );
}
