import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminJobCategoriesPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-6">Job Categories</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Job Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is currently a placeholder for managing job categories. Content will be added soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
