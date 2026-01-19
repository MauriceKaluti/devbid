// src/pages/admin/AdminPermissions.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminPermissions() {
  const {user, hasRole, hasPermission } = useAuth();
  const [groupedData, setGroupedData] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingPermission, setAddingPermission] = useState(false);

  const [newName, setNewName] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState('');

  // Editing state
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingGroupId, setEditingGroupId] = useState('');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('all'); // all, active, inactive

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [groupedRes, groupRes, usageRes] = await Promise.all([
        adminAPI.getPermissions(),
        adminAPI.getPermissionGroups(),
        adminAPI.getPermissionUsage(),
      ]);

      const usedIds = new Set(usageRes.data.map(i => i.permission_id));

      setGroupedData(groupedRes.data.map(group => ({
        ...group,
        id: group.id ? Number(group.id) : null,
        permissions: group.permissions.map(p => ({
          ...p,
          permission_group_id: p.permission_group_id ? Number(p.permission_group_id) : null,
          inUse: usedIds.has(p.id),
        }))
      })));

      setGroups([
        { id: '', name: 'No Group', icon: 'fas fa-ban' },
        ...groupRes.data.map(g => ({ ...g, id: Number(g.id) }))
      ]);
    } catch (err) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const createPermission = async () => {
    const name = newName.trim();
    if (!name) {
      toast.warn('Enter a permission name');
      return;
    }

    setAddingPermission(true);
    try {
      const payload = { name, permission_group_id: selectedGroupId || null };
      await adminAPI.createPermission(payload);
      loadData();
      setNewName('');
      setSelectedGroupId('');
      toast.success(`"${name}" created!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create');
    } finally {
      setAddingPermission(false);
    }
  };

  const startEdit = (permission) => {
    setEditingId(permission.id);
    setEditingName(permission.name);
    setEditingGroupId(permission.permission_group_id || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
    setEditingGroupId('');
  };

  const saveEdit = async (id) => {
    const name = editingName.trim();
    const groupId = editingGroupId === '' ? null : editingGroupId;
    if (!name) {
      toast.warn('Permission name cannot be empty');
      return;
    }

    try {
      await adminAPI.updatePermission(id, { name, permission_group_id: groupId });
      loadData();
      toast.success('Permission updated!');
      cancelEdit();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const remove = async (id, name) => {
    const { isConfirmed } = await Swal.fire({
      title: 'Delete Permission?',
      text: `"${name}" will be permanently deleted`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
    });
    if (!isConfirmed) return;

    try {
      await adminAPI.deletePermission(id);
      loadData();
      toast.success('Deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot delete');
    }
  };

  const getIconClass = (icon) => {
    if (!icon) return 'fa-folder';
    const parts = icon.trim().split(/\s+/);
    return parts[parts.length - 1] || 'fa-folder';
  };

  // Filter logic
  const filteredGroups = groupedData
    .filter(group => {
      const matchesSearch = searchQuery === '' ||
        group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.permissions.some(p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesStatus = groupFilter === 'all' ||
        (groupFilter === 'active' && group.id !== null) ||
        (groupFilter === 'inactive' && group.id === null);

      return matchesSearch && matchesStatus;
    });

  const totalPermissions = filteredGroups.reduce((sum, g) => sum + (g.permissions?.length || 0), 0);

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
                    {user && hasPermission('view_role_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/role-permissions">Map Roles</Link></li>
            )}
                {user && hasPermission('view_permission_groups') && (
            <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Permissions</li>
          </ol>
        </nav>
        <div className="card shadow">
          <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Manage Permissions</h6>
            <Link to="/admin/permission-groups" className="btn btn-light btn-sm">
              Manage Groups
            </Link>
          </div>

          <div className="card-body">
            {/* Search & Filter */}
            <div className="row g-3 mb-4">
              <div className="col-lg-8">
                <div className="input-group">
                  <span className="input-group-text">Search</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by permission name or group name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-4">
                <select
                  className="form-select"
                  value={groupFilter}
                  onChange={(e) => setGroupFilter(e.target.value)}
                >
                  <option value="all">All Groups</option>
                  <option value="active">Only Grouped</option>
                  <option value="inactive">Only Ungrouped</option>
                </select>
              </div>
            </div>

            {/* Result count */}
            <div className="mb-4">
              <small className="text-muted">
                Showing <strong>{totalPermissions}</strong> permission{totalPermissions !== 1 ? 's' : ''} in <strong>{filteredGroups.length}</strong> group{filteredGroups.length !== 1 ? 's' : ''}
              </small>
            </div>

            {/* Create New */}
            <div className="row g-3 mb-5 align-items-end">
              <div className="col-lg-5">
                <input
                  type="text"
                  className="form-control shadow-none form-control-lg"
                  placeholder="e.g. delete posts, manage users"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !addingPermission && createPermission()}
                  disabled={addingPermission}
                />
              </div>

              <div className="col-lg-4">
                <select
                  className="form-select shadow-none form-select-lg"
                  value={selectedGroupId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedGroupId(val === '' ? '' : Number(val));
                  }}
                  disabled={addingPermission}
                >
                  <option value="">No Group</option>
                  {groups.filter(g => g.id).map(g => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>

                <div className="mt-3 p-3 bg-light rounded border d-flex align-items-center">
                  {selectedGroupId ? (
                    (() => {
                      const g = groups.find(gr => gr.id === selectedGroupId);
                      return (
                        <>
                          <i className={`fas ${getIconClass(g?.icon)} fa-2x me-3 text-primary`}></i>
                          <strong>{g?.name}</strong>
                        </>
                      );
                    })()
                  ) : (
                    <>
                      <i className="fas fa-ban fa-2x me-3 text-muted"></i>
                      <span className="text-muted">No Group Selected</span>
                    </>
                  )}
                </div>
              </div>

              <div className="col-lg-3">
                <button
                  onClick={createPermission}
                  disabled={addingPermission}
                  className={`btn btn-info btn-lg text-white w-100 d-flex align-items-center justify-content-center ${addingPermission ? 'opacity-75' : ''}`}
                >
                  {addingPermission ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Adding...
                    </>
                  ) : (
                    'Add Permission'
                  )}
                </button>
              </div>
            </div>

            {/* Grouped Permissions List */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-info" style={{width: '3rem', height: '3rem'}}></div>
              </div>
            ) : filteredGroups.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-search fa-4x mb-3 opacity-25"></i>
                <p>No permissions found matching your search.</p>
              </div>
            ) : (
              <>
                {/* Render filtered groups */}
                {filteredGroups.map(group => {
                  const groupPerms = group.permissions || [];
                  if (groupPerms.length === 0) return null;

                  return (
                    <div key={group.id ?? 'ungrouped'} className="mb-5">
                      <div className="d-flex align-items-center mb-3">
                        <i className={`fas ${getIconClass(group.icon)} fa-2x me-3 text-primary`}></i>
                        <h6 className="mb-0">{group.name} ({groupPerms.length})</h6>
                      </div>

                      <div className="row g-4">
                        {groupPerms.map(p => (
                          <div key={p.id} className="col-md-6 col-lg-4">
                            <div className="card h-100 shadow-sm">
                              <div className="card-body">
                                {editingId === p.id ? (
                                  <div>
                                    <input
                                      type="text"
                                      className="form-control shadow-none mb-3"
                                      value={editingName}
                                      onChange={(e) => setEditingName(e.target.value)}
                                      placeholder="Permission name"
                                      autoFocus
                                    />
                                    <select
                                      className="form-select mb-3"
                                      value={editingGroupId}
                                      onChange={(e) => {
                                        const val = e.target.value;
                                        setEditingGroupId(val === '' ? '' : Number(val));
                                      }}
                                    >
                                      <option value="">No Group</option>
                                      {groups.filter(g => g.id).map(g => (
                                        <option key={g.id} value={g.id}>{g.name}</option>
                                      ))}
                                    </select>
                                    <div className="p-2 bg-light rounded border d-flex align-items-center mb-3">
                                      {editingGroupId ? (
                                        (() => {
                                          const g = groups.find(gr => gr.id === editingGroupId);
                                          return (
                                            <>
                                              <i className={`fas ${getIconClass(g?.icon)} me-2`}></i>
                                              {g?.name}
                                            </>
                                          );
                                        })()
                                      ) : (
                                        <>
                                          <i className="fas fa-ban me-2"></i>
                                          No Group
                                        </>
                                      )}
                                    </div>
                                    <div className="d-flex gap-2">
                                      <button className="btn btn-success btn-sm flex-fill" onClick={() => saveEdit(p.id)}>
                                        Save
                                      </button>
                                      <button className="btn btn-secondary btn-sm flex-fill" onClick={cancelEdit}>
                                        Cancel
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <>
                                    <code className="fs-6 fw-bold d-block mb-2">{p.name}</code>
                                    {p.inUse && (
                                      <small className="text-warning d-block mb-2">
                                        Assigned to role(s)
                                      </small>
                                    )}
                                    <div className="mt-auto text-end">
                                      <button
                                        className="btn btn-sm btn-outline-primary me-2"
                                        onClick={() => startEdit(p)}
                                      >
                                        Edit
                                      </button>
                                      <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => remove(p.id, p.name)}
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}