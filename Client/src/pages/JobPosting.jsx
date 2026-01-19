// src/components/jobs/JobPosting.js
import React, { useState, useEffect, useRef } from 'react';
import { jobAPI, categoryAPI } from '../api'; // Make sure path is correct
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; // ← add this if you're using it (like in edit)

const JobPosting = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    deadline: '',
    category_id: '',
    image: null,           // ← added
  });

const [isDragging, setIsDragging] = useState(false);

  const [imagePreview, setImagePreview] = useState(null); // ← added

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);

  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const fileInputRef = useRef(null); // ← added
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryAPI.getCategories();
        console.log('Categories API response:', res);

        const data = res.data?.data || res.data || [];
        if (!Array.isArray(data)) {
          throw new Error('Categories response is not an array');
        }

        setCategories(data);
      } catch (err) {
        console.error('Failed to load categories:', err);
        setCategoriesError('Could not load categories. Please try again later.');
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ── Image handling (same logic as JobUpdate) ───────────────────────────────
  const handleImageChange = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error?.('Please upload an image file') || alert('Please upload an image file');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      toast.error?.('Image must be less than 3MB') || alert('Image must be less than 3MB');
      return;
    }

    setFormData((prev) => ({ ...prev, image: file }));

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleImageChange(file);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleClick = () => fileInputRef.current?.click();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    setSubmitError(null);

    try {
      const payload = new FormData();
      payload.append('title', formData.title);
      payload.append('description', formData.description);
      payload.append('budget', formData.budget);
      payload.append('deadline', formData.deadline);
      payload.append('category_id', formData.category_id);

      if (formData.image) {
        payload.append('image', formData.image);
      }

      await jobAPI.createJob(payload);   // ← must accept FormData

      navigate('/jobs');
      toast.success?.('Job posted successfully!') || alert('Job posted!');
    } catch (err) {
      console.error('Job post error:', err);
      const msg = err.response?.data?.message || 'Failed to post job. Please check your input.';
      setSubmitError(msg);
      toast.error?.(msg);
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            <div className="card shadow border-0">
              <div className="card-header bg-primary text-white text-center">
                <h3 className="mb-0">Post a New Job</h3>
              </div>

              <div className="card-body p-4">
                {submitError && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {submitError}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setSubmitError(null)}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Title */}
                  <div className="mb-4">
                    <label htmlFor="title" className="form-label fw-bold">
                      Job Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control shadow-none"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g., Senior React Developer Needed"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <label htmlFor="description" className="form-label fw-bold">
                      Description <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control shadow-none"
                      id="description"
                      name="description"
                      rows="6"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Detailed job description, responsibilities, requirements..."
                      required
                    ></textarea>
                  </div>

                  {/* Budget */}
                  <div className="mb-4">
                    <label htmlFor="budget" className="form-label fw-bold">
                      Budget (KES) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control shadow-none"
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      placeholder="e.g., 45000"
                      min="100"
                      required
                    />
                  </div>

                  {/* Deadline */}
                  <div className="mb-4">
                    <label htmlFor="deadline" className="form-label fw-bold">
                      Deadline <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      className="form-control shadow-none"
                      id="deadline"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Category */}
                  <div className="mb-4">
                    <label htmlFor="category_id" className="form-label fw-bold">
                      Category <span className="text-danger">*</span>
                    </label>

                    {loadingCategories ? (
                      <div className="text-muted">Loading categories...</div>
                    ) : categoriesError ? (
                      <div className="alert alert-warning">{categoriesError}</div>
                    ) : (
                      <select
                        className="form-select"
                        id="category_id"
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        required
                      >
                        <option value="">-- Select a Category --</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="mb-5">
                    <label className="form-label fw-bold">Job Image (optional)</label>
                      <div
                        className={`border border-2 border-dashed rounded p-5 text-center cursor-pointer transition-all
                          ${imagePreview 
                            ? 'border-primary bg-primary bg-opacity-10' 
                            : 'border-secondary hover:border-primary'
                          }`}
                        onClick={handleClick}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        role="button"
                        tabIndex={0}
                      >
                        {/* Your inner content here (preview / icon / text) */}
                        {imagePreview ? (
                          <div>
                            <img
                              src={imagePreview}
                              alt="Preview"
                              className="img-fluid rounded mb-3"
                              style={{ maxHeight: '200px' }}
                            />
                            <p className="text-muted mb-0 small">Click or drag to change image</p>
                          </div>
                        ) : (
                          <>
                            <i className="bi bi-cloud-upload fs-1 text-primary mb-3 d-block"></i>
                            <p className="mb-1 fw-bold">Drag & drop your image here</p>
                            <p className="text-muted small mb-2">or click to browse</p>
                            <small className="text-muted">JPEG, PNG, JPG, WEBP • Max 3MB</small>
                          </>
                        )}

                        <input
                          type="file"
                          ref={fileInputRef}
                          className="d-none"
                          accept="image/jpeg,image/png,image/jpg,image/webp"
                          onChange={(e) => handleImageChange(e.target.files[0])}
                        />
                      </div>
                  </div>

                  {/* Submit Button */}
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loadingSubmit || loadingCategories}
                    >
                      {loadingSubmit ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Posting...
                        </>
                      ) : (
                        'Post Job'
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

export default JobPosting;