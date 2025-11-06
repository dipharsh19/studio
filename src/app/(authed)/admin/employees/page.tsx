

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

const initialEmployees = [
  {
    id: 'EMP001',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    avatar: 'https://picsum.photos/seed/emp1/40/40',
    role: 'Sr. Software Engineer',
    department: 'Engineering',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-03-15',
  },
  {
    id: 'EMP002',
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    avatar: 'https://picsum.photos/seed/emp2/40/40',
    role: 'Product Manager',
    department: 'Product',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2021-08-20',
  },
  {
    id: 'EMP003',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    avatar: 'https://picsum.photos/seed/emp3/40/40',
    role: 'UI/UX Designer',
    department: 'Design',
    status: 'On Leave',
    employmentType: 'Contract',
    hireDate: '2023-01-10',
  },
  {
    id: 'EMP004',
    name: 'Diana Miller',
    email: 'diana.m@example.com',
    avatar: 'https://picsum.photos/seed/emp4/40/40',
    role: 'Marketing Specialist',
    department: 'Marketing',
    status: 'Active',
    employmentType: 'Part-time',
    hireDate: '2023-09-01',
  },
  {
    id: 'EMP005',
    name: 'Ethan Davis',
    email: 'ethan.d@example.com',
    avatar: 'https://picsum.photos/seed/emp5/40/40',
    role: 'HR Coordinator',
    department: 'Human Resources',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2022-11-05',
  },
   {
    id: 'EMP006',
    name: 'AJ Lee',
    email: 'aj.lee@example.com',
    avatar: 'https://picsum.photos/seed/emp6/40/40',
    role: 'Jr. Software Engineer',
    department: 'Engineering',
    status: 'Active',
    employmentType: 'Full-time',
    hireDate: '2023-08-15',
  },
];

type EmploymentType = 'Full-time' | 'Part-time' | 'Contract';

export default function AdminEmployeesPage() {
  const searchParams = useSearchParams();
  const departmentQuery = searchParams.get('department');

  const [employees, setEmployees] = React.useState(initialEmployees);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filters, setFilters] = React.useState<Set<EmploymentType>>(new Set(['Full-time', 'Part-time', 'Contract']));
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);

  React.useEffect(() => {
    if (departmentQuery) {
      setSearchQuery(departmentQuery);
    }
  }, [departmentQuery]);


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

  const filteredEmployees = employees
    .filter(employee => {
      const searchLower = searchQuery.toLowerCase();
      if (departmentQuery && employee.department.toLowerCase() !== departmentQuery.toLowerCase()) {
        if (!employee.name.toLowerCase().includes(searchLower) && !employee.email.toLowerCase().includes(searchLower)) {
            return false;
        }
      }
      return (
        employee.name.toLowerCase().includes(searchLower) ||
        employee.email.toLowerCase().includes(searchLower) ||
        employee.department.toLowerCase().includes(searchLower)
      );
    })
    .filter(employee => filters.size === 0 || filters.has(employee.employmentType as EmploymentType));
    
  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Role', 'Department', 'Status', 'Employment Type', 'Hire Date'];
    const rows = filteredEmployees.map(emp => 
        [emp.id, emp.name, emp.email, emp.role, emp.department, emp.status, emp.employmentType, emp.hireDate].join(',')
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
  
  const handleAddEmployee = (newEmployeeData: Omit<typeof initialEmployees[0], 'id' | 'avatar' | 'status'>) => {
    const newEmployee = {
      ...newEmployeeData,
      id: `EMP${String(employees.length + 1).padStart(3, '0')}`,
      avatar: `https://picsum.photos/seed/emp${employees.length + 1}/40/40`,
      status: 'Active',
    };
    setEmployees(prev => [...prev, newEmployee]);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold">Employees</h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={exportToCSV}>
                <FileDown className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button size="sm" onClick={() => setIsAddDialogOpen(true)}>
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
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={employee.avatar} alt={employee.name} />
                      <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-0.5">
                      <div className="font-medium">{employee.name}</div>
                      <div className="text-sm text-muted-foreground hidden sm:inline">{employee.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{employee.department}</TableCell>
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
      />
    </div>
  );
}
