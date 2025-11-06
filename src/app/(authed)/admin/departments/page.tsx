
'use client';

import * as React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  MoreVertical,
  Users,
  PlusCircle,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddDepartmentDialog } from '@/components/departments/AddDepartmentDialog';
import { EditDepartmentDialog } from '@/components/departments/EditDepartmentDialog';
import { DeleteDepartmentDialog } from '@/components/departments/DeleteDepartmentDialog';
import { useRouter } from 'next/navigation';

const initialDepartments = [
  {
    id: 'DEPT01',
    name: 'Engineering',
    head: 'Alice Johnson',
    employeeCount: 12,
    employees: [
      { name: 'EMP 1', avatar: 'https://picsum.photos/seed/e1/40/40' },
      { name: 'EMP 2', avatar: 'https://picsum.photos/seed/e2/40/40' },
      { name: 'EMP 3', avatar: 'https://picsum.photos/seed/e3/40/40' },
      { name: 'EMP 4', avatar: 'https://picsum.photos/seed/e4/40/40' },
    ],
  },
  {
    id: 'DEPT02',
    name: 'Product',
    head: 'Bob Williams',
    employeeCount: 8,
     employees: [
      { name: 'EMP 5', avatar: 'https://picsum.photos/seed/e5/40/40' },
      { name: 'EMP 6', avatar: 'https://picsum.photos/seed/e6/40/40' },
    ],
  },
  {
    id: 'DEPT03',
    name: 'Design',
    head: 'Charlie Brown',
    employeeCount: 5,
     employees: [
      { name: 'EMP 7', avatar: 'https://picsum.photos/seed/e7/40/40' },
      { name: 'EMP 8', avatar: 'https://picsum.photos/seed/e8/40/40' },
      { name: 'EMP 9', avatar: 'https://picsum.photos/seed/e9/40/40' },
    ],
  },
  {
    id: 'DEPT04',
    name: 'Marketing',
    head: 'Diana Miller',
    employeeCount: 10,
    employees: [
      { name: 'EMP 10', avatar: 'https://picsum.photos/seed/e10/40/40' },
    ],
  },
  {
    id: 'DEPT05',
    name: 'Human Resources',
    head: 'Ethan Davis',
    employeeCount: 4,
    employees: [
      { name: 'EMP 11', avatar: 'https://picsum.photos/seed/e11/40/40' },
      { name: 'EMP 12', avatar: 'https://picsum.photos/seed/e12/40/40' },
    ],
  },
];

type Department = typeof initialDepartments[0];


export default function AdminDepartmentsPage() {
    const router = useRouter();
    const [departments, setDepartments] = React.useState(initialDepartments);
    const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [selectedDepartment, setSelectedDepartment] = React.useState<Department | null>(null);

    const handleAddDepartment = (newDepartmentData: { name: string; head: string; }) => {
        const newDepartment = {
            ...newDepartmentData,
            id: `DEPT${String(departments.length + 1).padStart(2, '0')}`,
            employeeCount: 0,
            employees: [],
        };
        setDepartments(prev => [...prev, newDepartment]);
    };
    
    const handleEditClick = (department: Department) => {
        setSelectedDepartment(department);
        setIsEditDialogOpen(true);
    };

    const handleEditDepartment = (editedData: { name: string; head: string; }) => {
        if (!selectedDepartment) return;
        setDepartments(prev => 
            prev.map(dept => 
                dept.id === selectedDepartment.id ? { ...dept, ...editedData } : dept
            )
        );
    };
    
    const handleDeleteClick = (department: Department) => {
        setSelectedDepartment(department);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = () => {
        if (!selectedDepartment) return;
        setDepartments(prev => prev.filter(dept => dept.id !== selectedDepartment.id));
        setIsDeleteDialogOpen(false);
        setSelectedDepartment(null);
    };
    
    const handleViewEmployees = (departmentName: string) => {
        router.push(`/admin/employees?department=${encodeURIComponent(departmentName)}`);
    };

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Departments</h1>
        <Button size="sm" onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Department
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {departments.map((dept) => (
          <Card key={dept.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                    <CardTitle>{dept.name}</CardTitle>
                    <CardDescription>Managed by {dept.head}</CardDescription>
                </div>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditClick(dept)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleViewEmployees(dept.name)}>View Employees</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteClick(dept)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="h-4 w-4 mr-2" />
                <span>{dept.employeeCount} Employees</span>
              </div>
            </CardContent>
            <CardFooter>
                 <div className="flex items-center -space-x-2">
                    {dept.employees.slice(0, 4).map((emp, index) => (
                        <Avatar key={index} className="h-8 w-8 border-2 border-card">
                            <AvatarImage src={emp.avatar} />
                            <AvatarFallback>{emp.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    ))}
                    {dept.employeeCount > 4 && (
                        <Avatar className="h-8 w-8 border-2 border-card">
                            <AvatarFallback>+{dept.employeeCount - 4}</AvatarFallback>
                        </Avatar>
                    )}
                 </div>
            </CardFooter>
          </Card>
        ))}
      </div>
      <AddDepartmentDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onDepartmentAdd={handleAddDepartment}
      />
      {selectedDepartment && (
          <EditDepartmentDialog
            isOpen={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onDepartmentEdit={handleEditDepartment}
            department={selectedDepartment}
          />
      )}
      <DeleteDepartmentDialog
        isOpen={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDeleteConfirm}
        departmentName={selectedDepartment?.name || ''}
      />
    </div>
  );
}
