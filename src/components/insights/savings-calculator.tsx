'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { getSavingsSuggestion } from '@/app/actions';
import type { SavingsCalculatorInput, SavingsCalculatorOutput } from '@/ai/flows/calculate-savings-potential';
import { Loader2, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SavingsCalculator() {
  const { register, handleSubmit, formState: { errors } } = useForm<SavingsCalculatorInput>();
  const [result, setResult] = useState<SavingsCalculatorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [, setUser] = useAtom(userAtom);
  const { toast } = useToast();

  const onSubmit: SubmitHandler<SavingsCalculatorInput> = async (data) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
        const numericData: SavingsCalculatorInput = {
            applianceName: data.applianceName,
            currentEnergyUsage: Number(data.currentEnergyUsage),
            newApplianceEnergyUsage: Number(data.newApplianceEnergyUsage),
            costPerKWh: Number(data.costPerKWh),
        };
      const response = await getSavingsSuggestion(numericData);
      setResult(response);
      
      // Update global state
      setUser(prev => ({
        ...prev,
        predictedSavings: prev.predictedSavings + response.annualSavings / 12,
      }));

      toast({
        title: "Savings Score Updated!",
        description: `Your predicted monthly savings have increased by ₹${(response.annualSavings / 12).toFixed(2)}.`,
      });

    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="applianceName">Appliance Name</Label>
              <Input id="applianceName" {...register('applianceName', { required: true })} placeholder="e.g., Refrigerator" />
              {errors.applianceName && <p className="text-xs text-destructive">This field is required.</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentEnergyUsage">Current Usage (kWh/month)</Label>
              <Input id="currentEnergyUsage" type="number" {...register('currentEnergyUsage', { required: true, valueAsNumber: true })} placeholder="e.g., 50" />
              {errors.currentEnergyUsage && <p className="text-xs text-destructive">This field is required.</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="newApplianceEnergyUsage">New Usage (kWh/month)</Label>
              <Input id="newApplianceEnergyUsage" type="number" {...register('newApplianceEnergyUsage', { required: true, valueAsNumber: true })} placeholder="e.g., 25" />
              {errors.newApplianceEnergyUsage && <p className="text-xs text-destructive">This field is required.</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="costPerKWh">Cost per kWh (₹)</Label>
              <Input id="costPerKWh" type="number" step="0.1" {...register('costPerKWh', { required: true, valueAsNumber: true })} placeholder="e.g., 8.5" />
              {errors.costPerKWh && <p className="text-xs text-destructive">This field is required.</p>}
            </div>
          </div>
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TrendingUp className="mr-2 h-4 w-4" />}
            Calculate & Update Savings
          </Button>
        </form>

        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        
        {result && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg space-y-3">
            <h4 className="font-semibold">Potential Savings:</h4>
             <p className="text-sm"><strong className="text-primary">Monthly:</strong> ₹{result.monthlySavings.toFixed(2)}</p>
            <p className="text-sm"><strong className="text-primary">Annually:</strong> ₹{result.annualSavings.toFixed(2)}</p>
            <p className="text-sm"><strong className="text-primary">Payback in:</strong> {result.paybackPeriodMonths} months</p>
            <p className="text-sm mt-2 p-3 bg-background rounded-md text-muted-foreground">{result.recommendation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
