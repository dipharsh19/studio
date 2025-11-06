'use client';
import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Briefcase, Calendar, Mail, MapPin, Pencil, Phone, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditProfileDialog } from '@/components/employees/EditProfileDialog';
import { useUser } from '@/firebase/auth/use-user';
import { useDoc } from '@/firebase/firestore/use-doc';
import { type Department, type Employee } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { updateEmployee } from '@/lib/actions';


// -------------------- small detail item --------------------

type DetailProps = {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  className?: string;
  loading?: boolean;
};

function ProfileDetail({ icon: Icon, label, value, className, loading }: DetailProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div className="grid gap-0.5">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        {loading ? <Skeleton className="h-5 w-24" /> : <div className="text-sm text-foreground font-semibold">{value}</div>}
      </div>
    </div>
  );
}

// -------------------- page --------------------

export default function EmployeeProfilePage() {
  const { user: authUser, loading: authLoading } = useUser();
  const { data: employee, loading: employeeLoading } = useDoc<Employee>('users', authUser?.uid || '---');
  const { data: manager, loading: managerLoading } = useDoc<Employee>('users', employee?.managerId || '---');
  const { data: department, loading: departmentLoading } = useDoc<Department>('departments', employee?.departmentId || '---');
  
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);

  const handleProfileUpdate = async (updatedData: Partial<Employee>) => {
    if (!authUser?.uid) return;
    await updateEmployee(authUser.uid, updatedData);
  };
  
  const isLoading = authLoading || employeeLoading;

  const statusBadgeVariant = {
    "Active": "outline",
    "On Leave": "secondary",
    "Inactive": "destructive",
  } as const;
  const statusColorClass = {
     "Active": "border-green-500 text-green-500",
    "On Leave": "",
    "Inactive": "",
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      {/* Left Column */}
      <div className="md:col-span-1 space-y-6">
        <Card className="flex flex-col items-center p-6 text-center">
            {isLoading ? (
                <>
                    <Skeleton className="w-24 h-24 rounded-full mb-4" />
                    <Skeleton className="h-7 w-3/4 mb-1" />
                    <Skeleton className="h-4 w-1/2 mb-2" />
                    <Skeleton className="h-6 w-20 rounded-md" />
                </>
            ) : employee && (
                <>
                    <Avatar className="w-24 h-24 mb-4 border-4 border-background shadow-md">
                        <AvatarImage src={employee.avatarUrl} alt={`${employee.firstName} ${employee.lastName}`} />
                        <AvatarFallback>{employee.firstName?.[0]}{employee.lastName?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex items-center gap-2">
                      <h1 className="text-2xl font-bold">{employee.firstName} {employee.lastName}</h1>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditDialogOpen(true)}>
                        <Pencil className="h-4 w-4"/>
                        <span className="sr-only">Edit Profile</span>
                      </Button>
                    </div>
                    <p className="text-muted-foreground">{employee.jobTitle}</p>
                     <Badge 
                        variant={statusBadgeVariant[employee.status] || 'default'} 
                        className={cn("mt-2", statusColorClass[employee.status])}
                    >
                        {employee.status}
                    </Badge>
                </>
            )}
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">{employee?.bio || "No bio available."}</p>
                )}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
                {isLoading ? (
                    <>
                        <Skeleton className="h-6 w-16 rounded-md" />
                        <Skeleton className="h-6 w-20 rounded-md" />
                        <Skeleton className="h-6 w-14 rounded-md" />
                    </>
                ) : employee?.skills && employee.skills.length > 0 ? (
                    employee.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="font-normal">{skill}</Badge>
                    ))
                ) : (
                    <p className="text-xs text-muted-foreground">No skills listed.</p>
                )}
            </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>How to get in touch with {employee?.firstName}.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <ProfileDetail icon={Mail} label="Email" value={employee?.email} loading={isLoading}/>
            <ProfileDetail icon={Phone} label="Phone" value={employee?.phone ?? "—"} loading={isLoading}/>
            <ProfileDetail icon={MapPin} label="Location" value={employee?.location} loading={isLoading}/>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Employment Details</CardTitle>
            <CardDescription>Current role and history.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <ProfileDetail
              icon={Award}
              label="Department"
              value={department?.name}
              loading={isLoading || departmentLoading}
            />
            <ProfileDetail
              icon={Briefcase}
              label="Employment Type"
              value={employee?.employmentType}
              loading={isLoading}
            />
            <ProfileDetail
              icon={Calendar}
              label="Hire Date"
              value={employee?.hireDate ? new Date(employee.hireDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
              loading={isLoading}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reporting Structure</CardTitle>
             <CardDescription>Manager and team information.</CardDescription>
          </CardHeader>
          <CardContent>
             <ProfileDetail
              icon={User}
              label="Manager"
              value={manager ? `${manager.name}${manager.jobTitle ? ` - ${manager.jobTitle}` : ""}` : "N/A"}
              loading={isLoading || managerLoading}
            />
          </CardContent>
        </Card>
      </div>
    
      {employee && (
        <EditProfileDialog
          isOpen={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          onProfileUpdate={handleProfileUpdate}
          employee={employee}
        />
      )}
    </div>
  );
}
