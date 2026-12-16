import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { invalidate } from './contentService.js';
import { db } from './firebase.js';

export async function saveReview(id, { name, rating, text, service }) {
  const data = { name: name.trim(), rating, text: text.trim(), service };
  if (id) await updateDoc(doc(db, 'reviews', id), data);
  else await addDoc(collection(db, 'reviews'), { ...data, createdAt: serverTimestamp() });
  invalidate('reviews');
}

export async function deleteReview(id) {
  await deleteDoc(doc(db, 'reviews', id));
  invalidate('reviews');
}
