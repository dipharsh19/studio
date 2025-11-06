
import AppLayout from '@/components/AppLayout';
import type { ReactNode } from 'react';
import type { MockUser, UserRole } from '@/lib/types';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

// In a real app, this would fetch the user session from your auth provider and database.
// For this example, we'll mock it based on a search parameter to demonstrate the layout structure.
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


export default async function AuthedLayout({ children }: { children: ReactNode }) {
  const user = await getMockUser();

  // In a real app, you'd redirect if not logged in.
  // This would typically be handled by middleware.ts.
  if (!user.isLoggedIn) {
     redirect('/login');
  }

  // If the user is an employee, render their specific layout directly, without the admin sidebar.
  // The children here will be the employee pages, already wrapped by `src/app/(authed)/employee/layout.tsx`.
  if (user.role === 'employee') {
    return <>{children}</>;
  }

  // If the user is an admin, wrap the pages in the AppLayout which contains the sidebar.
  return (
    <AppLayout user={user}>
      {children}
    </AppLayout>
  );
}
