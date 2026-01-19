// src/components/payments/PaymentProcessing.js
import React, { useState, useEffect } from 'react';
import { paymentAPI } from '../api';

const PaymentProcessing = () => {
  const [milestoneId, setMilestoneId] = useState('');
  const [milestone, setMilestone] = useState(null); // To store fetched milestone details
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingMilestone, setFetchingMilestone] = useState(false);
  const [polling, setPolling] = useState(false);
  const [checkoutRequestId, setCheckoutRequestId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch milestone details (including amount) when milestoneId changes
  useEffect(() => {
    const fetchMilestone = async () => {
      if (!milestoneId) {
        setMilestone(null);
        return;
      }
      setFetchingMilestone(true);
      try {
        const res = await paymentAPI.getMilestone(milestoneId); // Assume this endpoint exists
        setMilestone(res.data);
      } catch (err) {
        setError('Failed to fetch milestone details');
        setMilestone(null);
      } finally {
        setFetchingMilestone(false);
      }
    };
    fetchMilestone();
  }, [milestoneId]);

  // Polling for payment status
  useEffect(() => {
    if (!checkoutRequestId || !polling) return;

    const interval = setInterval(async () => {
      try {
        const res = await paymentAPI.checkMpesaStatus(checkoutRequestId);
        setPaymentStatus(res.data.status);

        if (res.data.status === 'Completed') {
          setSuccess('Payment completed successfully!');
          setPolling(false);
          clearInterval(interval);
        } else if (res.data.status === 'Failed' || res.data.status === 'Cancelled') {
          setError(`Payment ${res.data.status.toLowerCase()}`);
          setPolling(false);
          clearInterval(interval);
        }
      } catch (err) {
        console.error('Polling error:', err);
      }
    }, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, [checkoutRequestId, polling]);

  const handleInitiatePayment = async (e) => {
    e.preventDefault();
    if (!milestoneId || !phoneNumber || !milestone) {
      setError('Please provide valid milestone ID and phone number');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    setPaymentStatus('');
    setCheckoutRequestId(null);

    try {
      const response = await paymentAPI.initiateMpesaPayment({
        milestone_id: milestoneId,
        phone_number: `254${phoneNumber}`, // Format as 254...
        amount: milestone.amount, // Send amount from fetched milestone
      });

      if (response.data.success) {
        setSuccess('Payment request sent! Check your phone to complete with M-PESA PIN.');
        setCheckoutRequestId(response.data.checkout_request_id);
        setPolling(true);
        setPaymentStatus('Pending');
      } else {
        setError(response.data.message || 'Failed to initiate payment');
      }
    } catch (err) {
      setError('Failed to initiate M-PESA payment');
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
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">Pay Milestone via M-PESA</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}
              {paymentStatus && (
                <div className={`alert alert-info`}>
                  Payment Status: <strong>{paymentStatus}</strong>
                  {polling && ' (Checking...)'}
                </div>
              )}

              <form onSubmit={handleInitiatePayment}>
                <div className="mb-3">
                  <label htmlFor="milestone_id" className="form-label">Milestone ID</label>
                  <input
                    type="text"
                    className="form-control"
                    id="milestone_id"
                    value={milestoneId}
                    onChange={(e) => setMilestoneId(e.target.value)}
                    placeholder="Enter Milestone ID"
                    required
                    disabled={polling}
                  />
                </div>

                {fetchingMilestone && <p>Loading milestone details...</p>}
                {milestone && (
                  <div className="alert alert-info">
                    <strong>Amount to Pay: KES {milestone.amount}</strong><br />
                    Description: {milestone.description}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="phone_number" className="form-label">M-PESA Phone Number</label>
                  <div className="input-group">
                    <span className="input-group-text">+254</span>
                    <input
                      type="tel"
                      className="form-control"
                      id="phone_number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="712345678"
                      pattern="[0-9]{9}"
                      maxLength="9"
                      required
                      disabled={polling}
                    />
                  </div>
                  <div className="form-text">Safaricom registered number (9 digits after 254)</div>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-success btn-lg"
                    disabled={loading || polling || !milestone}
                  >
                    {loading ? 'Initiating...' : polling ? 'Waiting for Payment...' : 'Pay with M-PESA'}
                  </button>
                </div>
              </form>

              <div className="mt-4 text-center">
                <small className="text-muted">
                  You will receive an STK Push. Enter your M-PESA PIN to complete.
                  Status will update automatically.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentProcessing;