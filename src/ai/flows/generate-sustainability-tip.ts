'use server';

/**
 * @fileOverview An AI agent that generates personalized sustainability tips.
 *
 * - generateSustainabilityTip - A function that generates sustainability tips.
 * - SustainabilityTipInput - The input type for the generateSustainabilityTip function.
 * - SustainabilityTipOutput - The return type for the generateSustainabilityTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SustainabilityTipInputSchema = z.object({
  userScore: z
    .number()
    .describe('The users current sustainability score (0-100).'),
  userPreferences: z
    .string()
    .describe(
      'A brief description of the users lifestyle and sustainability preferences.'
    ),
});
export type SustainabilityTipInput = z.infer<typeof SustainabilityTipInputSchema>;

const SustainabilityTipOutputSchema = z.object({
  tip: z
    .string()
    .describe(
      'A personalized sustainability tip based on the users current score and preferences.'
    ),
});
export type SustainabilityTipOutput = z.infer<typeof SustainabilityTipOutputSchema>;

export async function generateSustainabilityTip(
  input: SustainabilityTipInput
): Promise<SustainabilityTipOutput> {
  return generateSustainabilityTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sustainabilityTipPrompt',
  input: {schema: SustainabilityTipInputSchema},
  output: {schema: SustainabilityTipOutputSchema},
  prompt: `You are a sustainability expert. Generate a personalized sustainability tip for the user based on their current sustainability score and preferences.

User Score: {{{userScore}}}
User Preferences: {{{userPreferences}}}

Tip:`,
});

const generateSustainabilityTipFlow = ai.defineFlow(
  {
    name: 'generateSustainabilityTipFlow',
    inputSchema: SustainabilityTipInputSchema,
    outputSchema: SustainabilityTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
