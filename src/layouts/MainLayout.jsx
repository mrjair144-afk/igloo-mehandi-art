import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import Loader from '../components/Loader.jsx';
import Navbar from '../components/Navbar.jsx';
import ScrollToTop from '../components/ScrollToTop.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<Loader />}><Outlet /></Suspense>
      </main>
      <Footer />
      <WhatsAppButton floating />
    </div>
  );
}
