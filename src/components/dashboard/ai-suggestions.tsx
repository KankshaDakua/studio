'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Loader2, TrendingUp } from 'lucide-react';
import { getEnergySavingSuggestions } from '@/app/actions';
import type { Appliance } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface AiSuggestionsProps {
  appliances: Record<string, Appliance>;
  totalUsage: number;
  totalCost: number;
}

export default function AiSuggestions({ appliances, totalUsage, totalCost }: AiSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [predictedSavings, setPredictedSavings] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSuggestions() {
      setIsLoading(true);
      setError(null);
      try {
        // Use the initial totalUsage and totalCost for suggestions
        const result = await getEnergySavingSuggestions({
          appliances,
          totalUsage,
          totalCost,
        });
        setSuggestions(result.suggestions);
        setPredictedSavings(result.predictedSavings);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchSuggestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // We only want this to run once on mount

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-primary" />
          AI-Powered Suggestions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Generating personalized suggestions...</span>
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {!isLoading && !error && (
          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <Alert key={index} className="bg-accent/20 border-accent/50">
                <TrendingUp className="h-4 w-4 !text-accent" />
                <AlertDescription className="text-sm">{suggestion}</AlertDescription>
              </Alert>
            ))}
            {predictedSavings !== null && (
              <p className="text-sm text-center font-medium text-green-400 pt-2">
                Predicted Monthly Savings: ₹{predictedSavings.toFixed(2)}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
