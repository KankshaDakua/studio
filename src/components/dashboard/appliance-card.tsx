'use client';

import { useState } from 'react';
import { useAtom } from 'jotai';
import type { Appliance } from '@/lib/types';
import { getApplianceIcon } from '@/components/icons';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { AlertTriangle, BrainCircuit, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { getApplianceInsight, getSavingsSuggestion } from '@/app/actions';
import EditApplianceDialog from './edit-appliance-dialog';
import { userAtom } from '@/lib/store';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import type { SavingsCalculatorOutput } from '@/ai/flows/calculate-savings-potential';

interface ApplianceCardProps {
  name: string;
  data: Appliance;
}

export default function ApplianceCard({ name, data }: ApplianceCardProps) {
  const [isInsightDialogOpen, setIsInsightDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [insight, setInsight] = useState<{ insight: string; recommendation: string } | null>(null);
  const [savings, setSavings] = useState<SavingsCalculatorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useAtom(userAtom);
  const { toast } = useToast();

  const Icon = getApplianceIcon(name);
  const usageRatio = data.expected > 0 ? data.current / data.expected : 0;
  const isHighUsage = usageRatio > 2;
  const costPerKWh = user.totalUsage > 0 ? user.totalCost / user.totalUsage : 0;

  const handleSuggestionClick = async () => {
    setIsInsightDialogOpen(true);
    if (!insight) {
      setIsLoading(true);
      try {
        const [insightResult, savingsResult] = await Promise.all([
            getApplianceInsight({
                applianceName: name,
                currentUsage: data.current,
                expectedUsage: data.expected,
            }),
            getSavingsSuggestion({
                applianceName: name,
                currentEnergyUsage: data.current,
                newApplianceEnergyUsage: data.expected,
                costPerKWh: costPerKWh
            })
        ]);
        
        setInsight(insightResult);
        setSavings(savingsResult);

      } catch (error) {
        console.error(error);
        setInsight({ insight: 'Could not load insight.', recommendation: 'Please try again later.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDelete = () => {
    setUser(prev => {
        const newAppliances = { ...prev.appliances };
        delete newAppliances[name];
        const newTotalUsage = prev.totalUsage - data.current;
        return {
            ...prev,
            appliances: newAppliances,
            totalUsage: newTotalUsage,
        };
    });
    toast({
      title: "Appliance Removed",
      description: `${name} has been removed from your dashboard.`,
      variant: 'destructive'
    });
  }

  return (
    <>
      <Card
        className={cn(
          'flex flex-col items-center justify-center text-center p-2 transition-all relative',
          isHighUsage ? 'border-destructive/50' : ''
        )}
      >
        <div className="absolute top-1 left-1 flex gap-1">
            <Button 
                variant="ghost" 
                size="icon" 
                className="h-7 w-7 text-muted-foreground hover:text-primary"
                onClick={() => setIsEditDialogOpen(true)}
            >
                <Pencil className="h-4 w-4"/>
                <span className="sr-only">Edit</span>
            </Button>
             <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                >
                    <Trash2 className="h-4 w-4"/>
                    <span className="sr-only">Delete</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete the {name} from your appliance list.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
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

      <Dialog open={isInsightDialogOpen} onOpenChange={setIsInsightDialogOpen}>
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
            {isLoading && <p className="text-sm text-muted-foreground">Generating insight...</p>}
            {insight && (
              <div className="p-4 bg-muted/50 rounded-lg text-sm">
                <h3 className="font-semibold flex items-center gap-2"><BrainCircuit className="text-primary h-5 w-5"/> AI Insight</h3>
                <p className="font-semibold mt-2">{insight.insight}</p>
                <p className="mt-2 text-muted-foreground">{insight.recommendation}</p>
              </div>
            )}
            {savings && (
             <div className="p-4 bg-accent/20 rounded-lg text-sm">
                <p className="font-semibold">EMI Payback Comparison</p>
                <p className="mt-2 text-muted-foreground">
                    By upgrading, your monthly savings of <strong className="text-foreground">₹{savings.monthlySavings.toFixed(0)}</strong> could cover the EMI for a new model in just <strong className="text-foreground">{savings.paybackPeriodMonths} months!</strong>
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
      
      <EditApplianceDialog 
        open={isEditDialogOpen} 
        onOpenChange={setIsEditDialogOpen}
        applianceName={name}
        applianceData={data}
      />
    </>
  );
}
