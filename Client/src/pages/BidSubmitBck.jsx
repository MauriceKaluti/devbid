// src/components/bids/BidSubmit.js
import React, { useState } from 'react';
import { bidAPI } from '../api';
import { useParams, useNavigate } from 'react-router-dom';

const BidSubmit = () => {
  const { id: jobId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: '',
    timeline: '',
    proposal: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Basic client-side validation
    if (!formData.amount || !formData.timeline || !formData.proposal.trim()) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      await bidAPI.createBid({
        job_id: jobId,
        amount: formData.amount,
        timeline: formData.timeline,
        proposal: formData.proposal,
      });

      setSuccess('Bid submitted successfully!');
      // Reset form after success
      setFormData({
        amount: '',
        timeline: '',
        proposal: '',
      });

      // Redirect after a short delay to show success message
      setTimeout(() => {
        navigate(`/jobs/${jobId}`);
      }, 2000);
    } catch (err) {
      setError('Failed to submit bid. Please try again.');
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
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Submit Bid for Job #{jobId}</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">Bid Amount (KES)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="e.g., 15000"
                    min="1"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="timeline" className="form-label">Timeline (Days)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    placeholder="e.g., 7"
                    min="1"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="proposal" className="form-label">Proposal / Cover Letter</label>
                  <textarea
                    className="form-control"
                    id="proposal"
                    name="proposal"
                    rows="6"
                    value={formData.proposal}
                    onChange={handleChange}
                    placeholder="Explain why you're the best fit for this job..."
                    required
                  />
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button
                    type="button"
                    className="btn btn-outline-secondary me-md-2"
                    onClick={() => navigate(`/jobs/${jobId}`)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Submitting Bid...' : 'Submit Bid'}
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

export default BidSubmit;