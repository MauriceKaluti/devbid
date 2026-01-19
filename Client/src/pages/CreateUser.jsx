// src/pages/CreateUser.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CreateUser() {
  const {user, hasRole, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ''
  });

  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load roles on mount
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setRolesLoading(true);
        const res = await adminAPI.getRoles();
        setRoles(res.data.roles || res.data); // Laravel returns { roles: [...] } or just array
      } catch (err) {
        console.error('Failed to load roles:', err);
        setError('Could not load roles. Using default...');
        // Fallback roles
        setRoles([
          { id: 1, name: 'admin' },
          { id: 2, name: 'manager' },
          { id: 4, name: 'employee' },
          { id: 7, name: 'superadmin' },
          { id: 9, name: 'employer' },
          { id: 10, name: 'customer' },

        ]);
      } finally {
        setRolesLoading(false);
      }
    };

    fetchRoles();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    setError('Passwords do not match');
    return;
  }

  if (!formData.role) {
    setError('Please select a role');
    return;
  }

  setLoading(true);
  setError('');
  setSuccess('');

  try {
    await authAPI.createSubUser({
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      password_confirmation: formData.confirmPassword, // ← THIS WAS MISSING
      role: formData.role,
      user_id: user.id
    });

    setSuccess('User created successfully!');
    setTimeout(() => navigate('/admin/users'), 2000);
  } catch (err) {
    setError(err.response?.data?.message || 'Failed to create user');
  } finally {
    setLoading(false);
  }
};

  return (
    <section>
      <div className="container">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_roles') && (
            <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
            {user && hasPermission('view_permission_groups') && (
            <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_users') && (
            <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}

              {user && hasPermission('view_role_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/role-permissions">Map Roles</Link></li>
            )}
            {user && hasPermission('view_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/permissions">Permissions</Link></li>
            )}
            <li className="breadcrumb-item active">Create User</li>
          </ol>
        </nav>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-primary dark:bg-indigo-600 text-white">
                <h4 className="mb-0 flex items-center gap-3">
                  Create New User
                </h4>
              </div>

              <div className="card-body p-5">
                {success && (
                  <div className="alert alert-success alert-dismissible fade show">
                    {success} Redirecting...
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Password</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength="6"
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control form-control-lg"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-5">
                    <label className="form-label fw-bold">Assign Role</label>
                    <select
                      name="role"
                      className="form-select form-select-lg"
                      value={formData.role}
                      onChange={handleChange}
                      required
                      disabled={loading || rolesLoading}
                    >
                      <option value="">
                        {rolesLoading ? 'Loading roles...' : '— Select a role —'}
                      </option>
                      {roles.map((role) => (
                        <option key={role.id || role.name} value={role.name}>
                          {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                          {role.description && ` — ${role.description}`}
                        </option>
                      ))}
                    </select>
                    {rolesLoading && (
                      <small className="text-muted">Fetching roles from server...</small>
                    )}
                  </div>

                  <div className="d-flex gap-3">
                    <button
                      type="submit"
                      disabled={loading || rolesLoading}
                      className="btn btn-primary btn-lg px-5 d-flex align-items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm"></span>
                          Creating...
                        </>
                      ) : (
                        <>
                          Create User
                        </>
                      )}
                    </button>

                    <Link
                      to="/admin/users"
                      className="btn btn-outline-secondary btn-lg"
                    >
                      Cancel
                    </Link>
                  </div>

               
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}