import { AnalysisForm } from "@/components/satisfaction/AnalysisForm";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SatisfactionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">Employee Satisfaction Analysis</h1>
        <p className="text-muted-foreground">
          Use our GenAI tool to analyze employee feedback and gain valuable insights.
        </p>
      </div>
      <AnalysisForm />
    </div>
  );
}
