// src/components/admin/AdminCategoriesCreate.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { categoryAPI } from '../api'; // Adjust path if needed
import { toast } from 'react-toastify';

const AdminCategoriesCreate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
  });

  const [previewSlug, setPreviewSlug] = useState(''); // Real-time slug preview

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Simple slugify function (no external package)
  const generateSlug = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')           // Replace spaces with -
      .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
      .replace(/\-\-+/g, '-')         // Replace multiple - with single -
      .replace(/^-+/, '')             // Trim - from start
      .replace(/-+$/, '');            // Trim - from end
  };

  // Update slug preview whenever name changes
  useEffect(() => {
    setPreviewSlug(generateSlug(formData.name));
  }, [formData.name]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!formData.name.trim()) {
      setError('Category name is required');
      setLoading(false);
      return;
    }

    try {
      await categoryAPI.createCategory(formData);
      setSuccess('Category created successfully!');

      toast.success('Category created successfully!', {
        position: 'top-center',
        autoClose: 4000,
      });

      // Optional: redirect after success (uncomment if you want auto-redirect)
      setTimeout(() => {
        navigate('/admin/categories');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create category');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow border-0 rounded-4">
              <div className="card-header bg-success text-white text-center py-4">
                <h3 className="mb-0 fw-bold">Create New Category</h3>
              </div>

              <div className="card-body p-5">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setError(null)}
                    ></button>
                  </div>
                )}

                {success && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label fw-bold fs-5">
                      Category Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Web Development, Graphic Design"
                      required
                      autoFocus
                    />
                    <div className="form-text text-muted mt-2">
                      This name will be used in job listings and filters.
                    </div>

                    {/* Real-time Slug Preview */}
                    {formData.name.trim() && (
                      <div className="mt-4 p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1 fw-bold">Slug preview:</small>
                        <code className="fs-5">{previewSlug || '(empty)'}</code>
                      </div>
                    )}
                  </div>

                  <div className="d-grid gap-3 d-md-flex justify-content-md-end mt-5">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-5 py-3"
                      onClick={() => navigate('/admin/categories')}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-success btn-lg px-5 py-3 fw-bold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Creating...
                        </>
                      ) : (
                        'Create Category'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminCategoriesCreate;