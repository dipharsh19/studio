'use server';

import { app } from '@/firebase/config';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import type { Activity, Department, Employee, JobCategory, JobRole } from './types';


const db = getFirestore(app);
const auth = getAuth(app);

// Generic function to add an activity log entry
async function addActivityLog(
  type: Activity['type'],
  description: string,
  userId: string
) {
    const { currentUser } = auth;
    if (!currentUser) {
        console.error("No authenticated user to attribute activity to.");
        return;
    }
    const userDoc = (await getDoc(doc(db, "users", currentUser.uid))).data();
    
    const logEntry = {
        type,
        description,
        userId: currentUser.uid,
        userName: userDoc?.name || "Unknown User",
        userAvatar: userDoc?.avatarUrl || "",
        timestamp: serverTimestamp(),
    };
    const activityCollection = collection(db, 'activityLog');
    addDoc(activityCollection, logEntry).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: activityCollection.path,
          operation: 'create',
          requestResourceData: logEntry,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
    });
}

// --- Department Actions ---
export async function addDepartment(departmentData: { name: string; headId: string }) {
  const newDocRef = doc(collection(db, 'departments'));
  const newDepartment: Omit<Department, 'id'> = {
    ...departmentData
  };
  
  await setDoc(newDocRef, newDepartment).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: newDocRef.path,
      operation: 'create',
      requestResourceData: newDepartment,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
  
  addActivityLog('DEPT_EDIT', `Added new department: ${departmentData.name}`, departmentData.headId);
}

export async function updateDepartment(id: string, departmentData: Partial<Department>) {
  const docRef = doc(db, 'departments', id);
  await updateDoc(docRef, departmentData).catch(async (serverError) => {
     const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'update',
      requestResourceData: departmentData,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
  addActivityLog('DEPT_EDIT', `Updated department: ${departmentData.name}`, 'system');
}

export async function deleteDepartment(id: string) {
  const docRef = doc(db, 'departments', id);
  await deleteDoc(docRef).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'delete',
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
   addActivityLog('DEPT_EDIT', `Deleted department with ID: ${id}`, 'system');
}

// --- Employee Actions ---
export async function addEmployee(employeeData: Omit<Employee, 'id'>) {
    // This is a simplified version. In a real app, you'd create an Auth user first.
    const newDocRef = doc(collection(db, 'users'));
    const newEmployee = { ...employeeData, id: newDocRef.id };

    await setDoc(newDocRef, newEmployee).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
        path: newDocRef.path,
        operation: 'create',
        requestResourceData: newEmployee,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
    });

    addActivityLog('USER_ADDED', `Added new employee: ${employeeData.name}`, 'system');
}

export async function updateEmployee(id: string, employeeData: Partial<Employee>) {
  const docRef = doc(db, 'users', id);
  await updateDoc(docRef, employeeData).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: docRef.path,
      operation: 'update',
      requestResourceData: employeeData,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
}


// --- Job Category Actions ---

export async function addJobCategory(categoryData: { name: string; description: string; icon: string; }) {
  const newDocRef = doc(collection(db, 'jobCategories'));
  const newCategory: Omit<JobCategory, 'id'> = {
    ...categoryData
  };
  await setDoc(newDocRef, newCategory).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: newDocRef.path,
      operation: 'create',
      requestResourceData: newCategory,
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
  });
  addActivityLog('JOB_ADD', `Added new job category: ${categoryData.name}`, 'system');
}

export async function updateJobCategory(id: string, categoryData: Partial<JobCategory>) {
    const docRef = doc(db, 'jobCategories', id);
    await updateDoc(docRef, categoryData).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
        path: docRef.path,
        operation: 'update',
        requestResourceData: categoryData,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
    });
}

export async function deleteJobCategory(id: string) {
    const docRef = doc(db, 'jobCategories', id);
    await deleteDoc(docRef).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete',
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
    });
}

// --- Job Role Actions ---

export async function addJobRole(categoryId: string, roleData: { name: string }) {
    const newDocRef = doc(collection(db, `jobCategories/${categoryId}/roles`));
    const newRole: Omit<JobRole, 'id'> = {
        name: roleData.name,
        categoryId,
    };
    await setDoc(newDocRef, newRole).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: newDocRef.path,
            operation: 'create',
            requestResourceData: newRole,
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
    });
}

// In satisfaction.ts
import { getDoc } from 'firebase/firestore';

export { addActivityLog };
