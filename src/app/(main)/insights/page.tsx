import AiInsightCard from '@/components/insights/ai-insight-card';
import SavingsCalculator from '@/components/insights/savings-calculator';
import UsageComparisonChart from '@/components/insights/usage-comparison-chart';
import { mockUser } from '@/lib/mock-data';

export default function InsightsPage() {
  const { suggestions, appliances } = mockUser;
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary mb-4">AI Insights</h1>
        <div className="space-y-4">
          {suggestions.map((suggestion, index) => (
            <AiInsightCard key={index} suggestion={suggestion} />
          ))}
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
