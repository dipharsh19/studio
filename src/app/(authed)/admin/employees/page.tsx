import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminEmployeesPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-6">Employees</h1>
      <Card>
        <CardHeader>
          <CardTitle>Manage Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page is currently a placeholder for managing employees. Content will be added soon.</p>
        </CardContent>
      </Card>
    </div>
  );
}
