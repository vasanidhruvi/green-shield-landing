"use server";

import { generateSustainabilityTip, type SustainabilityTipInput, type SustainabilityTipOutput } from "@/ai/flows/generate-sustainability-tip";

export async function getAiTipAction(input: SustainabilityTipInput): Promise<SustainabilityTipOutput> {
  try {
    const output = await generateSustainabilityTip(input);
    return output;
  } catch (error) {
    console.error("Error generating sustainability tip:", error);
    return { title: "Error", description: "Sorry, we couldn't generate a tip right now. Please try again later." };
  }
}
