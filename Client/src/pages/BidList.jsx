// src/components/bids/BidList.js
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { bidAPI } from '../api'; // Adjust path if needed
import { useAuth } from '../context/AuthContext'; // Adjust path to your AuthContext
import Swal from 'sweetalert2'; // For beautiful confirmation dialogs
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const BidList = () => {
  const { id: jobId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch bids
  useEffect(() => {
    const fetchBids = async () => {
      try {
        setLoading(true);
        const res = await bidAPI.getBidsForJob(jobId);
        setBids(res.data || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load bids. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchBids();
  }, [jobId]);

  // Only job owner can accept bids (safe check)
  const isJobOwner = isAuthenticated && user?.id === bids[0]?.job?.user_id;

  const handleAcceptBid = async (bidId, bidderName) => {
    const result = await Swal.fire({
      title: 'Accept this bid?',
      text: `You are about to accept ${bidderName}'s bid. This will create a contract and close bidding.`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#28a745',
      cancelButtonColor: '#dc3545',
      confirmButtonText: 'Yes, accept it!',
      cancelButtonText: 'No, cancel',
    });

    if (!result.isConfirmed) return;

    try {
      await bidAPI.acceptBid(jobId, bidId); // Implement this endpoint in backend
      Swal.fire({
        title: 'Success!',
        text: 'Bid accepted. Contract created.',
        icon: 'success',
        timer: 2500,
        showConfirmButton: false,
      });

      // Optimistic update + refresh
      setBids(prev => prev.map(b => b.id === bidId ? { ...b, status: 'accepted' } : b));
      navigate(`/jobs/${jobId}`);
    } catch (err) {
      Swal.fire({
        title: 'Error',
        text: 'Failed to accept bid. Please try again.',
        icon: 'error',
      });
      console.error(err);
    }
  };

  if (error) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger shadow-sm p-4">{error}</div>
        <Link to={`/jobs/${jobId}`} className="btn btn-outline-primary mt-3">
          ← Back to Job
        </Link>
      </div>
    );
  }

  return (
    <section>
      <div className="container">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
          <h2 className="mb-0 fw-bold">Bids for Job #{jobId}</h2>
          <Link to={`/jobs/${jobId}`} className="btn btn-outline-secondary px-4 py-2">
            ← Back to Job
          </Link>
        </div>

        {loading ? (
          // Skeleton loading state
          <div className="row g-4">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="col-lg-6 col-xl-4">
                <div className="card h-100 shadow border-0 rounded-4 overflow-hidden">
                  <div className="card-body p-4 d-flex flex-column">
                    {/* Skeleton Avatar + Name/Date */}
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <Skeleton circle width={56} height={56} />
                      <div className="flex-grow-1">
                        <Skeleton height={24} width="60%" className="mb-2" />
                        <Skeleton height={16} width="40%" />
                      </div>
                    </div>

                    {/* Skeleton Badges */}
                    <div className="d-flex gap-2 mb-3">
                      <Skeleton width={100} height={28} />
                      <Skeleton width={80} height={28} />
                      <Skeleton width={90} height={28} />
                    </div>

                    {/* Skeleton Proposal */}
                    <Skeleton count={2} className="mb-3" />

                    {/* Skeleton Action Button */}
                    <Skeleton height={40} width="100%" className="mt-auto" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : bids.length === 0 ? (
          <div className="alert alert-info text-center py-5 shadow-sm rounded-4">
            <h4 className="mb-3">No bids yet</h4>
            <p className="text-muted fs-5 mb-4">
              This job hasn't received any bids. Check back later or share the job!
            </p>
            {isAuthenticated && !isJobOwner && (
              <Link to={`/jobs/${jobId}/bid`} className="btn btn-primary btn-lg px-5">
                Submit Your Bid
              </Link>
            )}
          </div>
        ) : (
          <div className="row g-4">
            {bids.map((bid) => (
              <div key={bid.id} className="col-lg-6 col-xl-4">
                <div className="card h-100 shadow border-0 rounded-4 overflow-hidden hover-lift">
                  <div className="card-body p-4 d-flex flex-column">
                    {/* Bidder Info */}
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div
                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{ width: '56px', height: '56px', fontSize: '1.5rem' }}
                      >
                        {bid.user?.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <h5 className="mb-1 fw-bold">{bid.user?.name || 'Freelancer'}</h5>
                        <small className="text-muted">
                          Bid placed {new Date(bid.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </small>
                      </div>
                    </div>

                    {/* Bid Details */}
                    <div className="mb-4">
                      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
                        <span className="badge bg-success small-font px-4 py-2">
                          KES {Number(bid.amount).toLocaleString()}
                        </span>
                        <span className="badge bg-info small-font px-4 py-2">
                          {bid.timeline} days
                        </span>
                        <span className={`badge bg-${bid.status === 'accepted' ? 'success' : bid.status === 'rejected' ? 'danger' : 'warning'} small-font px-4 py-2`}>
                          {bid.status?.toUpperCase() || 'PENDING'}
                        </span>
                      </div>

                      <p className="text-muted mb-0">
                        <strong>Proposal:</strong> {bid.proposal}
                      </p>
                    </div>

                    {/* Actions - Only job owner can accept */}
                    {isJobOwner && bid.status === 'pending' && (
                      <div className="mt-auto">
                        <button
                          className="btn btn-success w-100 py-2 fw-bold"
                          onClick={() => handleAcceptBid(bid.id, bid.user?.name || 'this freelancer')}
                        >
                          Accept Bid
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BidList;