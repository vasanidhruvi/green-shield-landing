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
  title: z.string().describe('A short, catchy title for the tip.'),
  description: z
    .string()
    .describe(
      'A detailed, personalized sustainability tip based on the users current score and preferences. It should be encouraging and explain the benefit.'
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
  prompt: `You are an expert sustainability coach. Your goal is to provide a highly personalized and actionable sustainability tip to the user.

You will be given the user's current sustainability score (from 0 to 100, where 100 is excellent) and their stated preferences.

Analyze their score. A lower score means they have a high environmental impact and need more fundamental tips. A higher score means they are already doing well and could benefit from more advanced or specific tips.

Use their preferences to make the tip relevant to their lifestyle. For example, if they mention they 'live in an apartment', don't suggest composting in a backyard. If they mention they 'like cooking', give them a food-related tip. If no preferences are given, provide a general but impactful tip based on their score.

The tip should be encouraging, specific, and explain *why* it's beneficial. It should feel like a piece of advice from a friendly expert.

Based on the following information:
User Score: {{{userScore}}}
User Preferences: {{{userPreferences}}}

Generate a detailed and personalized sustainability tip with a title and description.`,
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
