import { type LucideIcon } from "lucide-react";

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


// Firestore Data Types

export type Employee = {
  id: string; // Corresponds to Firebase Auth UID
  firstName: string;
  lastName: string;
  name: string; // firstName + " " + lastName
  email: string;
  phone?: string;
  avatarUrl: string;
  status: "Active" | "On Leave" | "Inactive";
  employmentType: "Full-time" | "Part-time" | "Contract" | "Intern";
  hireDate: string; // ISO 8601 format
  location: string;
  bio?: string;
  skills?: string[];
  managerId?: string;
  departmentId?: string;
  jobCategoryId?: string;
  role: UserRole; // 'admin' or 'employee'
  jobTitle: string;
};


export type Department = {
  id: string;
  name: string;
  headId: string; // Employee ID of the department head
};

export type JobCategory = {
  id: string;
  name: string;
  description: string;
  icon: string; // Name of a lucide-react icon
};

export type JobRole = {
    id: string;
    name: string;
    categoryId: string;
}

export type Activity = {
  id: string;
  type: 'USER_ADDED' | 'USER_LOGIN' | 'DEPT_EDIT' | 'JOB_ADD' | 'FEEDBACK_ANALYZED';
  userId: string;
  userName: string;
  userAvatar: string;
  description: string;
  timestamp: { seconds: number; nanoseconds: number; };
};
