import { useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function CreateBlogTag() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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

      await adminAPI.createBlogTag({
        name: trimmedName,
      });

      toast.success('Blog tag created successfully!');
      navigate('/admin/blog_tags');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create tag';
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
      .replace(/[^a-z0-9\s-]/g, '')     // Remove special chars
      .replace(/\s+/g, '-')             // Replace spaces with -
      .replace(/-+/g, '-')              // Replace multiple - with single -
      .replace(/^-+|-+$/g, '');         // Trim - from start/end
  };

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog">Blog</Link></li>
            <li className="breadcrumb-item"><Link to="/admin/blog_tags">Tags</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Create Tag</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Create New Blog Tag</h6>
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
                  placeholder="e.g. Laravel, React, Tutorial, JavaScript"
                  required
                  maxLength={50}
                  autoFocus
                />
                <small className="text-muted">
                  Slug will be auto-generated: <strong>{generateSlug(form.name)}</strong>
                </small>
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/blog_tags" className="btn btn-secondary me-3">
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Creating...
                    </>
                  ) : (
                    'Create Tag'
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