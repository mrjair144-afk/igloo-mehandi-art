import { createContext, useEffect, useState } from 'react';
import { watchSession } from '../services/authService.js';
import { isFirebaseConfigured } from '../services/firebase.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState({ user: null, isAdmin: false, loading: isFirebaseConfigured });

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    return watchSession((next) => setSession({ ...next, loading: false }));
  }, []);

  return <AuthContext.Provider value={session}>{children}</AuthContext.Provider>;
}
