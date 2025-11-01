'use client';

import { Zap } from 'lucide-react';
import { ThemeToggle } from '../theme-toggle';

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
      <h1 className="text-xl font-bold text-primary tracking-tight">SmartSave Energy</h1>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <AnimatedPowerIcon />
      </div>
    </header>
  );
}
