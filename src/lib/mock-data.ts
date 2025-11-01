import type { UserData } from './types';

export const mockUser: UserData = {
  uid: '123',
  name: 'Kanksha',
  totalUsage: 12.5,
  totalCost: 78,
  appliances: {
    'Air Conditioner': { current: 3.5, expected: 1.0 },
    'Refrigerator': { current: 2.1, expected: 1.8 },
    'Washing Machine': { current: 4.5, expected: 0.8 },
    'Television': { current: 1.2, expected: 0.5 },
    'Ceiling Fan': { current: 0.9, expected: 0.4 },
  },
  suggestions: [
    'Your Washing Machine is using 5.6x more energy than standard models. Replacing it could save ₹450/month — equivalent to a 6-month EMI on a new one.',
    'Your Air Conditioner is consuming 3.5x more than expected. Try using it at 26°C to save up to ₹150/month.',
  ],
  predictedSavings: 650,
  savingsGoal: 1000,
  usageHistory: [
    { date: 'Mon', usage: 10.2 },
    { date: 'Tue', usage: 11.5 },
    { date: 'Wed', usage: 9.8 },
    { date: 'Thu', usage: 12.1 },
    { date: 'Fri', usage: 13.0 },
    { date: 'Sat', usage: 14.2 },
    { date: 'Sun', usage: 12.5 },
  ],
};
