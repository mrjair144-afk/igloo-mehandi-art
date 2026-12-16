import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase.js';

const MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
  'auth/network-request-failed': 'Network problem. Check your connection.',
};

export const authErrorMessage = (error) => MESSAGES[error?.code] ?? 'Sign-in failed. Please try again.';

export const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const logout = () => signOut(auth);

// An account is an admin only if the document admins/{uid} exists.
async function checkAdmin(user) {
  try {
    return (await getDoc(doc(db, 'admins', user.uid))).exists();
  } catch (error) {
    console.error('Admin check failed', error);
    return false;
  }
}

export const watchSession = (callback) =>
  onAuthStateChanged(auth, async (user) => callback({ user, isAdmin: user ? await checkAdmin(user) : false }));
