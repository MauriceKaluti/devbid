import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { toast } from 'react-toastify'; // Make sure you have react-toastify installed
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoles() {
  const {user, hasRole, hasPermission } = useAuth();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newRole, setNewRole] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    adminAPI.getRoles().then(res => {
      setRoles(res.data);
      setLoading(false);
    });
  }, []);

  const createRole = async () => {
    if (!newRole.trim()) return;
    const res = await adminAPI.createRole(newRole.trim());
    setRoles([...roles, res.data]);
    setNewRole('');
  };

  const updateRole = async (id) => {
    const res = await adminAPI.updateRole(id, editName);
    setRoles(roles.map(r => r.id === id ? res.data : r));
    setEditingId(null);
  };

  // const deleteRole = async (id) => {
  //   await adminAPI.deleteRole(id);
  //   setRoles(roles.filter(r => r.id !== id));
  // };

const deleteRole = async (id, roleName) => {
  if (!confirm(`Are you sure you want to delete the role "${roleName}"?`)) {
    return;
  }

  try {
    await adminAPI.deleteRole(id);
    
    // Success!
    setRoles(roles.filter(r => r.id !== id));
    toast.success(`Role "${roleName}" deleted successfully!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

  } catch (error) {
    const message = error.response?.data?.message || 'Failed to delete role';

    // Special handling for your custom messages
    if (message.includes('assigned to one or more users')) {
      toast.error(`Cannot delete "${roleName}" — it's assigned to users!`, {
        position: "top-center",
        autoClose: 5000,
        style: { background: '#991b1b', color: 'white' },
      });
    } else if (message.includes('admin')) {
      toast.warn(`The "admin" role cannot be deleted.`, {
        position: "top-center",
        autoClose: 4000,
      });
    } else {
      toast.error(message);
    }
  }
};

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_users') && (
            <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
               {user && hasPermission('view_permission_groups') && (
            <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
               {user && hasPermission('view_role_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/role-permissions">Map Roles</Link></li>
            )}
              {user && hasPermission('view_permissions') && (
            <li className="breadcrumb-item"><Link to="/admin/permissions">Permissions</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Roles</li>
          </ol>
        </nav>
        <div className="card shadow">
          <div className="card-header bg-success text-white">
            <h6>Manage Roles</h6>
          </div>
          <div className="card-body">
            <div className="input-group mb-4">
              <input
                className="form-control shadow-none"
                placeholder="New role name..."
                value={newRole}
                onChange={e => setNewRole(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && createRole()}
              />
              <button className="btn btn-success" onClick={createRole}>Add Role</button>
            </div>

            {loading ? (
              <div className="text-center py-5"><div className="spinner-border text-success"></div></div>
            ) : (
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Role Name</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map(role => (
                    <tr key={role.id}>
                      <td>
                        {editingId === role.id ? (
                          <input
                            className="form-control"
                            value={editName}
                            onChange={e => setEditName(e.target.value)}
                            onKeyPress={e => e.key === 'Enter' && updateRole(role.id)}
                          />
                        ) : (
                          <strong>{role.name}</strong>
                        )}
                      </td>
                      <td>
                        {editingId === role.id ? (
                          <>
                            <button className="btn btn-sm btn-primary me-2" onClick={() => updateRole(role.id)}>Save</button>
                            <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                          </>
                        ) : (
                          <>
                            <button className="btn btn-sm btn-warning me-2" onClick={() => { setEditingId(role.id); setEditName(role.name); }}>
                              Edit
                            </button>
                            {role.name !== 'admin' && (
                              // <button className="btn btn-sm btn-danger" onClick={() => deleteRole(role.id)}>
                              //   Delete
                              // </button>

                            <button
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteRole(role.id, role.name)} 
                            >
                            Delete </button>
                            )}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}