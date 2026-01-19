import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function CreateProject() {
  const { user, hasPermission } = useAuth();
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    start_date: '',
    end_date: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = form.name.trim();
    if (!name) {
      toast.warn('Project name is required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.createProject({
        name,
        description: form.description.trim() || null,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      });

      toast.success('Project created successfully!');
      navigate('/admin/projects');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Failed to create project';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_tasks') && (
              <li className="breadcrumb-item"><Link to="/admin/tasks">Tasks</Link></li>
            )}
            {user && hasPermission('view_permission_groups') && (
              <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_roles') && (
              <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
            {user && hasPermission('view_users') && (
              <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
            <li className="breadcrumb-item"><Link to="/admin/projects">Projects</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Create Project</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Create New Project</h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
              {/* Project Name */}
              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Project Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Website Redesign 2026"
                  required
                  maxLength={255}
                  autoFocus
                />
              </div>

              {/* Dates */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">Timeline</label>
                <div className="row g-3">
                  <div className="col-6">
                    <input
                      type="date"
                      className="form-control shadow-none"
                      value={form.start_date}
                      onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                      placeholder="Start Date"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="date"
                      className="form-control shadow-none"
                      value={form.end_date}
                      min={form.start_date}
                      onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                      placeholder="End Date"
                    />
                  </div>
                </div>
                <small className="text-muted d-block mt-2">
                  Optional — helps track project duration
                </small>
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control shadow-none"
                  rows="6"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the project goals, scope, deliverables, etc..."
                />
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/projects" className="btn btn-secondary me-3">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Creating...
                    </>
                  ) : (
                    'Create Project'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}