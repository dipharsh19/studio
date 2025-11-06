
// This is a development-only script to seed the database with initial data.
// It is not intended for production use.
// To run: You would typically use a script runner like `tsx` or `ts-node`.
// e.g., `npx tsx src/lib/seed.ts`
// Note: This requires Firebase admin credentials. Make sure your environment is set up.

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { departments } from './seed-data/departments';
import { jobCategories, jobRoles } from './seed-data/job-categories';
import { employees } from './seed-data/employees';
import { activity } from './seed-data/activity';

// IMPORTANT: Replace with your service account key file path
// You can download this from your Firebase project settings
const serviceAccount = require('../../../empulse-app-40a71-firebase-adminsdk-15zrn-9896b52825.json');


initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();
const auth = getAuth();

async function seedAuthUsersAndFirestore() {
  console.log('Starting to seed users...');

  for (const emp of employees) {
    try {
      // Create user in Firebase Auth
      const userRecord = await auth.createUser({
        uid: emp.id,
        email: emp.email,
        password: 'password123', // All users get a default password
        displayName: emp.name,
        photoURL: emp.avatarUrl,
      });
      console.log(`Successfully created new auth user: ${userRecord.uid}`);
      
      // Set custom claim for role
      await auth.setCustomUserClaims(userRecord.uid, { role: emp.role });

      // Create user document in Firestore
      const userRef = db.collection('users').doc(emp.id);
      await userRef.set(emp);
      console.log(`Successfully created firestore user: ${emp.id}`);

    } catch (error: any) {
      if (error.code === 'auth/uid-already-exists' || error.code === 'auth/email-already-exists') {
        console.log(`User ${emp.id} (${emp.email}) already exists. Skipping creation.`);
      } else {
        console.error(`Error creating user ${emp.id}:`, error);
      }
    }
  }
  console.log('Finished seeding users.');
}

async function seedCollection(collectionName: string, data: any[]) {
  console.log(`Seeding ${collectionName}...`);
  const collectionRef = db.collection(collectionName);
  const batch = db.batch();

  // Get existing docs to avoid duplicates
  const snapshot = await collectionRef.get();
  const existingIds = new Set(snapshot.docs.map(doc => doc.id));

  let count = 0;
  for (const item of data) {
    if (!existingIds.has(item.id)) {
        const docRef = collectionRef.doc(item.id);
        const dataToSet = { ...item };
        if (dataToSet.timestamp) {
            dataToSet.timestamp = Timestamp.fromDate(new Date(dataToSet.timestamp));
        }
        batch.set(docRef, dataToSet);
        count++;
    }
  }

  if (count > 0) {
    await batch.commit();
    console.log(`Seeded ${count} documents into ${collectionName}.`);
  } else {
    console.log(`No new documents to seed into ${collectionName}.`);
  }
}

async function seedJobRoles() {
    console.log('Seeding job roles...');
    const batch = db.batch();
    let count = 0;
    
    for (const role of jobRoles) {
        const catId = role.categoryId;
        const roleRef = db.collection('jobCategories').doc(catId).collection('roles').doc(role.id);
        
        // Simple check to avoid re-seeding, not foolproof
        const doc = await roleRef.get();
        if (!doc.exists) {
            batch.set(roleRef, role);
            count++;
        }
    }

    if(count > 0) {
        await batch.commit();
        console.log(`Seeded ${count} job roles.`);
    } else {
        console.log('No new job roles to seed.');
    }
}


async function main() {
  console.log('--- Starting Database Seed ---');
  await seedAuthUsersAndFirestore();
  await seedCollection('departments', departments);
  await seedCollection('jobCategories', jobCategories);
  await seedCollection('activityLog', activity);
  await seedJobRoles();
  console.log('--- Database Seed Finished ---');
}

main().catch((err) => {
  console.error('An error occurred during seeding:', err);
});
