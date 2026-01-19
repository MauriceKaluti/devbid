import { useEffect, useState } from 'react';
import { authAPI, adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AdminUsers() {
  const {user, hasRole, hasPermission } = useAuth();
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const res = await authAPI.getAllUsers();
        setUsers(res.data || []);
      } catch (err) {
        setError('Failed to load users');
        console.error(err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoadingRoles(true);
        const res = await adminAPI.getRoles();
        setRoles(res.data || []);
      } catch (err) {
        console.error('Failed to fetch roles:', err);
        setError('Failed to load roles');
      } finally {
        setLoadingRoles(false);
      }
    };
    fetchRoles();
  }, []);

  const assignRole = async (userId, roleName) => {
    if (!roleName) return;

    try {
      await authAPI.assignUserRole(userId, roleName);
      setUsers(prev =>
        prev.map(u => (u.id === userId ? { ...u, roles: [roleName] } : u))
      );
      setSuccess('Role updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign role');
      setTimeout(() => setError(''), 5000);
    }
  };

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'danger',
      superadmin: 'primary',
      employee: 'info',
    };
    return colors[role] || 'secondary';
  };

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_roles') && (
            <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
               {user && hasPermission('view_permission_groups') && (
            <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_role_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/role-permissions">Map Roles</Link></li>
            )}

                   {user && hasPermission('create_users') && (
            <li className="breadcrumb-item"><Link to="/admin/users/create">Create User</Link></li>
            )}
            {user && hasPermission('view_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/permissions">Permissions</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Users</li>
          </ol>
        </nav>
        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          {/* Header */}
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Manage Users (Admin Panel)</h6>
          </div>

          <div className="card-body">
            {/* Alerts */}
            {success && (
              <div className="alert alert-success alert-dismissible fade show border border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                {success}
                <button className="btn-close" onClick={() => setSuccess('')}></button>
              </div>
            )}
            {error && (
              <div className="alert alert-danger alert-dismissible fade show border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="mb-0">Team Members</h5>
              <Link
              to="/admin/users/create"
              className="btn btn-success"
              >
              <i className="fas fa-user-plus me-2"></i>
              Add Member
              </Link>
            </div>

            {/* Search */}
            <div className="mb-5">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Loading */}
            {(loadingUsers || loadingRoles) ? (
              <div className="text-center py-12">
                <div className="spinner-border text-primary dark:text-indigo-400" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Loading users and roles...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 dark:text-gray-700 mb-4">No users found</div>
                <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or add new users.</p>
              </div>
            ) : (
              <div className="table-responsive rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="table table-hover align-middle mb-0 bg-white dark:bg-gray-800">
                  <thead className="bg-gray-50 dark:bg-gray-700 text-xs uppercase font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                    <tr>
                      <th className="px-6 py-4 text-left">Name</th>
                      <th className="px-6 py-4 text-left">Email</th>
                      <th className="px-6 py-4 text-left">Current Role</th>
                      <th className="px-6 py-4 text-left">Change Role</th>
                      <th className="px-6 py-4 text-center">Permissions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                     {filteredUsers.map((u, index) => (
                      <tr
                        key={u.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                      >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <span className="text-gray-500 me-1 dark:text-gray-400 font-medium text-sm w-8 text-right">
                          {index + 1}.
                          </span>
                          <strong className="text-gray-900 dark:text-white">
                          {u.name || 'Unknown User'}
                          </strong>
                        </div>
                      </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {u.email || '—'}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-3 py-1 std-font font-semibold rounded text-white bg-${getRoleBadgeColor(
                              u.roles?.[0]
                            )}`}
                          >
                            {u.roles?.[0]
                              ? u.roles[0].charAt(0).toUpperCase() + u.roles[0].slice(1)
                              : 'None'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                                  className="auto-width-select form-select form-select-sm rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm"

                            value={u.roles?.[0] || ''}
                            onChange={(e) => assignRole(u.id, e.target.value)}
                            disabled={loadingRoles}
                          >
                            <option value="">— Select Role —</option>
                            {roles.map(role => (
                              <option key={role.id || role.name} value={role.name}>
                                {role.name.charAt(0).toUpperCase() + role.name.slice(1)}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link
                            to={`/admin/user-permissions/${u.id}`}
                            className="btn btn-primary btn-sm std-font"
                          >
                            <i className="fas fa-shield-alt me-1"></i>
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}