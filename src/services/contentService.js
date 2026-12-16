import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './firebase.js';

// One read per collection per visit; admin changes clear the cache.
const cache = {};

export function list(name) {
  cache[name] ??= getDocs(query(collection(db, name), orderBy('createdAt', 'desc')))
    .then((snapshot) => snapshot.docs.map((d) => ({ ...d.data(), id: d.id })))
    .catch((error) => {
      delete cache[name];
      throw error;
    });
  return cache[name];
}

export const invalidate = (name) => {
  delete cache[name];
};
