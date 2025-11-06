import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminActivityLogPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-6">Activity Log</h1>
      <Card>
        <CardHeader>
          <CardTitle>Recent System Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is currently a placeholder for viewing the activity log. Content will be added soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
