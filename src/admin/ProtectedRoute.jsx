import { Navigate } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import useAuth from '../hooks/useAuth.js';

export default function ProtectedRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <Loader />;
  return user && isAdmin ? children : <Navigate to="/admin/login" replace />;
}
