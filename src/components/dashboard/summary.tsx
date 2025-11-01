'use client';

import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TrendingUp, Wallet, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Summary() {
  const [user] = useAtom(userAtom);
  const { totalCost, predictedSavings, usageHistory } = user;
  const monthlyProjection = totalCost * 30;
  const emiDays = predictedSavings > 0 && monthlyProjection > 0 ? (predictedSavings / (monthlyProjection / 30)).toFixed(0) : 0;
  
  const currentUsage = usageHistory[usageHistory.length - 1]?.usage || 0;
  const previousUsage = usageHistory[0]?.usage || 0;
  const usageTrend = previousUsage > 0 ? ((currentUsage - previousUsage) / previousUsage) * 100 : 0;

  const TrendIcon = usageTrend > 5 ? ArrowUp : usageTrend < -5 ? ArrowDown : Minus;
  const trendColor = usageTrend > 5 ? 'text-destructive' : usageTrend < -5 ? 'text-green-400' : 'text-muted-foreground';

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Summary</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Cost Projection</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{monthlyProjection.toFixed(0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Predicted Savings</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">₹{predictedSavings}</div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usage Trend (7d)</CardTitle>
            <TrendIcon className={cn("h-4 w-4", trendColor)} />
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold", trendColor)}>
              {usageTrend.toFixed(1)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">EMI Covered</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emiDays} days</div>
             <p className="text-xs text-muted-foreground">of savings can pay an EMI</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
