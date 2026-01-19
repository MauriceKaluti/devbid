// src/components/bids/BidSubmit.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { publicJobAPI, bidAPI } from '../api'; // Adjust imports
import { toast } from 'react-toastify';

const BidSubmit = () => {
  const { id: jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [formData, setFormData] = useState({
    amount: 0,       // Start at 0 so slider can be moved from min
    timeline: 1,
    proposal: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch job details to enforce constraints
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await publicJobAPI.getPublicJob(jobId);
        setJob(res.data);

        // Pre-fill sensible defaults
        const suggestedAmount = res.data.budget ? Math.max(1000, Math.floor(res.data.budget * 0.7)) : 0;
        setFormData(prev => ({
          ...prev,
          amount: suggestedAmount,
          timeline: 7,
        }));
      } catch (err) {
        setError('Failed to load job details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  // Calculate days remaining until deadline
  const daysUntilDeadline = job?.deadline
    ? Math.max(1, Math.ceil(
        (new Date(job.deadline) - new Date()) / (1000 * 60 * 60 * 24)
      ))
    : 30;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    // Validation
    if (Number(formData.amount) <= 0) {
      setError('Bid amount must be greater than 0 KES');
      setSubmitting(false);
      return;
    }
    if (Number(formData.amount) > Number(job?.budget || Infinity)) {
      setError(`Bid cannot exceed job budget of KES ${Number(job.budget).toLocaleString()}`);
      setSubmitting(false);
      return;
    }

    if (Number(formData.timeline) < 1) {
      setError('Timeline must be at least 1 day');
      setSubmitting(false);
      return;
    }
    if (Number(formData.timeline) > daysUntilDeadline) {
      setError(`Timeline cannot exceed remaining days (${daysUntilDeadline}) until deadline`);
      setSubmitting(false);
      return;
    }

    if (!formData.proposal.trim()) {
      setError('Proposal is required');
      setSubmitting(false);
      return;
    }

    try {
      await bidAPI.createBid({
        job_id: jobId,
        amount: formData.amount,
        timeline: formData.timeline,
        proposal: formData.proposal,
      });

      toast.success('Bid submitted successfully!', {
        position: 'top-right',
        autoClose: 4000,
      });

      setSuccess('Bid submitted successfully!');
      setTimeout(() => {
        navigate(`/jobs/${jobId}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit bid. Please try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Disable submit if amount is 0
  const isSubmitDisabled = submitting || Number(formData.amount) <= 0;

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="mt-4">Loading job details...</h4>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger shadow-sm p-5 rounded-4">
          <h4 className="mb-4">{error || 'Job not found'}</h4>
          <button className="btn btn-outline-primary btn-lg px-5" onClick={() => navigate(`/jobs/${jobId}`)}>
            ← Back to Job
          </button>
        </div>
      </div>
    );
  }

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-8">
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
              {/* Header */}
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-1 fw-bold">Submit Your Bid</h3>
                <h5 className="mb-0">Job: {job.title}</h5>
              </div>

              <div className="card-body p-5">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError(null)}></button>
                  </div>
                )}

                {success && (
                  <div className="alert alert-success alert-dismissible fade show" role="alert">
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Budget Section */}
                  <div className="mb-5">
                    <label className="form-label fw-bold fs-5">
                      Your Bid Amount (KES) <span className="text-danger">*</span>
                    </label>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <input
                        type="range"
                        className="form-range flex-grow-1"
                        min={0}
                        max={job.budget || 100000}
                        step={50}
                        name="amount"
                        value={formData.amount || 0}
                        onChange={handleChange}
                      />
                      <input
                        type="number"
                        className="form-control w-50 text-center"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        min={0}
                        max={job.budget || 100000}
                        step={50}
                        placeholder="0"
                        required
                      />
                    </div>
                    <div className="d-flex justify-content-between small text-muted">
                      <span>0 KES</span>
                      <span>Max: KES {Number(job.budget).toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Timeline Section */}
                  <div className="mb-5">
                    <label className="form-label fw-bold fs-5">
                      Your Timeline (Days) <span className="text-danger">*</span>
                    </label>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <input
                        type="range"
                        className="form-range flex-grow-1"
                        min={1}
                        max={daysUntilDeadline}
                        step={1}
                        name="timeline"
                        value={formData.timeline || 1}
                        onChange={handleChange}
                      />
                      <input
                        type="number"
                        className="form-control w-50 text-center"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        min={1}
                        max={daysUntilDeadline}
                        placeholder="1"
                        required
                      />
                    </div>
                    <small className="text-muted d-block">
                      {daysUntilDeadline <= 1
                        ? 'Deadline has passed — minimal timeline required'
                        : `Max allowed: ${daysUntilDeadline} days remaining until ${new Date(job.deadline).toLocaleDateString()}`}
                    </small>
                  </div>

                  {/* Proposal */}
                  <div className="mb-5">
                    <label htmlFor="proposal" className="form-label fw-bold fs-5">
                      Your Proposal / Cover Letter <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control form-control-lg"
                      id="proposal"
                      name="proposal"
                      rows="7"
                      value={formData.proposal}
                      onChange={handleChange}
                      placeholder="Tell the client why you're the best fit for this job, your approach, and any relevant experience..."
                      required
                    />
                  </div>

                  {/* Submit Buttons */}
                  <div className="d-grid gap-3 d-md-flex justify-content-md-end mt-5">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-5 py-3"
                      onClick={() => navigate(`/jobs/${jobId}`)}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg px-5 py-3 fw-bold"
                      disabled={isSubmitDisabled}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Submitting Bid...
                        </>
                      ) : (
                        'Submit Bid'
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

export default BidSubmit;