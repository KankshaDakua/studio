'use client';

import { useState } from 'react';
import type { Appliance } from '@/lib/types';
import { getApplianceIcon } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AlertTriangle, Zap, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { getApplianceInsight } from '@/app/actions';

interface ApplianceCardProps {
  name: string;
  data: Appliance;
}

export default function ApplianceCard({ name, data }: ApplianceCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [insight, setInsight] = useState<{ insight: string; recommendation: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const Icon = getApplianceIcon(name);
  const usageRatio = data.current / data.expected;
  const isHighUsage = usageRatio > 2;

  const handleSuggestionClick = async () => {
    setIsDialogOpen(true);
    if (!insight) {
      setIsLoading(true);
      try {
        const result = await getApplianceInsight({
          applianceName: name,
          currentUsage: data.current,
          expectedUsage: data.expected,
        });
        setInsight(result);
      } catch (error) {
        console.error(error);
        setInsight({ insight: 'Could not load insight.', recommendation: 'Please try again later.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Card
        className={cn(
          'flex flex-col items-center justify-center text-center p-2 transition-all relative',
          isHighUsage ? 'border-destructive/50' : ''
        )}
      >
        <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-1 right-1 h-7 w-7 text-muted-foreground hover:text-primary"
            onClick={handleSuggestionClick}
        >
            <BrainCircuit className="h-4 w-4"/>
            <span className="sr-only">Get AI Suggestion</span>
        </Button>
        <CardHeader className="p-2 pt-8">
          <Icon className={cn('h-8 w-8 mx-auto', isHighUsage ? 'text-destructive' : 'text-primary')} />
        </CardHeader>
        <CardContent className="p-2 flex-grow flex flex-col justify-center">
          <p className="text-sm font-semibold leading-tight">{name}</p>
          <p className="text-xs text-muted-foreground mt-1">{data.current.toFixed(1)} kWh</p>
          {isHighUsage && (
            <div className="flex items-center justify-center gap-1 text-destructive mt-1">
              <AlertTriangle className="h-3 w-3" />
              <p className="text-xs font-bold">{usageRatio.toFixed(1)}x Normal</p>
            </div>
          )}
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Icon className="h-6 w-6 text-primary" />
              {name}
            </DialogTitle>
            <DialogDescription>
              Current: {data.current.toFixed(1)} kWh | Expected: {data.expected.toFixed(1)} kWh
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><BrainCircuit className="text-primary h-5 w-5"/> AI Upgrade Suggestion</h3>
            {isLoading && <p className="text-sm text-muted-foreground">Generating insight...</p>}
            {insight && (
              <div className="p-4 bg-muted/50 rounded-lg text-sm">
                <p className="font-semibold">{insight.insight}</p>
                <p className="mt-2 text-muted-foreground">{insight.recommendation}</p>
              </div>
            )}
             <div className="p-4 bg-accent/20 rounded-lg text-sm">
                <p className="font-semibold">EMI Comparison</p>
                <p className="mt-2 text-muted-foreground">Upgrading could cover the EMI for a new energy-efficient model in just a few months!</p>
              </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
