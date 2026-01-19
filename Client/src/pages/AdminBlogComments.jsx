import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

export default function AdminBlogComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getBlogComments();
      setComments(res.data.data || []);
    } catch (err) {
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveBlogComment(id);
      setComments(comments.map(c => c.id === id ? { ...c, approved: true } : c));
      toast.success('Comment approved');
    } catch (err) {
      toast.error('Failed to approve comment');
    }
  };

  // NEW: Unapprove / Suspend comment
  const handleUnapprove = async (id) => {
    try {
      await adminAPI.unapproveBlogComment(id); // ← New dedicated endpoint
      setComments(comments.map(c => c.id === id ? { ...c, approved: false } : c));
      toast.success('Comment suspended/unapproved');
    } catch (err) {
      toast.error('Failed to suspend comment');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Comment?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      confirmButtonText: 'Yes, Delete',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteBlogComment(id);
      setComments(comments.filter(c => c.id !== id));
      toast.success('Comment deleted');
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item active">Comments</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0 d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Manage Blog Comments ({comments.length})</h6>
            <Link to="/admin/blog_comment/create" className="btn btn-light btn-sm">
              <i className="fas fa-plus me-2"></i>New Comment
            </Link>
          </div>

          <div className="card-body">
            {comments.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="fas fa-comments fa-4x mb-3 opacity-50"></i>
                <p>No comments yet</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Post</th>
                      <th>Author</th>
                      <th>Content</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comments.map(comment => (
                      <tr key={comment.id}>
                        <td>
                          <Link to={`/admin/blog/${comment.post.id}/edit`} className="text-decoration-none">
                            {comment.post.title}
                          </Link>
                        </td>
                        <td>{comment.author?.name || 'Unknown'}</td>
                        <td className="text-truncate" style={{ maxWidth: '300px' }}>
                          {comment.content}
                        </td>
                        <td>
                          <span className={`badge ${comment.approved ? 'bg-success' : 'bg-warning'}`}>
                            {comment.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                        <td>{new Date(comment.created_at).toLocaleDateString()}</td>
                        <td className="text-center">
                          {/* Approve Button - only if pending */}
                          {!comment.approved && (
                            <button
                              onClick={() => handleApprove(comment.id)}
                              className="btn btn-sm btn-success me-2"
                              title="Approve comment"
                            >
                              <i className="fas fa-check"></i> Approve
                            </button>
                          )}

                          {/* Unapprove / Suspend Button - only if approved */}
                          {comment.approved && (
                            <button
                              onClick={() => handleUnapprove(comment.id)}
                              className="btn btn-sm btn-warning me-2"
                              title="Suspend/Unapprove comment"
                            >
                              <i className="fas fa-ban"></i> Suspend
                            </button>
                          )}

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(comment.id)}
                            className="btn btn-sm btn-danger"
                            title="Delete comment"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}