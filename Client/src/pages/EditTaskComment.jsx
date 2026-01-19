// src/pages/admin/EditTaskComment.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditTaskComment() {
  const { user } = useAuth();
  const { commentId } = useParams(); // Comment ID from URL: /admin/task-comments/:commentId/edit
  const navigate = useNavigate();

  const [comment, setComment] = useState(null);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    comment: '',
  });

  useEffect(() => {
    const fetchComment = async () => {
      try {
        setLoading(true);
        // Assuming you have a way to fetch a single comment (with task and user)
        // If not, you can fetch via task → comments, but direct is better
        const res = await adminAPI.getTaskComment(commentId);
        const data = res.data;

        setComment(data);
        setTask(data.task || null);

        setForm({
          comment: data.comment || '',
        });
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load comment';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchComment();
  }, [commentId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedComment = form.comment.trim();
    if (!updatedComment) {
      toast.warn('Comment cannot be empty');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.updateTaskComment(comment.task_id, commentId, {
        comment: updatedComment,
      });

      toast.success('Comment updated successfully!');
      navigate(`/tasks/${comment.task_id}#comments`);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Failed to update comment';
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
          <p className="mt-4 text-lg">Loading comment...</p>
        </div>
      </section>
    );
  }

  if (error && !comment) {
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

  // Optional: Extra safety — check if current user is the author
  const isOwner = comment?.user_id === user?.id;

  if (!isOwner) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-warning text-center py-5">
            You can only edit your own comments.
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
            {task && (
              <>
                <li className="breadcrumb-item"><Link to="/admin/projects">Projects</Link></li>
                <li className="breadcrumb-item"><Link to="/admin/tasks">Tasks</Link></li>
                <li className="breadcrumb-item">
                  <Link to={`/tasks/${task.id}`}>{task.title}</Link>
                </li>
              </>
            )}
            <li className="breadcrumb-item active" aria-current="page">Edit Comment</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Edit Comment</h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {/* Context Info */}
            {task && (
              <div className="alert alert-info mb-4">
                <strong>Task:</strong>{' '}
                <Link to={`/tasks/${task.id}`} className="text-decoration-underline">
                  {task.title}
                </Link>{' '}
                {task.project && (
                  <>
                    <br />
                    <strong>Project:</strong> {task.project.name}
                  </>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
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
                  placeholder="Edit your comment..."
                  required
                  autoFocus
                />
                <small className="text-muted">
                  Max 2000 characters • You can only edit your own comments
                </small>
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link
                  to={`/tasks/${comment.task_id}#comments`}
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
                      Saving...
                    </>
                  ) : (
                    'Update Comment'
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