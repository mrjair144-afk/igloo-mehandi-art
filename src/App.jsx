
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Loader from './components/Loader.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';

// Existing pages
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'));
const Gallery = lazy(() => import('./pages/Gallery.jsx'));
const Pricing = lazy(() => import('./pages/Pricing.jsx'));
const Booking = lazy(() => import('./pages/Booking.jsx'));
const Reviews = lazy(() => import('./pages/Reviews.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

// New Videos page
const Videos = lazy(() => import('./pages/Videos.jsx'));

// Admin
const AdminRoutes = lazy(() => import('./admin/AdminRoutes.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:serviceId" element={<ServiceDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="videos" element={<Videos />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="booking" element={<Booking />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route
          path="admin/*"
          element={
            <Suspense fallback={<Loader />}>
              <AdminRoutes />
            </Suspense>
          }
        />
      </Routes>
    </Suspense>
  );
}
