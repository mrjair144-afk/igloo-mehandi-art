import { LogOut } from 'lucide-react';
import { useState } from 'react';
import Logo from '../components/Logo.jsx';
import useAuth from '../hooks/useAuth.js';
import usePageMeta from '../hooks/usePageMeta.js';
import { logout } from '../services/authService.js';
import { SEO } from '../utils/seo.js';
import GalleryManager from './GalleryManager.jsx';
import ReviewManager from './ReviewManager.jsx';

const TABS = [
  { id: 'gallery', label: 'Gallery', View: GalleryManager },
  { id: 'reviews', label: 'Reviews', View: ReviewManager },
];

export default function AdminDashboard() {
  usePageMeta(SEO.admin, { noIndex: true });
  const { user } = useAuth();
  const [error, setError] = useState('');
  const [tab, setTab] = useState('gallery');
  const { View } = TABS.find((t) => t.id === tab);

  const onLogout = () => logout().catch(() => setError('Could not sign out. Please try again.'));

  return (
    <div className="min-h-screen">
      <header className="border-b border-gold/25 bg-white">
        <div className="container-page flex min-h-18 items-center justify-between gap-3">
          <Logo />
          <button type="button" className="btn btn-outline px-4" onClick={onLogout}><LogOut size={16} aria-hidden="true" /> Sign out</button>
        </div>
      </header>
      <main className="container-page py-8">
        <h1 className="text-4xl">Dashboard</h1>
        <p className="mt-1 text-sm break-all">Signed in as {user.email}. Booking enquiries arrive on WhatsApp.</p>
        {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        <div className="my-6 flex gap-2" role="group" aria-label="Dashboard sections">
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={`btn ${tab === t.id ? 'btn-primary' : 'btn-outline'}`}>
              {t.label}
            </button>
          ))}
        </div>
        <View />
      </main>
    </div>
  );
}
