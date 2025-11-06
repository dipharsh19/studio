'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { analyzeFeedbackAction, type State } from '@/actions/satisfaction';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ThumbsDown, ThumbsUp, TrendingUp } from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Analyze & Save Feedback
    </Button>
  );
}

const initialState: State = {
  message: null,
  errors: {},
  data: null,
};

export function AnalysisForm() {
  const [state, dispatch] = useFormState(analyzeFeedbackAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const { user } = useUser();

  useEffect(() => {
    if (state.message) {
      if(state.errors || !state.isSuccess) {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      } else if (state.isSuccess) {
         toast({
          title: "Success",
          description: state.message,
        });
      }
    }
    if (state.data) {
        formRef.current?.reset();
    }
  }, [state, toast]);


  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <form action={dispatch} ref={formRef}>
          <input type="hidden" name="userId" value={user?.uid ?? 'anonymous'} />
          <CardHeader>
            <CardTitle>Submit Feedback for Analysis</CardTitle>
            <CardDescription>
              Enter raw employee feedback below. The text must be at least 20 characters long. The analysis will be saved to the database.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="feedback">Employee Feedback Text</Label>
              <Textarea
                id="feedback"
                name="feedback"
                placeholder="e.g., 'I'm happy with the recent changes to our workflow, but I feel like there could be more opportunities for professional development...'"
                rows={8}
                aria-describedby="feedback-error"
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

      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>
            The sentiment and key improvement areas will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {state.data ? (
                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                           {state.data.sentiment?.toLowerCase() === 'positive' && <ThumbsUp className="h-5 w-5 text-green-500" />}
                           {state.data.sentiment?.toLowerCase() === 'negative' && <ThumbsDown className="h-5 w-5 text-red-500" />}
                           Sentiment
                        </h3>
                        <p className="capitalize rounded-full bg-muted px-3 py-1 inline-block mt-1 text-sm">{state.data.sentiment}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            Key Areas for Improvement
                        </h3>
                        <p className="mt-1 text-sm text-foreground/80">{state.data.keyAreasForImprovement}</p>
                    </div>
                </div>
            ) : (
                 <div className="flex items-center justify-center h-48 rounded-lg border-2 border-dashed bg-muted/50">
                    <p className="text-sm text-muted-foreground">Waiting for feedback submission...</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
