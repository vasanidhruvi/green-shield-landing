"use server";

import { generateSustainabilityTip, type SustainabilityTipInput } from "@/ai/flows/generate-sustainability-tip";

export async function getAiTipAction(input: SustainabilityTipInput) {
  try {
    const output = await generateSustainabilityTip(input);
    return { tip: output.tip };
  } catch (error) {
    console.error("Error generating sustainability tip:", error);
    return { tip: "Sorry, we couldn't generate a tip right now. Please try again later." };
  }
}
