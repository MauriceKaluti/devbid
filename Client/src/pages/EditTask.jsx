// src/pages/admin/EditTask.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditTask() {
  const { user, hasPermission } = useAuth();
  const { id } = useParams(); // Task ID from URL
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    project_id: '',
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    due_date: '',
    assigned_to: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [taskRes, projRes, userRes] = await Promise.all([
          adminAPI.getTask(id),
          adminAPI.getProjects(),
          adminAPI.getAllUsers(),
        ]);

        const currentTask = taskRes.data;
        setTask(currentTask);
        setProjects(projRes.data || []);
        setUsers(userRes.data || []);

        setForm({
          project_id: currentTask.project_id || '',
          title: currentTask.title || '',
          description: currentTask.description || '',
          status: currentTask.status || 'todo',
          priority: currentTask.priority || 'medium',
          due_date: currentTask.due_date ? currentTask.due_date.split('T')[0] : '',
          assigned_to: currentTask.assigned_to || '',
        });
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load task details';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.project_id || !form.title.trim()) {
      toast.warn('Project and title are required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.updateTask(id, {
        project_id: Number(form.project_id),
        title: form.title.trim(),
        description: form.description.trim() || null,
        status: form.status,
        priority: form.priority,
        due_date: form.due_date || null,
        assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
      });

      toast.success('Task updated successfully!');
      navigate('/admin/tasks');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Failed to update task';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section>
        <div className="container-fluid text-center py-12">
          <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-4 text-lg">Loading task details...</p>
        </div>
      </section>
    );
  }

  if (error && !task) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-danger text-center py-5">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_projects') && (
              <li className="breadcrumb-item"><Link to="/admin/projects">Projects</Link></li>
            )}
            {user && hasPermission('view_tasks') && (
              <li className="breadcrumb-item"><Link to="/admin/tasks">Tasks</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Edit Task</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">
              Edit Task: {task?.title || 'Loading...'}
            </h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
              {/* Project Selection */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Project <span className="text-danger">*</span></label>
                <select
                  className="form-select shadow-none"
                  value={form.project_id}
                  onChange={(e) => setForm({ ...form, project_id: e.target.value })}
                  required
                >
                  <option value="">— Select Project —</option>
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {proj.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Task Title <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Implement user authentication"
                  required
                  maxLength={255}
                />
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                  className="form-control shadow-none"
                  rows="4"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Provide details about the task..."
                />
              </div>

              {/* Status & Priority */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">Status</label>
                <select
                  className="form-select shadow-none"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Priority</label>
                <select
                  className="form-select shadow-none"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Due Date */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">Due Date</label>
                <input
                  type="date"
                  className="form-control shadow-none"
                  value={form.due_date}
                  onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                />
              </div>

              {/* Assignee */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Assign To</label>
                <select
                  className="form-select shadow-none"
                  value={form.assigned_to}
                  onChange={(e) => setForm({ ...form, assigned_to: e.target.value })}
                >
                  <option value="">— Unassigned —</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/tasks" className="btn btn-secondary me-3">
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
                      Saving...
                    </>
                  ) : (
                    'Update Task'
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