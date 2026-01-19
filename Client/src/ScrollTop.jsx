// src/App.jsx — FINAL CLEAN VERSION
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useEffect } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import AdminUsers from './pages/AdminUsers';
import CreateUser from './pages/CreateUser';
import AdminRoles from './pages/AdminRoles';
import AdminPermissions from './pages/AdminPermissions';
import AdminPermissionGroups from './pages/AdminPermissionGroups';
import AdminRolePermissions from './pages/AdminRolePermissions';
import AdminUserPermissions from './pages/AdminUserPermissions';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import Settings from './pages/Settings';
import Layout from './components/Layout';
import PermissionGuard from './components/PermissionGuard'; // ← NEW
import AccessDenied from './pages/AccessDenied';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function AppLoading() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="text-center">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}></div>
        <p className="mt-3 fs-5">Loading...</p>
      </div>
    </div>
  );
}

function SmartLayout() {
  const { user, loading } = useAuth();
  if (loading) return <AppLoading />;
  return (
    <Layout user={user}>
      <Outlet />
    </Layout>
  );
}

function AppContent() {
  const { user } = useAuth();

  return (

       <>
      <ScrollToTop />
    <Routes>
      <Route element={<SmartLayout />}>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Protected User Routes */}
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" replace />} />
        <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" replace />} />

        {/* ADMIN ROUTES — Now 100% Secure */}
        <Route path="/admin">
          <Route index element={<Navigate to="/admin/users" replace />} />


          <Route path="users/create"
  element={
    <PermissionGuard permission="create_users">
      <CreateUser />
    </PermissionGuard>
  }
/>

          <Route path="users"
            element={
              <PermissionGuard permission="view_users">
                <AdminUsers />
              </PermissionGuard>
            }
          />

          <Route path="roles"
            element={
              <PermissionGuard permission="view_roles">
                <AdminRoles />
              </PermissionGuard>
            }
          />

      <Route path="permission-groups"
            element={
              <PermissionGuard permission="view_permission_groups">
                <AdminPermissionGroups />
              </PermissionGuard>
            }
          />


 <Route path="permissions"
            element={
              <PermissionGuard permission="view_permissions">
                <AdminPermissions />
              </PermissionGuard>
            }
          />

           <Route path="role-permissions"
            element={
              <PermissionGuard permission="view_role_permissions">
                <AdminRolePermissions />
              </PermissionGuard>
            }
          />

   

        {/*    <Route path="permissions"
              element={
                  <AdminPermissions />
              }
            />
        */}

          {/*  <Route path="permissions"
            element={
              <PermissionGuard permission="view_permissions">
                <AdminPermissions />
              </PermissionGuard>
            }
          />*/}


         {/*  <Route path="role-permissions"
            element={
              <PermissionGuard permission="view_role_permissions">
                <AdminRolePermissions />
              </PermissionGuard>
            }
          />*/}

 

          <Route path="user-permissions/:id"
            element={
              <PermissionGuard permission="view_user_permissions">
                <AdminUserPermissions />
              </PermissionGuard>
            }
          />
        </Route>

        {/* Root & 404 */}
        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
        <Route path="/access-denied" element={<AccessDenied />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>

       </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}