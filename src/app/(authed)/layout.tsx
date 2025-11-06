
import type { ReactNode } from 'react';
import type { MockUser, UserRole } from '@/lib/types';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import { SidebarTrigger } from '@/components/ui/sidebar';


async function getMockUser(): Promise<MockUser> {
  const headersList = headers();
  const searchParams = new URLSearchParams(headersList.get('x-search') || '');
  const role = (searchParams.get('role') as UserRole) || ('admin' as const);

  if (role === 'employee') {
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

  return {
    id: '1',
    isLoggedIn: true,
    role: 'admin' as const,
    name: 'John Smith',
    email: 'john.smith@empulse.com',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  };
}


// This is the layout for the Employee view, without the main sidebar.
function EmployeeOnlyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-30">
        <div className="flex items-center gap-2 font-headline text-xl font-bold text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M4 14a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1" /><path d="M2 20h20" /><path d="M14 14v-4a2 2 0 1 0-4 0v4" /><path d="M12 20v-6" /></svg>
          EmPulse
        </div>
      </header>
      <main className="flex-1 overflow-auto p-4 md:p-6">
        {children}
      </main>
    </div>
  );
}


export default async function AuthedLayout({ children }: { children: ReactNode }) {
  const user = await getMockUser();

  if (!user.isLoggedIn) {
     redirect('/login');
  }

  // Conditionally render the layout based on the user's role.
  if (user.role === 'employee') {
    return <EmployeeOnlyLayout>{children}</EmployeeOnlyLayout>;
  }

  // Admin users get the full AppLayout with the sidebar.
  return (
    <AppLayout user={user}>
      {children}
    </AppLayout>
  );
}

