import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AdminRolePermissions() {
  const {user, hasRole, hasPermission } = useAuth();
  const [data, setData] = useState({ roles: [], grouped_permissions: [] });
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedPerms, setSelectedPerms] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getRolePermissionsData();
      setData(res.data);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedRole && data.roles.length > 0) {
      const role = data.roles.find(r => r.id == selectedRole);
      setSelectedPerms(role?.permissions || []);
    }
  }, [selectedRole, data.roles]);

  const togglePermission = (permName) => {
    setSelectedPerms(prev =>
      prev.includes(permName)
        ? prev.filter(p => p !== permName)
        : [...prev, permName]
    );
  };

  const save = async () => {
    if (!selectedRole) return;
    try {
      await adminAPI.syncRolePermissions(selectedRole, selectedPerms);
      await loadData(); // Refresh fresh data
      toast.success('Permissions saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    }
  };

  // Filter by search (name + group name)
  const filteredGroups = data.grouped_permissions
    .map(group => {
      const matchesSearch = search === '' ||
        group.group_name.toLowerCase().includes(search.toLowerCase()) ||
        group.permissions.some(p => p.name.toLowerCase().includes(search.toLowerCase()));

      if (!matchesSearch) return null;

      const filteredPerms = search === ''
        ? group.permissions
        : group.permissions.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase())
          );

      return { ...group, permissions: filteredPerms };
    })
    .filter(Boolean);

  // if (loading) {
  //   return (
  //     <div className="text-center py-5">
  //       <div className="spinner-border text-primary"></div>
  //     </div>
  //   );
  // }

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_roles') && (
            <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
             {user && hasPermission('view_users') && (
            <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
            {user && hasPermission('view_permission_groups') && (
            <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/permissions">Permissions</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Role Permissions</li>
          </ol>
        </nav>


        <div className="card shadow">
          <div className="card-header bg-gradient text-white" style={{ backgroundColor: '#6f42c1' }}>
            <h6 className="mb-0">Role to Permissions Assignment</h6>
          </div>

          <div className="card-body">
             {loading ? (
              <div className="text-center py-5"><div className="spinner-border text-success"></div></div>
            ) : (
            <div className="row">
              {/* Left: Role + Search */}
              <div className="col-md-4 mb-4">
                <label className="form-label fw-bold">Select Role</label>
                <select
                  className="form-select mb-3"
                  value={selectedRole}
                  onChange={e => setSelectedRole(e.target.value)}
                >
                  <option value="">— Choose Role —</option>
                  {data.roles.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>

                <input
                  className="form-control"
                  placeholder="Search by permission or group..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              {/* Right: Grouped Permissions */}
              <div className="col-md-8">
                {selectedRole ? (
                  <>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h6 className="mb-0">
                        Permissions for <strong className="text-primary">
                          {data.roles.find(r => r.id == selectedRole)?.name}
                        </strong>
                      </h6>
                      <button className="btn btn-success btn-sm" onClick={save}>
                        Save Changes
                      </button>
                    </div>

                    {filteredGroups.length === 0 ? (
                      <p className="text-muted">No permissions found.</p>
                    ) : (
                      filteredGroups.map(group => (
                        <div key={group.group_id ?? 'ungrouped'} className="mb-4">
                          <div className="d-flex align-items-center mb-3">
                            <i className={`fas ${group.group_icon || 'fa-folder'} fa-lg me-2 text-primary`}></i>
                            <h6 className="mb-0 fw-bold">{group.group_name} ({group.permissions.length})</h6>
                          </div>

                          <div className="row g-3">
                            {group.permissions.map(perm => (
                              <div key={perm.id} className="col-md-6 col-lg-4">
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id={`perm-${perm.id}`}
                                    checked={selectedPerms.includes(perm.name)}
                                    onChange={() => togglePermission(perm.name)}
                                  />
                                  <label className="form-check-label" htmlFor={`perm-${perm.id}`}>
                                    <code>{perm.name}</code>
                                  </label>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    )}
                  </>
                ) : (
                  <div className="text-center py-5 text-muted">
                    <i className="fas fa-users-cog fa-4x mb-3 opacity-50"></i>
                    <p>Select a role to assign permissions</p>
                  </div>
                )}
              </div>
            </div>
             )}
          </div>
        </div>
      </div>
    </section>
  );
}