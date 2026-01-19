// src/pages/admin/AdminPermissionGroups.jsx
import { useEffect, useState, useRef } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminPermissionGroups() {
  const {user, hasRole, hasPermission } = useAuth();
  const [groups, setGroups] = useState([]);
  const [filteredGroups, setFilteredGroups] = useState([]); // Filtered list
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [expandedGroupId, setExpandedGroupId] = useState(null);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, active, inactive

  const [form, setForm] = useState({
    name: '',
    icon: 'fas fa-folder',
    status: 'active',
  });

  const formRef = useRef(null);

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const res = await adminAPI.getAllPermissionGroups();
      setGroups(res.data);
      setFilteredGroups(res.data); // Initially show all
    } catch (err) {
      toast.error('Failed to load groups');
    } finally {
      setLoading(false);
    }
  };

  // Filter groups whenever search or status changes
  useEffect(() => {
    let filtered = groups;

    // Search by name
    if (searchQuery) {
      filtered = filtered.filter(group =>
        group.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      const isActive = statusFilter === 'active';
      // filtered = filtered.filter(group => (group.status === 1) === isActive);
      filtered = filtered.filter(group => (Number(group.status) === 1) === isActive);
    }

    setFilteredGroups(filtered);
  }, [groups, searchQuery, statusFilter]);

  const resetForm = () => {
    setForm({ name: '', icon: 'fas fa-folder', status: 'active' });
    setEditingGroup(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      toast.warn('Group name is required');
      return;
    }

    try {
      if (editingGroup) {
  const res = await adminAPI.updatePermissionGroup(editingGroup.id, {
    name,
    icon: form.icon,
    status: form.status,

  });

  setGroups(groups.map(g =>
    g.id === editingGroup.id
      ? {
          ...res.data,
          permissions_count: g.permissions_count,
          permissions: g.permissions,
        }
      : g
  ));

  toast.success('Group updated!');
} else {
        const res = await adminAPI.createPermissionGroup({
          name,
          icon: form.icon,
          status: form.status,
        });
        setGroups([...groups, res.data]);
        toast.success('Group created!');
      }
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const startEdit = (group) => {
    setEditingGroup(group);
    setForm({
      name: group.name,
      icon: group.icon || 'fas fa-folder',
      // status: group.status === 1 ? 'active' : 'inactive',
      status: Number(group.status) === 1 ? 'active' : 'inactive',
    });
    setShowForm(true);

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 100);
  };

  const remove = async (id, name) => {
    const result = await Swal.fire({
      title: 'Delete Group?',
      html: `<p>Delete <strong>"${name}"</strong>?<br><small>Permissions inside will become ungrouped.</small></p>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deletePermissionGroup(id);
      setGroups(groups.filter(g => g.id !== id));
      toast.success('Group deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot delete: group has permissions');
    }
  };

  const getIconClass = (icon) => {
    if (!icon) return 'fa-folder';
    const parts = icon.trim().split(/\s+/);
    return parts[parts.length - 1] || 'fa-folder';
  };

  const toggleExpand = (id) => {
    setExpandedGroupId(expandedGroupId === id ? null : id);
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
              {user && hasPermission('view_users') && (
            <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
               {user && hasPermission('view_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/permissions">Permissions</Link></li>
            )}
                  {user && hasPermission('view_role_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/role-permissions">Map Roles</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Groups</li>
          </ol>
        </nav>

        <div className="card shadow">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h6 className="mb-0">
              Permission Groups
            </h6>
            <button className="btn btn-light std-font" onClick={() => setShowForm(true)}>
              New Group
            </button>
          </div>

          <div className="card-body">
            {/* Search & Filter Bar */}
            <div className="row g-3 mb-4">
              <div className="col-lg-8">
                <div className="input-group">
                  <span className="input-group-text">
                   <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="search"
                    className="form-control shadow-none"
                    placeholder="Search group name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-4">
                <select
                  className="form-select shadow-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                </select>
              </div>
            </div>

            {/* Show result count */}
            <div className="mb-3">
              <small className="text-muted">
                Showing {filteredGroups.length} of {groups.length} group{filteredGroups.length !== 1 ? 's' : ''}
              </small>
            </div>

            {/* Create/Edit Form */}
            {showForm && (
              <div
                ref={formRef}
                className="border rounded p-4 mb-5 bg-light shadow-sm"
                style={{ scrollMarginTop: '120px' }}
              >
                <h5 className="mb-4">{editingGroup ? 'Edit Group' : 'Create New Group'}</h5>
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Group Name</label>
                    <input
                      type="text"
                      className="form-control shadow-none"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. User Management"
                      required
                      autoFocus
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Icon (<a target="_blan" href="https://fontawesome.com/icons">Font Awesome</a>)</label>
                    <input
                      type="text"
                      className="form-control shadow-none"
                      value={form.icon}
                      onChange={(e) => setForm({ ...form, icon: e.target.value })}
                      placeholder="fas fa-users"
                    />
                    {form.icon && (
                      <small className="text-muted d-block mt-1">
                        Preview: <i className={`fas ${getIconClass(form.icon)} ms-2`}></i>
                      </small>
                    )}
                  </div>
                  <div className="col-md-2">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select shadow-none"
                      value={form.status}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="col-12 text-end">
                    <button type="button" className="btn btn-secondary me-2" onClick={resetForm}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {editingGroup ? 'Update' : 'Create'} Group
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Groups List */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary"></div>
              </div>
            ) : filteredGroups.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-search fa-4x mb-3 opacity-25"></i>
                <p>No groups found matching your search.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filteredGroups.map((group) => {
                  const permissions = group.permissions || [];
                  const isExpanded = expandedGroupId === group.id;

                  return (
                    <div key={group.id} className="col-md-6 col-lg-4">
                      <div className="card h-100 shadow-sm border-0">
                        <div className="card-body d-flex flex-column">
                          <div className="d-flex align-items-center mb-3">
                            <i className={`fas ${getIconClass(group.icon)} fa-2x text-primary me-3`}></i>
                            <div className="flex-grow-1">
                              <h5 className="mb-1">{group.name}</h5>
                              <small className="text-muted">
                                {group.permissions_count || 0} permission{group.permissions_count !== 1 ? 's' : ''}
                              </small>
                            </div>
                          </div>

                          {/* Collapsible Permissions */}
                          {permissions.length > 0 && (
                            <div className="mt-2 mb-3">
                              <button
                                className="btn btn-sm btn-link text-decoration-none p-0 mb-2"
                                onClick={() => toggleExpand(group.id)}
                              >
                                {isExpanded ? 'Hide' : 'Show'} permissions 
                                <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} ms-1`}></i>
                              </button>

                              {isExpanded && (
                                <div className="border rounded p-3 bg-light mt-2">
                                  <div className="row row-cols-1 row-cols-md-2 g-2">
                                    {permissions.map((perm) => (
                                      <div key={perm.id} className="col">
                                        <code className="d-block text-truncate std-font">
                                          {perm.name}
                                        </code>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="mt-auto text-end pt-3 border-top">
                            <span className={`badge ${Number(group.status) === 1 ? 'bg-success' : 'bg-danger'} me-2`}>
                            {Number(group.status) === 1 ? 'Active' : 'Inactive'}
                            </span>
                            <button
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => startEdit(group)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => remove(group.id, group.name)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}