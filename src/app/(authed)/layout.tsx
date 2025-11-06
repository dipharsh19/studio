import AppLayout from '@/components/AppLayout';
import type { ReactNode } from 'react';
import type { MockUser } from '@/lib/types';

// In a real app, this would fetch the user session and role from your auth provider and database.
// For this example, we'll mock it to demonstrate the layout structure.
async function getMockUser(): Promise<MockUser> {
  return {
    id: '1',
    isLoggedIn: true,
    role: 'admin' as const, // Change to 'employee' to see the other view
    name: 'Admin User',
    email: 'admin@empulse.com',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  };
}

export default async function AuthedLayout({ children }: { children: ReactNode }) {
  const user = await getMockUser();

  // In a real app, you'd redirect if not logged in.
  // This would typically be handled by middleware.ts.
  if (!user.isLoggedIn) {
    // redirect('/login'); // Example of a redirect
    return null;
  }

  return (
    <AppLayout user={user}>
      {children}
    </AppLayout>
  );
}
