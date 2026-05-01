import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRoles } from '../db/store';

interface Props {
  children: React.ReactNode;
  allowedRole: 'admin' | 'operator' | 'viewer';
}

export default function ProtectedRoute({ children, allowedRole }: Props) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/" replace />;

  const roles = getRoles();
  const userRole = roles.find(r => r.role_id === currentUser.role_id);
  if (!userRole || userRole.role_name !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
