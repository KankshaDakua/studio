'use client';

import type { Appliance } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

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
    <Card className="border-destructive/50">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle />
                Smart Alerts
            </CardTitle>
        </CardHeader>
        <CardContent>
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
        </CardContent>
    </Card>
  );
}
