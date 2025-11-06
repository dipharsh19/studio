
'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, Building2, Calendar, Mail, User, Phone, Edit } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

// In a real app this data would be fetched for the logged in user
const employeeData = {
    id: 'EMP003',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://picsum.photos/seed/emp3/128/128',
    role: 'UI/UX Designer',
    department: 'Design',
    status: 'On Leave',
    employmentType: 'Contract',
    hireDate: 'January 10, 2023',
    bio: "Creative UI/UX Designer with a passion for crafting beautiful and intuitive digital experiences. Currently exploring new design trends and enjoying a bit of time off to recharge."
};

type DetailProps = {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
}

function ProfileDetail({ icon: Icon, label, value }: DetailProps) {
    return (
        <div className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-muted-foreground" />
            <div className="grid gap-0.5">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <p className="text-sm font-semibold text-foreground">{value}</p>
            </div>
        </div>
    );
}

export default function EmployeeProfilePage() {
    const { setOpen } = useSidebar();

    return (
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            <Card className="md:col-span-1 lg:col-span-1">
                <CardContent className="pt-6 text-center">
                    <Avatar className="h-32 w-32 mx-auto mb-4 border-4 border-primary/20 shadow-lg">
                        <AvatarImage src={employeeData.avatar} alt={employeeData.name} />
                        <AvatarFallback>{employeeData.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl font-bold">{employeeData.name}</CardTitle>
                    <CardDescription>{employeeData.role}</CardDescription>
                    <div className="mt-2">
                        <Badge variant={employeeData.status === 'Active' ? 'outline' : 'destructive'} className={employeeData.status === 'Active' ? 'border-green-500 text-green-500' : ''}>
                            {employeeData.status}
                        </Badge>
                    </div>
                </CardContent>
                <CardFooter className="flex-col items-start gap-4">
                     <Button className="w-full">
                        <Edit className="mr-2 h-4 w-4" /> Edit Profile
                    </Button>
                </CardFooter>
            </Card>

            <Card className="md:col-span-2 lg:col-span-3">
                <CardHeader>
                    <CardTitle>About Me</CardTitle>
                    <CardDescription>{employeeData.bio}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                        <ProfileDetail icon={Mail} label="Email" value={employeeData.email} />
                        <ProfileDetail icon={Phone} label="Phone" value={employeeData.phone} />
                        <ProfileDetail icon={Building2} label="Department" value={employeeData.department} />
                         <ProfileDetail 
                            icon={User} 
                            label="Employment Type" 
                            value={<Badge variant={employeeData.employmentType === 'Full-time' ? 'default' : 'secondary'}>{employeeData.employmentType}</Badge>} 
                        />
                        <ProfileDetail icon={Calendar} label="Hire Date" value={employeeData.hireDate} />
                        <ProfileDetail icon={Briefcase} label="Employee ID" value={employeeData.id} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
