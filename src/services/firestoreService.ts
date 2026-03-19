import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  increment,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { UserRecord, Recommendation } from '@/types/index';

const USERS_COLLECTION = 'users';

export async function getUserRecord(email: string, phone: string): Promise<UserRecord | null> {
  const usersRef = collection(db, USERS_COLLECTION);

  // Query by email first
  const emailQuery = query(usersRef, where('email', '==', email));
  const emailSnap = await getDocs(emailQuery);
  if (!emailSnap.empty) {
    return emailSnap.docs[0].data() as UserRecord;
  }

  // Fall back to phone
  const phoneQuery = query(usersRef, where('phone', '==', phone));
  const phoneSnap = await getDocs(phoneQuery);
  if (!phoneSnap.empty) {
    return phoneSnap.docs[0].data() as UserRecord;
  }

  return null;
}

export async function upsertUserRecord(
  data: Omit<UserRecord, 'createdAt' | 'updatedAt'>
): Promise<void> {
  const usersRef = collection(db, USERS_COLLECTION);

  // Try to find existing record by email first
  const emailQuery = query(usersRef, where('email', '==', data.email));
  const emailSnap = await getDocs(emailQuery);

  if (!emailSnap.empty) {
    const docRef = emailSnap.docs[0].ref;
    await updateDoc(docRef, {
      recommendations: data.recommendations,
      usageCounter: increment(1),
      updatedAt: serverTimestamp(),
    });
    return;
  }

  // Try to find existing record by phone
  const phoneQuery = query(usersRef, where('phone', '==', data.phone));
  const phoneSnap = await getDocs(phoneQuery);

  if (!phoneSnap.empty) {
    const docRef = phoneSnap.docs[0].ref;
    await updateDoc(docRef, {
      recommendations: data.recommendations,
      usageCounter: increment(1),
      updatedAt: serverTimestamp(),
    });
    return;
  }

  // Create new record — always set usageCounter to 1 regardless of passed-in value
  const newDocRef = doc(usersRef);
  await setDoc(newDocRef, {
    name: data.name,
    email: data.email,
    phone: data.phone,
    recommendations: data.recommendations,
    usageCounter: 1,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
