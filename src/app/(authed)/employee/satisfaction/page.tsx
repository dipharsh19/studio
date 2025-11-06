import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EmployeeSatisfactionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Employee Satisfaction Survey</h1>
        <p className="text-muted-foreground">
          Your feedback is important to us. Please take a moment to complete the survey.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Company-Wide Survey</CardTitle>
          <CardDescription>This survey is anonymous.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is where the employee satisfaction survey form will be displayed. This page is currently a placeholder.</p>
          <Button className="mt-4">Start Survey</Button>
        </CardContent>
      </Card>
    </div>
  );
}
