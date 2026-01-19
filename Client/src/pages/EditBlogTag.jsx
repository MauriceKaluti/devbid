import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditBlogTag() {
  const { id } = useParams(); // Get tag ID from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch existing tag on mount
  useEffect(() => {
    const fetchTag = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getBlogTag(id);
        const tag = res.data;

        setForm({
          name: tag.name || '',
        });
      } catch (err) {
        toast.error('Failed to load tag');
        // navigate('/admin/blog_tags');
      } finally {
        setLoading(false);
      }
    };

    fetchTag();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    if (!trimmedName) {
      toast.warn('Tag name is required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.updateBlogTag(id, {
        name: trimmedName,
      });

      toast.success('Blog tag updated successfully!');
      navigate('/admin/blog_tags');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update tag';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // Slug preview helper
  const generateSlug = (name) => {
    if (!name) return '—';
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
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
            <li className="breadcrumb-item"><Link to="/admin/blog_tags">Tags</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Edit Tag</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Edit Blog Tag</h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
              {/* Tag Name */}
              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Tag Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Laravel, React, Tutorial"
                  required
                  maxLength={50}
                  autoFocus
                />
                <small className="text-muted">
                  Slug: <strong>{generateSlug(form.name)}</strong>
                </small>
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/blog_tags" className="btn btn-secondary me-3">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-success"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Saving...
                    </>
                  ) : (
                    'Update Tag'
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