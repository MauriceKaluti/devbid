// src/components/contracts/MilestoneManagement.js
import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { milestoneAPI } from '../api';
import { useAuth } from '../context/AuthContext';

const MilestoneManagement = () => {
  const { id: contractId } = useParams();
  const {user } = useAuth();
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    due_date: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);

  useEffect(() => {
    const fetchMilestones = async () => {
      if (!user || !contractId) return;
      try {
        const res = await milestoneAPI.getMilestones(contractId);
        setMilestones(res.data);
      } catch (err) {
        setError('Failed to load milestones');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMilestones();
  }, [user, contractId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      await milestoneAPI.createMilestone(contractId, formData);
      setFormSuccess('Milestone added successfully!');

      // Refresh milestones
      const res = await milestoneAPI.getMilestones(contractId);
      setMilestones(res.data);

      // Reset form
      setFormData({
        description: '',
        amount: '',
        due_date: '',
      });
    } catch (err) {
      setFormError('Failed to add milestone');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center mt-5"><p>Loading milestones...</p></div>;
  if (error) return <div className="alert alert-danger mt-5">{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-3xl font-bold mb-4">Milestone Management for Contract #{contractId}</h1>

      <div className="card shadow mb-5">
        <div className="card-header bg-info text-white">
          <h2 className="h5 mb-0">Existing Milestones</h2>
        </div>
        <div className="card-body">
          {milestones.length === 0 ? (
            <p>No milestones yet.</p>
          ) : (
            <ul className="list-group">
              {milestones.map(milestone => (
                <li key={milestone.id} className="list-group-item">
                  <strong>{milestone.description}</strong><br />
                  Amount: KES {milestone.amount} | Status: <span className="badge bg-secondary">{milestone.status}</span>
                  {milestone.due_date && ` | Due: ${milestone.due_date}`}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2 className="h5 mb-0">Add New Milestone</h2>
        </div>
        <div className="card-body">
          {formError && <div className="alert alert-danger">{formError}</div>}
          {formSuccess && <div className="alert alert-success">{formSuccess}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea
                className="form-control"
                id="description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the milestone"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="amount" className="form-label">Amount (KES)</label>
              <input
                type="number"
                className="form-control"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="e.g., 5000"
                min="1"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="due_date" className="form-label">Due Date (Optional)</label>
              <input
                type="date"
                className="form-control"
                id="due_date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
              />
            </div>

            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={submitting}
              >
                {submitting ? 'Adding Milestone...' : 'Add Milestone'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MilestoneManagement;