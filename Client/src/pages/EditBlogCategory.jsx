import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function EditBlogCategory() {
  const { id } = useParams(); // Get category ID from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    description: '',
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch existing category on mount
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getBlogCategory(id);
        const category = res.data;

        setForm({
          name: category.name || '',
          description: category.description || '',
        });
      } catch (err) {
        toast.error('Failed to load category');
        navigate('/admin/blog_categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    if (!trimmedName) {
      toast.warn('Category name is required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.updateBlogCategory(id, {
        name: trimmedName,
        description: form.description.trim() || null,
      });

      toast.success('Blog category updated successfully!');
      navigate('/admin/blog_categories');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update category';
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
            <li className="breadcrumb-item"><Link to="/admin/blog/categories">Categories</Link></li>
            <li className="breadcrumb-item active" aria-current="page">Edit Category</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Edit Blog Category</h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="row g-4">
              {/* Category Name */}
              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Category Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control shadow-none"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Tutorials, Announcements, Case Studies"
                  required
                  maxLength={100}
                  autoFocus
                />
                <small className="text-muted">
                  Slug: <strong>{generateSlug(form.name)}</strong>
                </small>
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label fw-semibold">Description (Optional)</label>
                <textarea
                  className="form-control shadow-none"
                  rows="4"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of what this category is for..."
                />
              </div>

              {/* Actions */}
              <div className="col-12 text-end">
                <Link to="/admin/blog/categories" className="btn btn-secondary me-3">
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
                    'Update Category'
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