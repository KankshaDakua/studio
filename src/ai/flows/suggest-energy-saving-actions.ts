'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting personalized energy-saving actions to users.
 *
 * The flow analyzes user appliance data and provides tailored recommendations to reduce energy consumption.
 * It exports the `suggestEnergySavingActions` function, the `SuggestEnergySavingActionsInput` type, and the `SuggestEnergySavingActionsOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEnergySavingActionsInputSchema = z.object({
  appliances: z
    .record(
      z.object({
        current: z.number().describe('Current energy consumption of the appliance.'),
        expected: z.number().describe('Expected energy consumption of the appliance.'),
      })
    )
    .describe('A map of appliance names to their current and expected energy consumption.'),
  totalUsage: z.number().describe('The total energy usage of the user.'),
  totalCost: z.number().describe('The total energy cost of the user.'),
});
export type SuggestEnergySavingActionsInput = z.infer<typeof SuggestEnergySavingActionsInputSchema>;

const SuggestEnergySavingActionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of personalized energy-saving suggestions for the user.'),
  predictedSavings: z
    .number()
    .describe('The predicted energy savings if the user follows the suggestions.'),
});
export type SuggestEnergySavingActionsOutput = z.infer<typeof SuggestEnergySavingActionsOutputSchema>;

export async function suggestEnergySavingActions(
  input: SuggestEnergySavingActionsInput
): Promise<SuggestEnergySavingActionsOutput> {
  return suggestEnergySavingActionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEnergySavingActionsPrompt',
  input: {schema: SuggestEnergySavingActionsInputSchema},
  output: {schema: SuggestEnergySavingActionsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized energy-saving suggestions to users based on their appliance usage data.

  Analyze the following user data and provide a list of suggestions to reduce energy consumption and predict the potential savings.

  Appliance Data:
  {{#each appliances}}
  - {{@key}}: Current Usage = {{this.current}}, Expected Usage = {{this.expected}}
  {{/each}}

  Total Usage: {{totalUsage}}
  Total Cost: {{totalCost}}

  Consider factors such as:
  - Appliances with significantly higher current usage than expected usage.
  - Common energy-saving practices for each appliance type.
  - The overall energy consumption and cost.

  The suggestions should be clear, actionable, and tailored to the user's specific situation.

  Format the output as a JSON object with 'suggestions' (an array of strings) and 'predictedSavings' (a number).
  Do not add introductory of concluding conversational text. The suggestions should be concise, and directly related to each item.
  Ensure your predicted savings are realistic estimates based on the data provided, in INR (₹). Also add the unit of savings per month.

  Output format:
  {
    "suggestions": ["Suggestion 1", "Suggestion 2", ...],
    "predictedSavings": <estimated savings in INR>
  }`,
});

const suggestEnergySavingActionsFlow = ai.defineFlow(
  {
    name: 'suggestEnergySavingActionsFlow',
    inputSchema: SuggestEnergySavingActionsInputSchema,
    outputSchema: SuggestEnergySavingActionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
