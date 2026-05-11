import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

/**
 * ProtectedRoute — wraps content requiring auth + specific role
 * @param {string} requiredRole - 'admin' | 'warden' | 'student'
 * @param {React.ReactNode} children
 */
const ProtectedRoute = ({ requiredRole, children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Still loading auth state
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Not authenticated → login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Wrong role → redirect to their dashboard
  if (requiredRole && user?.role !== requiredRole) {
    const rolePaths = { admin: '/admin', warden: '/warden', student: '/student' };
    return <Navigate to={rolePaths[user?.role] || '/login'} replace />;
  }

  return children;
};

export default ProtectedRoute;
