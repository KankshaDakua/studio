export interface Appliance {
  current: number;
  expected: number;
}

export interface UserData {
  uid: string;
  name: string;
  totalUsage: number;
  totalCost: number;
  appliances: Record<string, Appliance>;
  suggestions: string[];
  predictedSavings: number;
  savingsGoal: number; // New field for user's goal
  usageHistory: { date: string; usage: number }[];
}
