
'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, FileDown, ListFilter, PlusCircle, Search } from 'lucide-react';
import { AddEmployeeDialog } from '@/components/employees/AddEmployeeDialog';
import { useCollection } from '@/firebase/firestore/use-collection';
import type { Department, Employee } from '@/lib/types';
import { addEmployee } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Intern';


export default function AdminEmployeesPage() {
  const searchParams = useSearchParams();
  const departmentQuery = searchParams.get('department');
  
  const { data: employees, loading: loadingEmployees } = useCollection<Employee>('users');
  const { data: departments, loading: loadingDepartments } = useCollection<Department>('departments');


  const [searchQuery, setSearchQuery] = React.useState('');
  const [filters, setFilters] = React.useState<Set<EmploymentType>>(new Set(['Full-time', 'Part-time', 'Contract', 'Intern']));
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);

  React.useEffect(() => {
    if (departmentQuery) {
        const department = departments?.find(d => d.name === departmentQuery);
        if(department) {
            setSearchQuery(department.name);
        }
    }
  }, [departmentQuery, departments]);


  const handleFilterChange = (type: EmploymentType, checked: boolean) => {
    setFilters(prev => {
      const newFilters = new Set(prev);
      if (checked) {
        newFilters.add(type);
      } else {
        newFilters.delete(type);
      }
      return newFilters;
    });
  };
  
  const getDepartmentName = (departmentId: string | undefined) => {
      if (!departmentId || !departments) return 'N/A';
      return departments.find(d => d.id === departmentId)?.name || 'N/A';
  }

  const filteredEmployees = employees
    ?.filter(employee => {
      const searchLower = searchQuery.toLowerCase();
      const departmentName = getDepartmentName(employee.departmentId)?.toLowerCase() || '';

      return (
        employee.name.toLowerCase().includes(searchLower) ||
        employee.email.toLowerCase().includes(searchLower) ||
        departmentName.includes(searchLower)
      );
    })
    .filter(employee => filters.size === 0 || filters.has(employee.employmentType as EmploymentType));
    
  const exportToCSV = () => {
    if (!filteredEmployees) return;
    const headers = ['ID', 'Name', 'Email', 'Role', 'Department', 'Status', 'Employment Type', 'Hire Date'];
    const rows = filteredEmployees.map(emp => 
        [emp.id, emp.name, emp.email, emp.jobTitle, getDepartmentName(emp.departmentId), emp.status, emp.employmentType, emp.hireDate].join(',')
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "employees.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleAddEmployee = async (newEmployeeData: Omit<Employee, 'id' | 'avatarUrl' | 'role' | 'name' | 'firstName' | 'lastName'> & { name: string }) => {
    const [firstName, ...lastNameParts] = newEmployeeData.name.split(' ');
    const lastName = lastNameParts.join(' ');

    const newEmployee: Omit<Employee, 'id'> = {
        ...newEmployeeData,
        firstName,
        lastName,
        name: newEmployeeData.name,
        role: 'employee',
        status: 'Active',
        avatarUrl: `https://picsum.photos/seed/emp${(employees?.length || 0) + 1}/40/40`,
    }
    await addEmployee(newEmployee);
  };

  const isLoading = loadingEmployees || loadingDepartments;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Employees</h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={exportToCSV} disabled={isLoading}>
                <FileDown className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button size="sm" onClick={() => setIsAddDialogOpen(true)} disabled={isLoading}>
                <PlusCircle className="h-4 w-4 mr-2" />
                Add Employee
            </Button>
        </div>
      </div>

      <div className="border rounded-lg w-full">
         <div className="flex items-center p-4 gap-2">
            <div className="relative w-full">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="search" 
                  placeholder="Search employees by name, email, department..." 
                  className="pl-8 w-full sm:w-[400px]" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-9 gap-1 ml-auto">
                        <ListFilter className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Filter</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by type</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem 
                        checked={filters.has('Full-time')}
                        onCheckedChange={(checked) => handleFilterChange('Full-time', !!checked)}
                    >
                        Full-time
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem
                        checked={filters.has('Part-time')}
                        onCheckedChange={(checked) => handleFilterChange('Part-time', !!checked)}
                    >
                        Part-time
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem
                        checked={filters.has('Contract')}
                        onCheckedChange={(checked) => handleFilterChange('Contract', !!checked)}
                    >
                        Contract
                    </DropdownMenuCheckboxItem>
                     <DropdownMenuCheckboxItem
                        checked={filters.has('Intern')}
                        onCheckedChange={(checked) => handleFilterChange('Intern', !!checked)}
                    >
                        Intern
                    </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead className="hidden md:table-cell">Department</TableHead>
              <TableHead className="hidden md:table-cell">Type</TableHead>
              <TableHead className="hidden lg:table-cell">Hire Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className="grid gap-1">
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-3 w-32" />
                                </div>
                            </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                        <TableCell className="hidden md:table-cell"><Skeleton className="h-6 w-24 rounded-md" /></TableCell>
                        <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-20 rounded-md" /></TableCell>
                        <TableCell><MoreHorizontal className="h-4 w-4" /></TableCell>
                    </TableRow>
                ))
            ) : filteredEmployees && filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={employee.avatarUrl} alt={employee.name} />
                      <AvatarFallback>{employee.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-0.5">
                      <div className="font-medium">{employee.name}</div>
                      <div className="text-sm text-muted-foreground hidden sm:inline">{employee.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{getDepartmentName(employee.departmentId)}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge variant={employee.employmentType === 'Full-time' ? 'default' : 'secondary'}>
                    {employee.employmentType}
                  </Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell">{employee.hireDate}</TableCell>
                 <TableCell>
                  <Badge variant={employee.status === 'Active' ? 'outline' : 'destructive'} className={employee.status === 'Active' ? 'border-green-500 text-green-500' : ''}>
                    {employee.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <AddEmployeeDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onEmployeeAdd={handleAddEmployee}
        departments={departments || []}
      />
    </div>
  );
}

    