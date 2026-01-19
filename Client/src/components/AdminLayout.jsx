// src/components/AdminLayout.jsx

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AccessDenied from '../pages/AccessDenied';

export default function AdminLayout() {   // ← ADD "default" HERE
  const { user, hasPermission, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const adminPermissions = [
    'manage_permissions',
    'manage_roles',
    'manage_users',
    'manage_role_permissions',
    'manage_user_permissions'
  ];

  const hasAnyAdminPermission = adminPermissions.some(p => hasPermission(p));

  if (!hasAnyAdminPermission) {
    return <AccessDenied />;
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex align-items-center mb-4">
        <h2 className="mb-0 text-primary">
          Admin Panel
        </h2>
        <span className="ms-3 badge bg-danger fs-6">Restricted Area</span>
      </div>
      <div className="bg-white rounded-3 shadow-sm p-4">
        <Outlet />
      </div>
    </div>
  );
}