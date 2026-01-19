// src/components/reviews/ReviewForm.js
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { reviewAPI } from '../api'; // Adjusted path to match other components (change if needed)

const ReviewForm = () => {
  const location = useLocation();
  const [formData, setFormData] = useState({
    job_id: '',
    reviewed_id: '',
    rating: '',
    comment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Pre-fill form if state is passed from navigation (e.g., from JobDetail or Contract page)
  useEffect(() => {
    if (location.state) {
      const { jobId, reviewedId } = location.state;
      setFormData(prev => ({
        ...prev,
        job_id: jobId || '',
        reviewed_id: reviewedId || '',
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await reviewAPI.createReview(formData);
      setSuccess('Review submitted successfully!');
      // Optionally reset rating/comment but keep job_id/reviewed_id if desired
      setFormData(prev => ({ ...prev, rating: '', comment: '' }));
    } catch (err) {
      setError('Failed to submit review. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Submit a Review</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="job_id" className="form-label">Job ID</label>
                  <input
                    type="text"
                    className="form-control"
                    id="job_id"
                    name="job_id"
                    value={formData.job_id}
                    onChange={handleChange}
                    placeholder="Job ID"
                    readOnly // Prevent manual editing when pre-filled
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="reviewed_id" className="form-label">User Being Reviewed (ID)</label>
                  <input
                    type="text"
                    className="form-control"
                    id="reviewed_id"
                    name="reviewed_id"
                    value={formData.reviewed_id}
                    onChange={handleChange}
                    placeholder="Reviewed User ID"
                    readOnly // Prevent manual editing when pre-filled
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="rating" className="form-label">Rating (1-5)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    min="1"
                    max="5"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="comment" className="form-label">Comment (Optional)</label>
                  <textarea
                    className="form-control"
                    id="comment"
                    name="comment"
                    rows="4"
                    value={formData.comment}
                    onChange={handleChange}
                    placeholder="Write your review here..."
                  />
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                  >
                    {loading ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewForm;