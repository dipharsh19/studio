'use server';

import { z } from 'zod';
import { analyzeEmployeeFeedback, type AnalyzeEmployeeFeedbackOutput } from '@/ai/flows/analyze-employee-feedback';

const FormSchema = z.object({
  feedback: z.string().min(20, { message: 'Feedback must be at least 20 characters long.' }),
});

export type State = {
  errors?: {
    feedback?: string[];
  };
  message?: string | null;
  data?: AnalyzeEmployeeFeedbackOutput | null;
}

export async function analyzeFeedbackAction(prevState: State | undefined, formData: FormData): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    feedback: formData.get('feedback'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid feedback provided. Please check the requirements.',
      data: null,
    };
  }
  
  try {
    const result = await analyzeEmployeeFeedback({ feedbackText: validatedFields.data.feedback });
    return {
      message: 'Analysis successful.',
      data: result,
    }
  } catch (error) {
    console.error('AI analysis failed:', error);
    return {
      message: 'An unexpected error occurred while analyzing feedback. Please try again later.',
      data: null,
    }
  }
}