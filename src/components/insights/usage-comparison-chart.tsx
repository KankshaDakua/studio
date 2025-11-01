'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import type { Appliance } from '@/lib/types';

interface UsageComparisonChartProps {
  appliances: Record<string, Appliance>;
}

export default function UsageComparisonChart({ appliances }: UsageComparisonChartProps) {
  const chartData = Object.entries(appliances).map(([name, data]) => ({
    name: name.split(' ').map(w => w[0]).join(''),
    fullName: name,
    current: data.current,
    expected: data.expected,
  }));

  return (
    <Card>
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
              formatter={(value, name, props) => [`${value} kWh`, props.payload.fullName]}
            />
            <Bar dataKey="expected" fill="hsl(var(--accent))" name="Expected Usage" radius={[4, 4, 0, 0]} />
            <Bar dataKey="current" fill="hsl(var(--primary))" name="Current Usage" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
