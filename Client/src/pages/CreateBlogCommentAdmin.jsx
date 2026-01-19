import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function CreateBlogCommentAdmin() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    blog_post_id: '',
    content: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    adminAPI.getBlogPosts({ page: 1 })
      .then(res => {
        setPosts(res.data.data || []);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load posts');
        setLoading(false);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.blog_post_id || !form.content.trim()) {
      toast.warn('Post and content are required');
      return;
    }

    try {
      setSubmitting(true);
      await adminAPI.createBlogComment(form);
      toast.success('Comment created');
      navigate('/admin/blog_comments');
    } catch (err) {
      toast.error('Failed to create comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border" /></div>;

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog_comments">Comments</Link></li>
            <li className="breadcrumb-item active">Create Comment</li>
          </ol>
        </nav>

        <div className="card">
          <div className="card-header bg-primary text-white">
            <h6 className="mb-0">Create New Comment</h6>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Select Post <span className="text-danger">*</span></label>
                <select
                  className="form-select"
                  value={form.blog_post_id}
                  onChange={(e) => setForm({ ...form, blog_post_id: e.target.value })}
                  required
                >
                  <option value="">-- Choose a post --</option>
                  {posts.map(post => (
                    <option key={post.id} value={post.id}>
                      {post.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Comment Content <span className="text-danger">*</span></label>
                <textarea
                  className="form-control"
                  rows="6"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  required
                />
              </div>

              <div className="text-end">
                <Link to="/admin/blog_comments" className="btn btn-secondary me-3">Cancel</Link>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Creating...' : 'Create Comment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}