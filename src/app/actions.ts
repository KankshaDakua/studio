'use server';

import {
  calculateSavingsPotential,
  type SavingsCalculatorInput,
  type SavingsCalculatorOutput,
} from '@/ai/flows/calculate-savings-potential';

import {
  generateApplianceInsights,
  type GenerateApplianceInsightsInput,
  type GenerateApplianceInsightsOutput,
} from '@/ai/flows/generate-appliance-insights';

import {
    suggestEnergySavingActions,
    type SuggestEnergySavingActionsInput,
    type SuggestEnergySavingActionsOutput,
} from '@/ai/flows/suggest-energy-saving-actions';

export async function getSavingsSuggestion(
  data: SavingsCalculatorInput
): Promise<SavingsCalculatorOutput> {
  try {
    const result = await calculateSavingsPotential(data);
    return result;
  } catch (error) {
    console.error('Error in getSavingsSuggestion:', error);
    throw new Error('Failed to calculate savings. Please try again.');
  }
}

export async function getApplianceInsight(
  data: GenerateApplianceInsightsInput
): Promise<GenerateApplianceInsightsOutput> {
  try {
    const result = await generateApplianceInsights(data);
    return result;
  } catch (error) {
    console.error('Error in getApplianceInsight:', error);
    throw new Error('Failed to generate insight. Please try again.');
  }
}

export async function getEnergySavingSuggestions(
    data: SuggestEnergySavingActionsInput
  ): Promise<SuggestEnergySavingActionsOutput> {
    try {
      const result = await suggestEnergySavingActions(data);
      return result;
    } catch (error) {
      console.error('Error in suggestEnergySavingActions:', error);
      throw new Error('Failed to get energy saving suggestions. Please try again.');
    }
  }