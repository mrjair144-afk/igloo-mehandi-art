import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import Logo from '../components/Logo.jsx';
import useAuth from '../hooks/useAuth.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { authErrorMessage, login, logout } from '../services/authService.js';
import { isFirebaseConfigured } from '../services/firebase.js';
import { SEO } from '../utils/seo.js';

export default function AdminLogin() {
  usePageMeta(SEO.admin, { noIndex: true });
  const { user, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user && isAdmin) return <Navigate to="/admin/dashboard" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="card w-full max-w-md p-7">
        <div className="text-center"><Logo /><h1 className="mt-4 text-3xl">Admin Login</h1></div>
        {!isFirebaseConfigured && (
          <p className="mt-4 rounded-xl bg-beige/60 p-4 text-sm">Firebase is not configured. Add the VITE_FIREBASE_* values to .env and restart.</p>
        )}
        {user && !isAdmin && !loading && (
          <p className="mt-4 text-sm text-red-700" role="alert">
            This account does not have admin access. <button type="button" className="underline" onClick={logout}>Sign out</button>
          </p>
        )}
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <FormField label="Email" name="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <FormField label="Password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="btn btn-primary disabled:opacity-50" disabled={!isFirebaseConfigured || busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="mt-4 text-center"><Link to="/" className="inline-block py-2 text-sm underline">Back to website</Link></p>
      </div>
    </main>
  );
}
