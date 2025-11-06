'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Building2, UserCheck, BarChart } from "lucide-react";
import EmployeesByDeptChart from "@/components/charts/EmployeesByDeptChart";
import EmploymentTypeChart from "@/components/charts/EmploymentTypeChart";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/firebase/firestore/use-collection";
import type { Department, Employee } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useRouter } from "next/navigation";


export default function AdminDashboardPage() {
  const router = useRouter();
  const { data: employees, loading: loadingEmployees } = useCollection<Employee>('users');
  const { data: departments, loading: loadingDepartments } = useCollection<Department>('departments');

  const isLoading = loadingEmployees || loadingDepartments;

  const totalEmployees = employees?.length || 0;
  const activeEmployees = employees?.filter(e => e.status === 'Active').length || 0;
  const activePercentage = totalEmployees > 0 ? ((activeEmployees / totalEmployees) * 100).toFixed(1) + '%' : 'N/A';
  const totalDepartments = departments?.length || 0;

  const kpiData = [
    { title: "Total Employees", value: totalEmployees, icon: Users, change: "+5 this month", loading: isLoading },
    { title: "Active Employees", value: activeEmployees, icon: UserCheck, change: activePercentage, loading: isLoading },
    { title: "Departments", value: totalDepartments, icon: Building2, change: "+1 new", loading: isLoading },
    { title: "Avg. Satisfaction", value: "4.2/5", icon: BarChart, change: "Stable", loading: false }, // This is still static
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-2">
            <Button onClick={() => router.push('/admin/employees')}>Add Employee</Button>
            <Button variant="secondary" onClick={() => router.push('/admin/departments')}>Add Department</Button>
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
                {kpi.loading ? (
                    <>
                        <Skeleton className="h-7 w-1/2" />
                        <Skeleton className="h-3 w-1/3 mt-1" />
                    </>
                ) : (
                    <>
                        <div className="text-2xl font-bold">{kpi.value}</div>
                        <p className="text-xs text-muted-foreground">{kpi.change}</p>
                    </>
                )}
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
             {isLoading ? (
                <div className="flex items-center justify-center min-h-[300px]">
                    <Skeleton className="h-full w-full" />
                </div>
             ) : (
                <EmployeesByDeptChart employees={employees || []} departments={departments || []} />
             )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Employment Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="flex items-center justify-center min-h-[300px]">
                    <Skeleton className="h-full w-full" />
                </div>
            ) : (
                <EmploymentTypeChart employees={employees || []} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
