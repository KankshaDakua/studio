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
  usageHistory: { date: string; usage: number }[];
}
