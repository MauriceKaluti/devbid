import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminAPI } from '../api';

export default function AdminUserPermissions() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI
      .getUserPermissions(id)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  return (
    <section>
      <div className="container">
        {/* Breadcrumb – always visible */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/users">All Users</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/roles">All Roles</Link></li>
            <li className="breadcrumb-item active" aria-current="page">User Permissions</li>
          </ol>
        </nav>

        <div className="card shadow">
          {/* Header – shows name only when data is ready, otherwise a nice loading text */}
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">
              {loading ? 'Loading user permissions…' : `Permissions for ${data.user.name}`}
            </h4>
          </div>

          <div className="card-body">
            {loading ? (
              /* Spinner centered in the card body */
              <div className="text-center py-5">
                <div className="spinner-border text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="col-md-12">
                <h5>Current Permissions</h5>
                <div className="border rounded p-3 bg-light" style={{ minHeight: '500px' }}>
                  {data.permissions_via_roles.length === 0 ? (
                    <p className="text-muted">No permissions assigned</p>
                  ) : (
                    <ul className="list-group list-group-flush">
                      {data.permissions_via_roles.map((p) => (
                        <li
                          key={`role-${p}`}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >
                          <span>{p}</span>
                          <span className="badge bg-success rounded-pill">From Role</span>
                        </li>
                      ))}
                    </ul>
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