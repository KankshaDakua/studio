'use client';

import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TrendingUp, Wallet } from 'lucide-react';

export default function Summary() {
  const [user] = useAtom(userAtom);
  const { totalCost, predictedSavings } = user;
  const monthlyProjection = totalCost * 30;
  const emiDays = predictedSavings > 0 && monthlyProjection > 0 ? (predictedSavings / (monthlyProjection / 30)).toFixed(0) : 0;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Summary</h2>
      <div className="grid gap-4 sm:grid-cols-3">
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
            <CardTitle className="text-sm font-medium">Equivalent EMI Covered</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{emiDays} days</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
