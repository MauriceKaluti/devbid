import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditBlogComment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ content: '', approved: false });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchComment = async () => {
      try {
        const res = await adminAPI.getBlogComment(id);
        setForm({
          content: res.data.content,
          approved: res.data.approved,
        });
      } catch (err) {
        toast.error('Failed to load comment');
      } finally {
        setLoading(false);
      }
    };
    fetchComment();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await adminAPI.updateBlogComment(id, form);
      toast.success('Comment updated');
      navigate('/admin/blog_comments');
    } catch (err) {
      toast.error('Failed to update comment');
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
            <li className="breadcrumb-item active">Edit Comment</li>
          </ol>
        </nav>

        <div className="card">
          <div className="card-header bg-primary text-white">
            <h6 className="mb-0">Edit Comment</h6>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Content</label>
                <textarea
                  className="form-control"
                  rows="6"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={form.approved}
                  onChange={(e) => setForm({ ...form, approved: e.target.checked })}
                />
                <label className="form-check-label">Approved</label>
              </div>
              <div className="text-end">
                <Link to="/admin/blog_comments" className="btn btn-secondary me-3">Cancel</Link>
                <button type="submit" className="btn btn-success" disabled={submitting}>
                  {submitting ? 'Saving...' : 'Update Comment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}