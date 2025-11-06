export type UserRole = 'admin' | 'employee';

export type MockUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  isLoggedIn: boolean;
  details?: {
    role: string;
    department: string;
    status: string;
    employmentType: string;
    hireDate: string;
  }
};
