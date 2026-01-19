// src/pages/admin/CreateTaskComment.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function CreateTaskComment() {
  const { user, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get task_id from URL query param: ?task_id=5
  const queryParams = new URLSearchParams(location.search);
  const urlTaskId = queryParams.get('task_id');

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    task_id: urlTaskId || '',
    comment: '',
  });

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getTasks(); // Reuse getTasks from AdminTasks
        setTasks(res.data || []);
      } catch (err) {
        setError('Failed to load tasks');
        toast.error('Failed to load tasks for selection');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const comment = form.comment.trim();
    if (!form.task_id) {
      toast.warn('Please select a task');
      return;
    }
    if (!comment) {
      toast.warn('Comment cannot be empty');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const createdComment = await adminAPI.createTaskComment(form.task_id, {
        comment,
      });

      toast.success('Comment added successfully!');
      
      // Redirect to the task detail page (with #comments anchor if possible)
      navigate(`/admin/tasks/${form.task_id}#comments`);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Failed to add comment';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedTask = tasks.find(t => t.id == form.task_id);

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
            <li className="breadcrumb-item active" aria-current="page">Add Comment</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">
              {urlTaskId ? `Add Comment to: ${selectedTask?.title || 'Task #' + urlTaskId}` : 'Add New Task Comment'}
            </h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-4 text-lg">Loading tasks...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="row g-4">
                {/* Task Selection */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Task <span className="text-danger">*</span>
                  </label>
                  <select
                    className="form-select shadow-none"
                    value={form.task_id}
                    onChange={(e) => setForm({ ...form, task_id: e.target.value })}
                    disabled={!!urlTaskId} // Disable if task_id came from URL
                    required
                  >
                    <option value="">
                      {urlTaskId ? 'Locked to current task' : '— Select a Task —'}
                    </option>
                    {tasks.map((task) => (
                      <option key={task.id} value={task.id}>
                        {task.title} (Project: {task.project?.name || 'No Project'})
                      </option>
                    ))}
                  </select>
                  {urlTaskId && selectedTask && (
                    <small className="text-muted d-block mt-2">
                      Commenting on: <strong>{selectedTask.title}</strong> in project{' '}
                      <em>{selectedTask.project?.name || '—'}</em>
                    </small>
                  )}
                </div>

                {/* Comment */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Comment <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control shadow-none"
                    rows="8"
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    placeholder="Write your comment here..."
                    required
                    autoFocus={!urlTaskId} // Focus comment if task is pre-selected
                  />
                  <small className="text-muted">
                    Max 2000 characters • Markdown not supported
                  </small>
                </div>

                {/* Actions */}
                <div className="col-12 text-end">
                  <Link
                    to={urlTaskId ? `/tasks/${urlTaskId}#comments` : '/admin/tasks'}
                    className="btn btn-secondary me-3"
                  >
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
                        Posting...
                      </>
                    ) : (
                      'Post Comment'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}