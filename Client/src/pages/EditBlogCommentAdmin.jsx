import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditBlogCommentAdmin() {
  const { id } = useParams(); // Comment ID from URL
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    blog_post_id: '',
    content: '',
    approved: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch comment + list of posts for dropdown
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [commentRes, postsRes] = await Promise.all([
          adminAPI.getBlogComment(id),
          adminAPI.getBlogPosts({ page: 1 }), // Only need titles for dropdown
        ]);

        const comment = commentRes.data;

        setForm({
          blog_post_id: comment.blog_post_id || '',
          content: comment.content || '',
          approved: comment.approved || false,
        });

        setPosts(postsRes.data.data || []);
      } catch (err) {
        toast.error('Failed to load comment or posts');
        navigate('/admin/blog_comments');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.blog_post_id || !form.content.trim()) {
      toast.warn('Post and content are required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.updateBlogComment(id, {
        blog_post_id: form.blog_post_id,
        content: form.content.trim(),
        approved: form.approved,
      });

      toast.success('Comment updated successfully!');
      navigate('/admin/blog_comments');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update comment';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section>
        <div className="container-fluid py-5 text-center">
          <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
            <span className="visually-hidden">Loading...</span>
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
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog_comments">Comments</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Edit Comment</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Edit Blog Comment</h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
              {/* Select Post */}
              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Blog Post <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select shadow-none"
                  value={form.blog_post_id}
                  onChange={(e) => setForm({ ...form, blog_post_id: e.target.value })}
                  required
                >
                  <option value="">-- Select a post --</option>
                  {posts.map((post) => (
                    <option key={post.id} value={post.id}>
                      {post.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Comment Content */}
              <div className="col-12">
                <label className="form-label fw-semibold">
                  Comment Content <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control shadow-none"
                  rows="8"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  required
                />
              </div>

              {/* Approved Status */}
              <div className="col-md-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="approved"
                    checked={form.approved}
                    onChange={(e) => setForm({ ...form, approved: e.target.checked })}
                  />
                  <label className="form-check-label fw-semibold" htmlFor="approved">
                    Approved (Visible on site)
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/blog_comments" className="btn btn-secondary me-3">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-success px-5"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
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