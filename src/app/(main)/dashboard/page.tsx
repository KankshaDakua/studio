import { mockUser } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import ApplianceCard from '@/components/dashboard/appliance-card';
import Summary from '@/components/dashboard/summary';
import { DollarSign, Zap } from 'lucide-react';

export default function DashboardPage() {
  const { totalUsage, totalCost, appliances, predictedSavings } = mockUser;
  const savingsGoal = 1000;
  const savingsPercentage = (predictedSavings / savingsGoal) * 100;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Used Today</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsage} kWh</div>
            <p className="text-xs text-muted-foreground">Total cost: ₹{totalCost.toFixed(2)}</p>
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
