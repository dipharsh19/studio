'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { analyzeFeedbackAction, type State } from '@/actions/satisfaction';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';


function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Submit Anonymously
    </Button>
  );
}

const initialState: State = {
  message: null,
  errors: {},
  data: null,
  isSuccess: false,
};

export default function EmployeeSatisfactionPage() {
  const { user } = useUser();
  const [state, dispatch] = useFormState(analyzeFeedbackAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

   useEffect(() => {
    if (state.isSuccess) {
        toast({
            title: "Feedback Submitted",
            description: "Thank you for your feedback! It has been submitted successfully.",
        });
        formRef.current?.reset();
    } else if (state.message) {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        });
    }
  }, [state, toast]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Employee Satisfaction Survey</h1>
        <p className="text-muted-foreground">
          Your feedback is important for us to improve. All submissions are anonymous.
        </p>
      </div>

       <Card className="max-w-2xl mx-auto">
         <form action={dispatch} ref={formRef}>
            <input type="hidden" name="userId" value={user?.uid ?? 'anonymous'} />
            <CardHeader>
                <CardTitle>Share Your Thoughts</CardTitle>
                <CardDescription>
                Please provide honest and constructive feedback. Your identity will remain anonymous.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                <Label htmlFor="feedback">Your Feedback</Label>
                <Textarea
                    id="feedback"
                    name="feedback"
                    placeholder="e.g., 'I'm happy with the recent changes to our workflow, but I feel like there could be more opportunities for professional development...'"
                    rows={8}
                    aria-describedby="feedback-error"
                    required
                    minLength={20}
                />
                {state.errors?.feedback && (
                    <p id="feedback-error" className="text-sm font-medium text-destructive">
                    {state.errors.feedback.join(', ')}
                    </p>
                )}
                </div>
            </CardContent>
            <CardFooter>
                <SubmitButton />
            </CardFooter>
         </form>
      </Card>
    </div>
  );
}
