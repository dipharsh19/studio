
'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, Building2, Calendar, Mail, User, Phone, Edit, Star, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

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
    location: 'Remote',
    bio: "Creative UI/UX Designer with a passion for crafting beautiful and intuitive digital experiences. Specializing in user-centered design principles and interactive prototyping. Currently exploring new design trends and enjoying a bit of time off to recharge.",
    skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research", "Wireframing"],
    manager: {
        name: 'Bob Williams',
        role: 'Product Manager'
    }
};

type DetailProps = {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
    className?: string;
}

function ProfileDetail({ icon: Icon, label, value, className }: DetailProps) {
    return (
        <div className={cn("flex items-start gap-4", className)}>
            <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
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

export default function EmployeeProfilePage() {
    return (
        <div className="space-y-8">
            {/* Profile Header */}
            <Card className="overflow-hidden">
                <div className="bg-muted/30 h-24" />
                <CardContent className="flex flex-col sm:flex-row items-center sm:items-end gap-4 p-6 pt-0 -mt-12">
                     <Avatar className="h-28 w-28 border-4 border-background bg-background shadow-lg">
                        <AvatarImage src={employeeData.avatar} alt={employeeData.name} />
                        <AvatarFallback>{employeeData.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow text-center sm:text-left">
                        <h1 className="text-3xl font-bold font-headline">{employeeData.name}</h1>
                        <p className="text-muted-foreground">{employeeData.role}</p>
                    </div>
                    <Button>
                        <Edit className="mr-2 h-4 w-4" /> Edit Profile
                    </Button>
                </CardContent>
            </Card>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-8">
                    {/* About Me Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>About Me</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground leading-relaxed">{employeeData.bio}</p>
                        </CardContent>
                    </Card>

                    {/* Skills Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Skills</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                            {employeeData.skills.map(skill => (
                                <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                
                <div className="lg:col-span-1 space-y-8">
                    {/* Job Details Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Job Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <ProfileDetail icon={Building2} label="Department" value={employeeData.department} />
                            <ProfileDetail 
                                icon={User} 
                                label="Employment Type" 
                                value={<Badge variant={employeeData.employmentType === 'Full-time' ? 'default' : 'secondary'}>{employeeData.employmentType}</Badge>} 
                            />
                            <ProfileDetail icon={Calendar} label="Hire Date" value={employeeData.hireDate} />
                             <ProfileDetail icon={Briefcase} label="Manager" value={`${employeeData.manager.name} (${employeeData.manager.role})`} />
                        </CardContent>
                    </Card>

                     {/* Contact Info Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </Header>
                        <CardContent className="space-y-5">
                            <ProfileDetail icon={Mail} label="Email" value={<a href={`mailto:${employeeData.email}`} className="hover:underline">{employeeData.email}</a>} />
                            <ProfileDetail icon={Phone} label="Phone" value={employeeData.phone} />
                            <ProfileDetail icon={MapPin} label="Location" value={employeeData.location} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
