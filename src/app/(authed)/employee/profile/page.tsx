import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function EmployeeProfilePage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-6">My Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Employee Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where the employee's profile information will be displayed. This page is currently a placeholder.</p>
        </CardContent>
      </Card>
    </div>
  );
}
