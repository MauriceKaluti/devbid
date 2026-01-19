// src/components/admin/AdminCategoriesEdit.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { categoryAPI } from '../api'; // Make sure path is correct
import { toast } from 'react-toastify'; // Assuming react-toastify is installed

const AdminCategoriesEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Slug preview (generated from name)
  const [previewSlug, setPreviewSlug] = useState('');

  // Simple slugify function (no external package needed)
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

  // Fetch existing category data
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        console.log(`Fetching category with ID: ${id}`);
        const res = await categoryAPI.getCategory(id);
        console.log('Category API response:', res);

        const categoryData = res.data?.data || res.data || {};
        const categoryName = categoryData.name || '';

        if (!categoryName) {
          console.warn('No name found in response:', categoryData);
          setError('Category name not found in response');
        }

        setFormData({
          name: categoryName,
        });

        // Set initial slug preview
        setPreviewSlug(generateSlug(categoryName));
      } catch (err) {
        console.error('Fetch error:', err);
        setError(
          err.response?.data?.message ||
          'Failed to load category details. It may not exist or you lack permission.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCategory();
    } else {
      setError('Invalid category ID');
      setLoading(false);
    }
  }, [id]);

  // Update slug preview whenever name changes
  useEffect(() => {
    setPreviewSlug(generateSlug(formData.name));
  }, [formData.name]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    if (!formData.name.trim()) {
      setError('Category name is required');
      setSubmitting(false);
      return;
    }

    try {
      await categoryAPI.updateCategory(id, formData);
      setSuccess('Category updated successfully!');
      toast.success('Category updated successfully!', {
        position: 'bottom-right',
        autoClose: 4000,
      });

      // Optional: redirect after success
      setTimeout(() => {
        navigate('/admin/categories');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update category');
      console.error('Update error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section>
        <div className="container text-center py-5">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-4 fs-5">Loading category details...</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container mb-4">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8 col-xl-7">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-header bg-warning text-dark text-center py-4">
                <h3 className="mb-0 fw-bold">Edit Category</h3>
                <small className="d-block mt-2">ID: {id}</small>
              </div>

              <div className="card-body">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setError(null)}
                      aria-label="Close"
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
                      placeholder="e.g., Mobile App Development"
                      required
                      autoFocus
                    />
                    <div className="form-text text-muted mt-2">
                      Changing the name will automatically update the slug.
                    </div>

                    {/* Real-time Slug Preview */}
                    {formData.name.trim() && (
                      <div className="mt-3 p-3 bg-light rounded border">
                        <small className="text-muted d-block mb-1">Slug preview:</small>
                        <code className="fs-5">{previewSlug || '(empty)'}</code>
                      </div>
                    )}
                  </div>

                  <div className="d-grid gap-3 d-md-flex justify-content-md-end mt-5">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-5 py-3"
                      onClick={() => navigate('/admin/categories')}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-warning btn-lg px-5 py-3 fw-bold"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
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
        </div>
      </div>
    </section>
  );
};

export default AdminCategoriesEdit;