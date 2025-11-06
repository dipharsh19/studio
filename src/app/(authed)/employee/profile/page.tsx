
'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgeCheck, Briefcase, Calendar, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils"; // make sure this exists; shadcn's default utils exports cn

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
};

const employee: Employee = {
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
    "Creative UI/UX Designer with a passion for crafting beautiful and intuitive experiences.",
  skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research"],
  manager: { name: "Bob Williams", role: "Product Manager" },
  department: "Design",
  jobCategory: "UI/UX",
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
    <div className={cn("flex items-start gap-4", className)}>
      <div className="flex-shrink-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="grid gap-0.5">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <div className="text-sm text-muted-foreground">{value}</div>
      </div>
    </div>
  );
}

// -------------------- page --------------------

export default function EmployeeProfilePage() {
  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        <div className="bg-muted/30 h-24" />
        <CardContent className="p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold">
                {employee.firstName} {employee.lastName}
              </h1>
              <p className="text-sm text-muted-foreground">
                {employee.department} • {employee.jobCategory}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-primary" />
              <span className="text-sm">{employee.status}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Details grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ProfileDetail icon={Mail} label="Email" value={employee.email} />
            <ProfileDetail icon={Phone} label="Phone" value={employee.phone ?? "—"} />
            <ProfileDetail icon={MapPin} label="Location" value={employee.location} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Employment</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ProfileDetail
              icon={Briefcase}
              label="Employment Type"
              value={employee.employmentType}
            />
            <ProfileDetail
              icon={Calendar}
              label="Hire Date"
              value={new Date(employee.hireDate).toLocaleDateString()}
            />
            <ProfileDetail
              icon={Briefcase}
              label="Manager"
              value={`${employee.manager?.name}${employee.manager?.role ? ` • ${employee.manager.role}` : ""}`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
