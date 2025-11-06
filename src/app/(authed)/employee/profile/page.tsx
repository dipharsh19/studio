
'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useSidebar } from "@/components/ui/sidebar";
import { Briefcase, Building2, Calendar, Mail, User } from "lucide-react";
import type { MockUser } from "@/lib/types";

// In a real app this data would be fetched for the logged in user
const employeeData = {
    id: 'EMP003',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    avatar: 'https://picsum.photos/seed/emp3/100/100',
    role: 'UI/UX Designer',
    department: 'Design',
    status: 'On Leave',
    employmentType: 'Contract',
    hireDate: '2023-01-10',
};

type DetailProps = {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
}

function ProfileDetail({ icon: Icon, label, value }: DetailProps) {
    return (
        <div className="flex items-start gap-4">
            <Icon className="h-6 w-6 text-muted-foreground mt-1" />
            <div>
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <p className="text-base font-semibold">{value}</p>
            </div>
        </div>
    );
}

export default function EmployeeProfilePage() {

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">
          Your personal and employment details.
        </p>
      </div>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 border-4 border-primary/20">
                    <AvatarImage src={employeeData.avatar} alt={employeeData.name} />
                    <AvatarFallback>{employeeData.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-3xl">{employeeData.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                        <Mail className="h-4 w-4" /> {employeeData.email}
                    </CardDescription>
                </div>
                 <Badge variant={employeeData.status === 'Active' ? 'outline' : 'destructive'} className={`ml-auto ${employeeData.status === 'Active' ? 'border-green-500 text-green-500' : ''}`}>
                    {employeeData.status}
                </Badge>
            </div>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
                <ProfileDetail icon={Briefcase} label="Role" value={employeeData.role} />
                <ProfileDetail icon={Building2} label="Department" value={employeeData.department} />
                <ProfileDetail 
                    icon={User} 
                    label="Employment Type" 
                    value={<Badge variant={employeeData.employmentType === 'Full-time' ? 'default' : 'secondary'}>{employeeData.employmentType}</Badge>} 
                />
                <ProfileDetail icon={Calendar} label="Hire Date" value={employeeData.hireDate} />
                 <ProfileDetail icon={User} label="Employee ID" value={employeeData.id} />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
