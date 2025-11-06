'use client';
import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Briefcase, Calendar, Mail, MapPin, Pencil, Phone, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditProfileDialog } from '@/components/employees/EditProfileDialog';

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  status: "Active" | "On Leave" | "Inactive";
  employmentType: "Full-time" | "Part-time" | "Contract" | "Intern";
  hireDate: string;
  location: string;
  bio?: string;
  skills?: string[];
  manager?: { name: string; role?: string };
  department?: string;
  jobCategory?: string;
  avatarUrl: string;
};

const initialEmployee: Employee = {
  id: 101,
  firstName: "Charlie",
  lastName: "Nguyen",
  email: "charlie.nguyen@example.com",
  phone: "+1 (555) 123-4567",
  status: "On Leave",
  employmentType: "Contract",
  hireDate: "2023-01-10",
  location: "Remote",
  bio:
    "Creative UI/UX Designer with a passion for crafting beautiful and intuitive experiences. Specialized in user-centric design methodologies and interactive prototyping.",
  skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research", "Wireframing"],
  manager: { name: "Bob Williams", role: "Product Manager" },
  department: "Design",
  jobCategory: "UI/UX Designer",
  avatarUrl: "https://picsum.photos/seed/emp3/200/200"
};

// -------------------- small detail item --------------------

type DetailProps = {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  className?: string;
};

function ProfileDetail({ icon: Icon, label, value, className }: DetailProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div className="grid gap-0.5">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="text-sm text-foreground font-semibold">{value}</div>
      </div>
    </div>
  );
}

// -------------------- page --------------------

export default function EmployeeProfilePage() {
  const [employee, setEmployee] = React.useState(initialEmployee);
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);

  const handleProfileUpdate = (updatedData: Partial<Employee>) => {
    setEmployee(prev => ({ ...prev, ...updatedData }));
  };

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
            <Avatar className="w-24 h-24 mb-4 border-4 border-background shadow-md">
                <AvatarImage src={employee.avatarUrl} alt={`${employee.firstName} ${employee.lastName}`} />
                <AvatarFallback>{employee.firstName[0]}{employee.lastName[0]}</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{employee.firstName} {employee.lastName}</h1>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditDialogOpen(true)}>
                <Pencil className="h-4 w-4"/>
                <span className="sr-only">Edit Profile</span>
              </Button>
            </div>
            <p className="text-muted-foreground">{employee.jobCategory}</p>
             <Badge 
                variant={statusBadgeVariant[employee.status] || 'default'} 
                className={cn("mt-2", statusColorClass[employee.status])}
            >
                {employee.status}
            </Badge>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{employee.bio}</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
                {employee.skills?.map(skill => (
                    <Badge key={skill} variant="secondary" className="font-normal">{skill}</Badge>
                ))}
            </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>How to get in touch with {employee.firstName}.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <ProfileDetail icon={Mail} label="Email" value={employee.email} />
            <ProfileDetail icon={Phone} label="Phone" value={employee.phone ?? "—"} />
            <ProfileDetail icon={MapPin} label="Location" value={employee.location} />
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
              value={employee.department}
            />
            <ProfileDetail
              icon={Briefcase}
              label="Employment Type"
              value={employee.employmentType}
            />
            <ProfileDetail
              icon={Calendar}
              label="Hire Date"
              value={new Date(employee.hireDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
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
              value={`${employee.manager?.name}${employee.manager?.role ? ` - ${employee.manager.role}` : ""}`}
            />
          </CardContent>
        </Card>
      </div>

      <EditProfileDialog
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onProfileUpdate={handleProfileUpdate}
        employee={employee}
      />
    </div>
  );
}
