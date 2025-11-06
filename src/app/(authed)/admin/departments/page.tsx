import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminDepartmentsPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-6">Departments</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Departments</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is currently a placeholder for managing departments. Content will be added soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
