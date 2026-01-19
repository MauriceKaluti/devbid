// src/pages/JobUpdate.jsx  (or src/components/jobs/JobUpdate.jsx)
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobAPI, categoryAPI } from '../api';
import { toast } from 'react-toastify';

const JobUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    deadline: '',
    category_id: '',
    status: 'open',
    image: null,
  });

  const [currentImage, setCurrentImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError] = useState(null);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const jobRes = await jobAPI.getJob(id);
        const job = jobRes.data;

        setFormData({
          title: job.title || '',
          description: job.description || '',
          budget: job.budget || '',
          deadline: job.deadline ? job.deadline.split('T')[0] : '',
          category_id: job.category_id || '',
          status: job.status || 'open',
          image: null,
        });

        if (job.image) {
          const imgUrl = job.image_url || `/images/jobs/${job.image}`;
          setCurrentImage(imgUrl);
          setImagePreview(imgUrl);
        }

        const catsRes = await categoryAPI.getCategories();
        const catData = catsRes.data?.data || catsRes.data || [];
        setCategories(Array.isArray(catData) ? catData : []);
      } catch (err) {
        console.error(err);
        setError('Failed to load job details');
        toast.error('Failed to load job');
      } finally {
        setLoading(false);
        setLoadingCategories(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      toast.error('Image must be less than 3MB');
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
    handleImageChange(file);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleClick = () => fileInputRef.current.click();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    setError(null);

    const payload = new FormData();
    payload.append('title', formData.title);
    payload.append('description', formData.description);
    payload.append('budget', formData.budget);
    payload.append('deadline', formData.deadline);
    payload.append('category_id', formData.category_id);
    payload.append('status', formData.status);

    if (formData.image) {
      payload.append('image', formData.image);
    }

    payload.append('_method', 'PUT');

    try {
      await jobAPI.updateJob(id, payload);
      toast.success('Job updated successfully!');
      navigate(`/jobs/${id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update job');
      toast.error('Update failed');
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (loading) {
    return (
    <section>
      <div className="container text-center">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="mt-4">Loading job details...</h4>
      </div>
    </section>
    );
  }

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-8">
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-0 fw-bold">Edit Job</h3>
              </div>

              <div className="card-body p-5">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError(null)}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="title" className="form-label fw-bold fs-5">
                      Job Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="description" className="form-label fw-bold fs-5">
                      Description <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control form-control-lg"
                      id="description"
                      name="description"
                      rows="6"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="budget" className="form-label fw-bold fs-5">
                      Budget (KES) <span className="text-danger">*</span>
                    </label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      min="100"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="deadline" className="form-label fw-bold fs-5">
                      Deadline <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      id="deadline"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="category_id" className="form-label fw-bold fs-5">
                      Category <span className="text-danger">*</span>
                    </label>
                    {loadingCategories ? (
                      <div className="text-muted">Loading categories...</div>
                    ) : (
                      <select
                        className="form-select form-select-lg"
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
                    <label htmlFor="status" className="form-label fw-bold fs-5">
                      Status
                    </label>
                    <select
                      className="form-select form-select-lg"
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="open">Open</option>
                      <option value="closed">Closed</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="mb-5">
                    <label className="form-label fw-bold fs-5">Job Image (optional)</label>
                    <div
                      className={`border-2 border-dashed rounded-4 p-5 text-center cursor-pointer transition-all ${
                        imagePreview ? 'border-primary bg-primary-subtle' : 'border-muted hover-border-primary'
                      }`}
                      onClick={handleClick}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                    >
                      {imagePreview ? (
                        <div>
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="img-fluid rounded mb-3"
                            style={{ maxHeight: '200px' }}
                          />
                          <p className="text-muted mb-0">Click or drag to change image</p>
                        </div>
                      ) : currentImage ? (
                        <div>
                          <img
                            src={currentImage}
                            alt="Current"
                            className="img-fluid rounded mb-3"
                            style={{ maxHeight: '200px' }}
                          />
                          <p className="text-muted mb-0">Current image • Click or drag to replace</p>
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

                  <div className="d-grid gap-3 d-md-flex justify-content-md-end">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-5 py-3"
                      onClick={() => navigate(`/jobs/${id}`)}
                      disabled={loadingSubmit}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg px-5 py-3 fw-bold"
                      disabled={loadingSubmit}
                    >
                      {loadingSubmit ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Updating...
                        </>
                      ) : (
                        'Update Job'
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

export default JobUpdate;