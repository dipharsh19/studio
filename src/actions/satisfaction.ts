'use server';

import { z } from 'zod';
import { analyzeEmployeeFeedback, type AnalyzeEmployeeFeedbackOutput } from '@/ai/flows/analyze-employee-feedback';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { app } from '@/firebase/config';
import { addActivityLog } from '@/lib/actions';
import { useUser } from '@/firebase/auth/use-user';
import { getAuth } from 'firebase/auth';

const db = getFirestore(app);

const FormSchema = z.object({
  feedback: z.string().min(20, { message: 'Feedback must be at least 20 characters long.' }),
  userId: z.string(),
});

export type State = {
  errors?: {
    feedback?: string[];
  };
  message?: string | null;
  data?: AnalyzeEmployeeFeedbackOutput | null;
  isSuccess?: boolean;
}

export async function analyzeFeedbackAction(prevState: State | undefined, formData: FormData): Promise<State> {
  const auth = getAuth(app);
  const currentUser = auth.currentUser;

  const validatedFields = FormSchema.safeParse({
    feedback: formData.get('feedback'),
    userId: currentUser?.uid || 'anonymous',
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid feedback provided. Please check the requirements.',
      data: null,
      isSuccess: false,
    };
  }
  
  try {
    const analysisResult = await analyzeEmployeeFeedback({ feedbackText: validatedFields.data.feedback });
    
    // Save to Firestore
    const surveyData = {
        userId: validatedFields.data.userId,
        feedback: validatedFields.data.feedback,
        analysis: {
            sentiment: analysisResult.sentiment,
            keyAreasForImprovement: analysisResult.keyAreasForImprovement,
        },
        submittedAt: serverTimestamp(),
    };

    const surveysCollection = collection(db, 'satisfactionSurveys');
    await addDoc(surveysCollection, surveyData);

    // Add to activity log
    if (currentUser) {
        addActivityLog('FEEDBACK_ANALYZED', 'analyzed a new piece of employee feedback.', currentUser.uid);
    }

    return {
      message: 'Analysis successful and saved.',
      data: analysisResult,
      isSuccess: true,
    }
  } catch (error) {
    console.error('AI analysis or Firestore save failed:', error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      data: null,
      isSuccess: false,
    }
  }
}
