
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
import type { Department, Employee } from '@/lib/types';
import { useCollection } from '@/firebase/firestore/use-collection';
import { addDepartment, updateDepartment, deleteDepartment as deleteDepartmentAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';


export default function AdminDepartmentsPage() {
    const router = useRouter();
    const { data: departments, loading: loadingDepartments } = useCollection<Department>('departments');
    const { data: employees, loading: loadingEmployees } = useCollection<Employee>('users');
    
    const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
    const [selectedDepartment, setSelectedDepartment] = React.useState<Department | null>(null);

    const handleAddDepartment = async (newDepartmentData: { name: string; headId: string; }) => {
        await addDepartment(newDepartmentData);
    };
    
    const handleEditClick = (department: Department) => {
        setSelectedDepartment(department);
        setIsEditDialogOpen(true);
    };

    const handleEditDepartment = async (editedData: { name: string; headId: string; }) => {
        if (!selectedDepartment) return;
        await updateDepartment(selectedDepartment.id, editedData);
    };
    
    const handleDeleteClick = (department: Department) => {
        setSelectedDepartment(department);
        setIsDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedDepartment) return;
        await deleteDepartmentAction(selectedDepartment.id);
        setIsDeleteDialogOpen(false);
        setSelectedDepartment(null);
    };
    
    const handleViewEmployees = (departmentName: string) => {
        router.push(`/admin/employees?department=${encodeURIComponent(departmentName)}`);
    };

    const getDepartmentHeadName = (headId: string) => {
        return employees?.find(emp => emp.id === headId)?.name || 'N/A';
    };

    const getDepartmentEmployees = (departmentId: string) => {
        return employees?.filter(emp => emp.departmentId === departmentId) || [];
    };
    
    const isLoading = loadingDepartments || loadingEmployees;

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Departments</h1>
        <Button size="sm" onClick={() => setIsAddDialogOpen(true)} disabled={isLoading}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Department
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <Card key={i}>
                <CardHeader>
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-4 w-1/3" />
                </CardContent>
                <CardFooter>
                    <div className="flex -space-x-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-8 w-8 rounded-full" />
                    </div>
                </CardFooter>
            </Card>
          ))
        ) : (
          departments?.map((dept) => {
            const departmentEmployees = getDepartmentEmployees(dept.id);
            return (
              <Card key={dept.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                        <CardTitle>{dept.name}</CardTitle>
                        <CardDescription>Managed by {getDepartmentHeadName(dept.headId)}</CardDescription>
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
                    <span>{departmentEmployees.length} Employees</span>
                  </div>
                </CardContent>
                <CardFooter>
                    <div className="flex items-center -space-x-2">
                        {departmentEmployees.slice(0, 4).map((emp, index) => (
                            <Avatar key={index} className="h-8 w-8 border-2 border-card">
                                <AvatarImage src={emp.avatarUrl} />
                                <AvatarFallback>{emp.name?.charAt(0)}</AvatarFallback>
                            </Avatar>
                        ))}
                        {departmentEmployees.length > 4 && (
                            <Avatar className="h-8 w-8 border-2 border-card">
                                <AvatarFallback>+{departmentEmployees.length - 4}</AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                </CardFooter>
              </Card>
            )
          })
        )}
      </div>
      <AddDepartmentDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onDepartmentAdd={handleAddDepartment}
        employees={employees || []}
      />
      {selectedDepartment && (
          <EditDepartmentDialog
            isOpen={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onDepartmentEdit={handleEditDepartment}
            department={selectedDepartment}
            employees={employees || []}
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

    