'use server';

/**
 * @fileOverview Analyzes employee feedback to understand sentiment and identify key areas for improvement.
 *
 * - analyzeEmployeeFeedback - A function that handles the feedback analysis process.
 * - AnalyzeEmployeeFeedbackInput - The input type for the analyzeEmployeeFeedback function.
 * - AnalyzeEmployeeFeedbackOutput - The return type for the analyzeEmployeeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEmployeeFeedbackInputSchema = z.object({
  feedbackText: z
    .string()
    .describe('The employee feedback text to be analyzed.'),
});

export type AnalyzeEmployeeFeedbackInput = z.infer<
  typeof AnalyzeEmployeeFeedbackInputSchema
>;

const AnalyzeEmployeeFeedbackOutputSchema = z.object({
  sentiment: z
    .string()
    .describe('The overall sentiment of the feedback (positive, negative, or neutral).'),
  keyAreasForImprovement: z
    .string()
    .describe('Key areas for improvement identified in the feedback.'),
});

export type AnalyzeEmployeeFeedbackOutput = z.infer<
  typeof AnalyzeEmployeeFeedbackOutputSchema
>;

export async function analyzeEmployeeFeedback(
  input: AnalyzeEmployeeFeedbackInput
): Promise<AnalyzeEmployeeFeedbackOutput> {
  return analyzeEmployeeFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEmployeeFeedbackPrompt',
  input: {schema: AnalyzeEmployeeFeedbackInputSchema},
  output: {schema: AnalyzeEmployeeFeedbackOutputSchema},
  prompt: `You are an AI expert in analyzing employee feedback.

  Analyze the following employee feedback and identify the overall sentiment and key areas for improvement in company culture and management practices.

  Feedback:
  {{feedbackText}}

  Provide the sentiment as either 'positive', 'negative', or 'neutral'.  Identify specific, actionable areas for improvement based on the feedback.

  Sentiment:
  {{sentiment}}

  Key Areas for Improvement:
  {{keyAreasForImprovement}}`,
});

const analyzeEmployeeFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeEmployeeFeedbackFlow',
    inputSchema: AnalyzeEmployeeFeedbackInputSchema,
    outputSchema: AnalyzeEmployeeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
