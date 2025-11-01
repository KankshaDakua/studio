'use client';
import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { userAtom } from '@/lib/store';
import AiInsightCard from '@/components/insights/ai-insight-card';
import SavingsCalculator from '@/components/insights/savings-calculator';
import UsageComparisonChart from '@/components/insights/usage-comparison-chart';
import { getEnergySavingSuggestions } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { BrainCircuit } from 'lucide-react';
import type { SuggestEnergySavingActionsOutput } from '@/ai/flows/suggest-energy-saving-actions';

function InsightsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-20 w-full" />
      <Skeleton className="h-20 w-full" />
    </div>
  );
}

export default function InsightsPage() {
  const [user] = useAtom(userAtom);
  const { appliances, totalCost, totalUsage } = user;
  const [insights, setInsights] = useState<SuggestEnergySavingActionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoading(true);
      try {
        const result = await getEnergySavingSuggestions({
          appliances,
          totalCost,
          totalUsage,
        });
        setInsights(result);
      } catch (error) {
        console.error('Failed to fetch AI insights:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInsights();
  }, [appliances, totalCost, totalUsage]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
          <BrainCircuit /> AI Insights
        </h1>
        <div className="space-y-4">
          {isLoading ? (
            <InsightsSkeleton />
          ) : insights ? (
            insights.suggestions.map((suggestion, index) => (
              <AiInsightCard key={index} suggestion={suggestion} />
            ))
          ) : (
            <p className="text-muted-foreground">Could not load AI insights at the moment.</p>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Current vs. Expected Usage</h2>
        <UsageComparisonChart appliances={appliances} />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Savings Calculator</h2>
        <SavingsCalculator />
      </div>
    </div>
  );
}
