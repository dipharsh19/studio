
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserRole, type MockUser } from '@/lib/types';
import { headers } from 'next/headers';
import Link from 'next/link';
import type { ReactNode } from 'react';

// In a real app, this would fetch the user session from your auth provider and database.
// For this example, we'll mock it based on a search parameter to demonstrate the layout structure.
async function getMockUser(): Promise<MockUser> {
  const headersList = headers();
  const searchParams = new URLSearchParams(headersList.get('x-search') || '');
  const role = (searchParams.get('role') as UserRole) || ('employee' as const);

  if (role === 'admin') {
    // This layout is for employees, but as a fallback, provide admin data
     return {
      id: '1',
      isLoggedIn: true,
      role: 'admin' as const,
      name: 'John Smith',
      email: 'john.smith@empulse.com',
      avatarUrl: 'https://picsum.photos/seed/admin/100/100',
    };
  }

  return {
    id: 'EMP003',
    isLoggedIn: true,
    role: 'employee' as const,
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    avatarUrl: 'https://picsum.photos/seed/emp3/100/100',
    details: {
      role: 'UI/UX Designer',
      department: 'Design',
      status: 'On Leave',
      employmentType: 'Contract',
      hireDate: '2023-01-10',
    }
  };
}


export default async function EmployeeLayout({
  children,
}: {
  children: ReactNode;
}) {
    const user = await getMockUser();
    
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
       <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-6">
           <div className="flex items-center gap-2 font-headline text-xl font-bold text-primary">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4 14a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1" /><path d="M2 20h20" /><path d="M14 14v-4a2 2 0 1 0-4 0v4" /><path d="M12 20v-6" /></svg>
                EmPulse
            </div>
            <div className="ml-auto">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                    variant="ghost"
                    className="flex items-center gap-3"
                    >
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                     <div className="text-left hidden sm:block">
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link href="/employee/profile">Profile</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/employee/satisfaction">Satisfaction Survey</Link></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild><Link href="/login">Logout</Link></DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            </div>
       </header>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
