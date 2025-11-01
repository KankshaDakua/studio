'use client';

import type { Appliance } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertTriangle } from 'lucide-react';

interface SmartAlertsProps {
  appliances: Record<string, Appliance>;
}

export default function SmartAlerts({ appliances }: SmartAlertsProps) {
  const highUsageAppliances = Object.entries(appliances).filter(
    ([, data]) => data.current / data.expected > 2
  );

  if (highUsageAppliances.length === 0) {
    return null;
  }

  return (
    <div>
        <h2 className="text-lg font-semibold mb-4">Smart Alerts</h2>
        <div className="space-y-2">
        {highUsageAppliances.map(([name, data]) => {
            const usageRatio = data.current / data.expected;
            return (
            <Alert key={name} variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>{name} High Usage Detected!</AlertTitle>
                <AlertDescription>
                This appliance is using {usageRatio.toFixed(1)}x more energy than expected. Check for issues or consider an upgrade.
                </AlertDescription>
            </Alert>
            );
        })}
        </div>
    </div>
  );
}
