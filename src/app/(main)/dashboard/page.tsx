'use client';

import { useState, useEffect } from 'react';
import { mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import ApplianceCard from '@/components/dashboard/appliance-card';
import Summary from '@/components/dashboard/summary';
import { DollarSign, Zap } from 'lucide-react';
import AiSuggestions from '@/components/dashboard/ai-suggestions';

export default function DashboardPage() {
  const { totalUsage, totalCost, appliances, predictedSavings } = mockUser;
  const savingsGoal = 1000;
  const savingsPercentage = (predictedSavings / savingsGoal) * 100;

  const costPerKWh = totalCost / totalUsage;
  const [liveUsage, setLiveUsage] = useState(totalUsage);
  const [liveCost, setLiveCost] = useState(totalCost);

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
            <CardTitle className="text-sm font-medium">₹ Savings Score</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{predictedSavings}
              <span className="text-sm text-muted-foreground"> / month</span>
            </div>
            <Progress value={savingsPercentage} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      <AiSuggestions appliances={appliances} totalUsage={liveUsage} totalCost={liveCost} />

      <div>
        <h2 className="text-lg font-semibold mb-4">Live Appliance Usage</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Object.entries(appliances).map(([name, data]) => (
            <ApplianceCard key={name} name={name} data={data} />
          ))}
        </div>
      </div>
      
      <Summary />
    </div>
  );
}
