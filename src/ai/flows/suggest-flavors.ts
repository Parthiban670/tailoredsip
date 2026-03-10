// src/ai/flows/suggest-flavors.ts
'use server';
/**
 * @fileOverview Provides flavor suggestions based on selected ingredients.
 *
 * - suggestFlavors - A function that suggests complementary flavors or popular combinations.
 * - SuggestFlavorsInput - The input type for the suggestFlavors function.
 * - SuggestFlavorsOutput - The return type for the suggestFlavors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFlavorsInputSchema = z.object({
  selectedIngredients: z
    .array(z.string())
    .describe('An array of strings representing the currently selected ingredients.'),
});
export type SuggestFlavorsInput = z.infer<typeof SuggestFlavorsInputSchema>;

const SuggestFlavorsOutputSchema = z.object({
  suggestedFlavors: z
    .array(z.string())
    .describe('An array of strings representing suggested flavors based on the input ingredients.'),
});
export type SuggestFlavorsOutput = z.infer<typeof SuggestFlavorsOutputSchema>;

export async function suggestFlavors(input: SuggestFlavorsInput): Promise<SuggestFlavorsOutput> {
  return suggestFlavorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFlavorsPrompt',
  input: {schema: SuggestFlavorsInputSchema},
  output: {schema: SuggestFlavorsOutputSchema},
  prompt: `You are a beverage expert, skilled at suggesting complementary flavors and popular combinations.

  Based on the user's selected ingredients, suggest additional flavors that would complement their drink.
  Return an array of suggested flavors. 

  Selected ingredients: {{selectedIngredients}}
  `,
});

const suggestFlavorsFlow = ai.defineFlow(
  {
    name: 'suggestFlavorsFlow',
    inputSchema: SuggestFlavorsInputSchema,
    outputSchema: SuggestFlavorsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
