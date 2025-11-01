'use server';

/**
 * @fileOverview Generates personalized insights and recommendations for appliance energy usage.
 *
 * - generateApplianceInsights - A function that generates energy usage insights.
 * - GenerateApplianceInsightsInput - The input type for the generateApplianceInsights function.
 * - GenerateApplianceInsightsOutput - The return type for the generateApplianceInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateApplianceInsightsInputSchema = z.object({
  applianceName: z.string().describe('The name of the appliance.'),
  currentUsage: z.number().describe('The current energy usage of the appliance (in kWh).'),
  expectedUsage: z.number().describe('The expected energy usage of the appliance (in kWh).'),
});
export type GenerateApplianceInsightsInput = z.infer<typeof GenerateApplianceInsightsInputSchema>;

const GenerateApplianceInsightsOutputSchema = z.object({
  insight: z.string().describe('An AI-generated insight about the appliance usage.'),
  recommendation: z.string().describe('A recommendation to reduce energy consumption for the appliance.'),
});
export type GenerateApplianceInsightsOutput = z.infer<typeof GenerateApplianceInsightsOutputSchema>;

export async function generateApplianceInsights(input: GenerateApplianceInsightsInput): Promise<GenerateApplianceInsightsOutput> {
  return generateApplianceInsightsFlow(input);
}

const applianceInsightsPrompt = ai.definePrompt({
  name: 'applianceInsightsPrompt',
  input: {schema: GenerateApplianceInsightsInputSchema},
  output: {schema: GenerateApplianceInsightsOutputSchema},
  prompt: `You are an AI assistant that provides insights and recommendations for reducing energy consumption of home appliances.

  Appliance: {{applianceName}}
  Current Usage: {{currentUsage}} kWh
  Expected Usage: {{expectedUsage}} kWh

  Provide a concise insight explaining if the appliance's energy usage is higher than expected and why, and provide one actionable recommendation to reduce its energy consumption.
`,
});

const generateApplianceInsightsFlow = ai.defineFlow(
  {
    name: 'generateApplianceInsightsFlow',
    inputSchema: GenerateApplianceInsightsInputSchema,
    outputSchema: GenerateApplianceInsightsOutputSchema,
  },
  async input => {
    const {output} = await applianceInsightsPrompt(input);
    return output!;
  }
);
