import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Building2, UserCheck, BarChart } from "lucide-react";
import EmployeesByDeptChart from "@/components/charts/EmployeesByDeptChart";
import EmploymentTypeChart from "@/components/charts/EmploymentTypeChart";
import { Button } from "@/components/ui/button";

const kpiData = [
  { title: "Total Employees", value: "142", icon: Users, change: "+5 this month" },
  { title: "Active Employees", value: "138", icon: UserCheck, change: "97.2%" },
  { title: "Departments", value: "12", icon: Building2, change: "+1 new" },
  { title: "Avg. Satisfaction", value: "4.2/5", icon: BarChart, change: "Stable" },
];

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-2">
            <Button>Add Employee</Button>
            <Button variant="secondary">Add Department</Button>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Employees by Department</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <EmployeesByDeptChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Employment Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <EmploymentTypeChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
