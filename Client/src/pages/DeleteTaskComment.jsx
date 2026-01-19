import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export default function DeleteTaskComment() {
  const { user } = useAuth();
  const { commentId } = useParams(); // From URL: /admin/task-comments/:commentId/delete
  const navigate = useNavigate();

  const [comment, setComment] = useState(null);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComment = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getTaskComment(commentId);
        const data = res.data;

        setComment(data);
        setTask(data.task || null);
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

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: 'Delete Comment?',
      html: `
        <p>Are you sure you want to delete this comment?</p>
        <p class="text-muted small mt-3">
          "<em>${comment?.comment?.substring(0, 100)}${comment?.comment?.length > 100 ? '...' : ''}</em>"
        </p>
        <p class="mt-3"><small>This action cannot be undone.</small></p>
      `,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteTaskComment(comment.task_id, commentId);

      toast.success('Comment deleted successfully');
      navigate(`/tasks/${comment.task_id}#comments`);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete comment';
      toast.error(msg);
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

  // Safety check: only allow deletion by author
  const isOwner = comment?.user_id === user?.id;

  if (!isOwner) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-warning text-center py-5">
            You can only delete your own comments.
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
            <li className="breadcrumb-item active" aria-current="page">Delete Comment</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-danger text-white border-0">
            <h6 className="mb-0 font-semibold">
              <i className="fas fa-exclamation-triangle me-2"></i>
              Delete Comment
            </h6>
          </div>

          <div className="card-body">
            {/* Context Info */}
            {task && (
              <div className="alert alert-light border mb-4">
                <strong>Task:</strong>{' '}
                <Link to={`/tasks/${task.id}`} className="text-decoration-underline">
                  {task.title}
                </Link>
                <br />
                {task.project && (
                  <>
                    <strong>Project:</strong> {task.project.name}
                  </>
                )}
                <br />
                <strong>Author:</strong> {comment?.user?.name || 'You'}
                <br />
                <strong>Posted:</strong>{' '}
                {new Date(comment?.created_at).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            )}

            {/* Comment Preview */}
            <div className="bg-light p-4 rounded mb-4 border">
              <p className="mb-0 text-gray-800">
                "{comment?.comment}"
              </p>
            </div>

            <div className="alert alert-danger">
              <i className="fas fa-info-circle me-2"></i>
              This comment will be permanently deleted and cannot be recovered.
            </div>

            {/* Actions */}
            <div className="text-end">
              <Link
                to={`/tasks/${comment.task_id}#comments`}
                className="btn btn-secondary me-3"
              >
                Cancel
              </Link>
              <button
                onClick={handleDelete}
                className="btn btn-danger"
              >
                <i className="fas fa-trash-alt me-2"></i>
                Delete Comment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}