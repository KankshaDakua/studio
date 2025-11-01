'use server';

/**
 * @fileOverview A flow to calculate potential savings from upgrading appliances.
 *
 * - calculateSavingsPotential - A function that calculates the potential savings.
 * - SavingsCalculatorInput - The input type for the calculateSavingsPotential function.
 * - SavingsCalculatorOutput - The return type for the calculateSavingsPotential function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SavingsCalculatorInputSchema = z.object({
  applianceName: z.string().describe('The name of the appliance.'),
  currentEnergyUsage: z.number().describe('The current energy usage of the appliance in kWh.'),
  newApplianceEnergyUsage: z.number().describe('The energy usage of a new, efficient appliance in kWh.'),
  costPerKWh: z.number().describe('The cost per kWh of energy.'),
});
export type SavingsCalculatorInput = z.infer<typeof SavingsCalculatorInputSchema>;

const SavingsCalculatorOutputSchema = z.object({
  monthlySavings: z.number().describe('The estimated monthly savings in ₹.'),
  annualSavings: z.number().describe('The estimated annual savings in ₹.'),
  paybackPeriodMonths: z.number().describe('The estimated payback period in months.'),
  recommendation: z.string().describe('Recommendation based on the savings potential.'),
});
export type SavingsCalculatorOutput = z.infer<typeof SavingsCalculatorOutputSchema>;

export async function calculateSavingsPotential(input: SavingsCalculatorInput): Promise<SavingsCalculatorOutput> {
  return calculateSavingsPotentialFlow(input);
}

const prompt = ai.definePrompt({
  name: 'savingsCalculatorPrompt',
  input: {schema: SavingsCalculatorInputSchema},
  output: {schema: SavingsCalculatorOutputSchema},
  prompt: `You are an expert in energy efficiency and financial analysis. Based on the current appliance energy consumption, new appliance energy consumption, and cost per KWh, calculate the monthly savings, annual savings, payback period in months, and provide a recommendation to the user.

Appliance Name: {{{applianceName}}}
Current Energy Usage (kWh): {{{currentEnergyUsage}}}
New Appliance Energy Usage (kWh): {{{newApplianceEnergyUsage}}}
Cost per kWh: {{{costPerKWh}}}

Calculate the monthly savings, annual savings, and payback period in months. Provide a recommendation based on the savings potential.  Be very concise.
`,
});

const calculateSavingsPotentialFlow = ai.defineFlow(
  {
    name: 'calculateSavingsPotentialFlow',
    inputSchema: SavingsCalculatorInputSchema,
    outputSchema: SavingsCalculatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
