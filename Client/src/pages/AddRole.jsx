import { useEffect, useState } from 'react';
import { authAPI } from '../api';
import { useAuth } from '../context/AuthContext';

export default function AddRole() {
  const { user, hasRole } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
      authAPI.getAllUsers().then(res => setUsers(res.data));
  }, [hasRole]);

  const assignRole = async (userId, role) => {
    await authAPI.assignUserRole(userId, role);
    setUsers(users.map(u => u.id === userId ? { ...u, roles: [role] } : u));
  };


  return (
  <section>
    <div className="container">
    <h1>Manage Users (Admin Only)</h1>
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Current Role</th>
          <th>Assign Role</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.roles?.[0] || 'None'}</td>
            <td>
              <select
                className="form-select"
                value={u.roles?.[0] || ''}
                onChange={(e) => assignRole(u.id, e.target.value)}
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="politician">Politician</option>
                <option value="voter">Voter</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  <section>
  );
}