'use client';

import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import ApplianceCard from '@/components/dashboard/appliance-card';
import Summary from '@/components/dashboard/summary';
import { DollarSign, PlusCircle, Zap } from 'lucide-react';
import AddApplianceDialog from '@/components/dashboard/add-appliance-dialog';
import SmartAlerts from '@/components/dashboard/smart-alerts';
import { Skeleton } from '@/components/ui/skeleton';

function DashboardSkeleton() {
    return (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-[110px]" />
            <Skeleton className="h-[110px]" />
          </div>
          <Skeleton className="h-8 w-1/3" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <Skeleton className="h-[150px]" />
            <Skeleton className="h-[150px]" />
            <Skeleton className="h-[150px]" />
            <Skeleton className="h-[150px]" />
          </div>
          <Skeleton className="h-8 w-1/4" />
          <div className="grid gap-4 sm:grid-cols-3">
             <Skeleton className="h-[100px]" />
             <Skeleton className="h-[100px]" />
             <Skeleton className="h-[100px]" />
          </div>
        </div>
      );
}

export default function DashboardPage() {
  const [user] = useAtom(userAtom);
  const [isClient, setIsClient] = useState(false);
  const { totalUsage, totalCost, appliances, predictedSavings, savingsGoal } = user;
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);


  const savingsPercentage = savingsGoal > 0 ? (predictedSavings / savingsGoal) * 100 : 0;

  const costPerKWh = totalUsage > 0 ? totalCost / totalUsage : 0;
  const [liveUsage, setLiveUsage] = useState(totalUsage);
  const [liveCost, setLiveCost] = useState(totalCost);

  useEffect(() => {
    setLiveUsage(totalUsage)
  }, [totalUsage]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveUsage(prevUsage => {
        const fluctuation = (Math.random() - 0.5) * 0.2; // Fluctuate by up to 0.1 kWh
        const newUsage = prevUsage + fluctuation;
        return newUsage > 0 ? newUsage : 0.1;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setLiveCost(liveUsage * costPerKWh);
  }, [liveUsage, costPerKWh]);

  if (!isClient) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Live Energy Usage</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{liveUsage.toFixed(2)} kWh</div>
            <p className="text-xs text-muted-foreground">Live cost: ₹{liveCost.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Savings Goal</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{predictedSavings}
              <span className="text-sm text-muted-foreground"> / ₹{savingsGoal}</span>
            </div>
            <Progress value={savingsPercentage} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>
      
      <SmartAlerts appliances={appliances} />

      <div>
        <h2 className="text-lg font-semibold mb-4">Live Appliance Usage</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Object.entries(appliances).map(([name, data]) => (
            <ApplianceCard key={name} name={name} data={data} />
          ))}
          <Card
            className="flex flex-col items-center justify-center text-center p-4 transition-all border-dashed hover:border-primary hover:bg-accent/20 cursor-pointer"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <PlusCircle className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
            <p className="mt-2 text-sm font-medium text-muted-foreground">Add Appliance</p>
          </Card>
        </div>
      </div>
      
      <Summary />

      <AddApplianceDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
