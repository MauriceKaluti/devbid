// src/components/jobs/JobDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { publicJobAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useSkeletonTheme } from '../context/SkeletonThemeContext';

const JobDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { baseColor, highlightColor } = useSkeletonTheme();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const res = await publicJobAPI.getPublicJob(id);
        setJob(res.data);
      } catch (err) {
        setError('Job not found or no longer available.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <section>
        <div className="container">
          {/* Hero / Image Banner Skeleton */}
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-5">
            <Skeleton height={350} className="rounded-top" baseColor={baseColor} highlightColor={highlightColor} />

            {/* Header Skeleton */}
            <div className="card-header bg-primary text-white text-center py-5 position-relative">
              <div className="position-relative">
                <Skeleton height={60} width="70%" className="mx-auto mb-3" baseColor={baseColor} highlightColor={highlightColor}/>
                <div className="d-flex justify-content-center gap-4 flex-wrap">
                  <Skeleton width={140} height={38} className="rounded-pill" baseColor={baseColor} highlightColor={highlightColor} />
                  <Skeleton width={140} height={38} className="rounded-pill" baseColor={baseColor} highlightColor={highlightColor} />
                  <Skeleton width={180} height={38} className="rounded-pill" baseColor={baseColor} highlightColor={highlightColor} />
                </div>
              </div>
            </div>

            {/* Body Skeleton */}
            <div className="card-body p-5">
              {/* Description */}
              <div className="mb-5">
                <Skeleton height={32} width="40%" className="mb-4" baseColor={baseColor} highlightColor={highlightColor} />
                <Skeleton count={6} className="mb-2" baseColor={baseColor} highlightColor={highlightColor} />
                <Skeleton width="60%" className="mt-2" baseColor={baseColor} highlightColor={highlightColor} />
              </div>

              {/* Meta Info - Two Cards */}
              <div className="row g-4 mb-5">
                <div className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm bg-light-subtle">
                    <div className="card-body">
                      <Skeleton height={28} width="50%" className="mb-3" baseColor={baseColor} highlightColor={highlightColor} />
                      <Skeleton height={24} width="70%" className="mb-2" baseColor={baseColor} highlightColor={highlightColor} />
                      <Skeleton width="40%" baseColor={baseColor} highlightColor={highlightColor} />
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm bg-light-subtle">
                    <div className="card-body">
                      <Skeleton height={28} width="60%" className="mb-3" baseColor={baseColor} highlightColor={highlightColor} />
                      <Skeleton height={38} width="30%" className="mb-3" />
                      <Skeleton width="50%" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons Skeleton */}
              <div className="text-center mb-5">
                <Skeleton width={220} height={56} className="mx-2 rounded" baseColor={baseColor} highlightColor={highlightColor} />
                <Skeleton width={220} height={56} className="mx-2 rounded" baseColor={baseColor} highlightColor={highlightColor} />
              </div>

              {/* Back Button Skeleton */}
              <div className="text-center">
                <Skeleton width={240} height={48} className="rounded" baseColor={baseColor} highlightColor={highlightColor}/>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !job) {
    return (
      <section>
        <div className="container text-center py-5">
          <div className="alert alert-danger shadow-sm p-5 rounded-4">
            <h4 className="mb-4">{error || 'Job not found'}</h4>
            <Link to="/jobs" className="btn btn-outline-primary btn-lg px-5">
              ← Back to Jobs
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isOwner = isAuthenticated && user?.id === job?.user?.id;
  const canBid = isAuthenticated && !isOwner;
  const canReview = isAuthenticated && job?.contract?.freelancer_id === user?.id;

  return (
    <section className="py-5">
      <div className="container">
        {/* Hero / Header Card */}
        <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-5">
          {/* Image Banner */}
          {job.image_url ? (
            <div className="position-relative">
              <img
                src={job.image_url}
                alt={job.title}
                className="card-img-top img-fluid"
                style={{
                  width: '100%',
                  height: '350px',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
            </div>
          ) : (
            <div
              className="bg-gradient-primary text-white text-center py-5"
              style={{ height: '250px' }}
            >
              <i className="bi bi-image fs-1 opacity-50 mb-3 d-block"></i>
              <h5 className="mb-0">No image provided for this job</h5>
            </div>
          )}

          <div className="card-header bg-primary bg-gradient text-white text-center py-5 position-relative">
            <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>
            <div className="position-relative">
              <h1 className="display-4 fw-bold mb-3 text-shadow">{job.title}</h1>
              <div className="d-flex justify-content-center gap-4 flex-wrap">
                <span className="badge bg-light text-dark px-4 py-2">
                  Budget: KES {Number(job.budget).toLocaleString()}
                </span>
                <span className="badge bg-info px-4 py-2">
                  {job.category?.name || 'Uncategorized'}
                </span>
                <span className="badge bg-warning text-dark px-4 py-2">
                  Deadline: {new Date(job.deadline).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="card-body p-5">
            {/* Description */}
            <div className="mb-5">
              <h3 className="fw-bold mb-4 text-primary">Job Description</h3>
              <div
                className="fs-5 lh-lg text-secondary"
                dangerouslySetInnerHTML={{ __html: job.description }}
              />
            </div>

            {/* Meta Info */}
            <div className="row g-4 mb-5">
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm bg-light-subtle">
                  <div className="card-body">
                    <h5 className="fw-bold mb-3 text-primary">Posted By</h5>
                    <p className="mb-1 fs-5">
                      <i className="bi bi-person-fill me-2 text-primary"></i>
                      {job.user?.name || 'Client'}
                    </p>
                    <small className="text-muted">
                      Posted on {new Date(job.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm bg-light-subtle">
                  <div className="card-body">
                    <h5 className="fw-bold mb-3 text-primary">Job Status & Activity</h5>
                    <p className="mb-2 fs-5">
                      <span className={`badge bg-${job.status === 'open' ? 'success' : 'secondary'} px-4 py-2 me-2`}>
                        {job.status?.toUpperCase() || 'OPEN'}
                      </span>
                    </p>
                    <p className="text-muted mt-3 fs-5">
                      <i className="bi bi-people-fill me-2 text-info"></i>
                      {job.bids_count || 0} bid{job.bids_count !== 1 ? 's' : ''} submitted
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center mb-5">

              <div 
  className="
    btn-group btn-group-lg flex-wrap justify-content-center 
    rounded-4 overflow-hidden              // ← main change: rounded group + hide overflow
    shadow-sm border border-1 border-light // optional: subtle border + shadow
  "
  role="group"
>
  {!isAuthenticated ? (
    <div className="alert alert-info w-100 text-center py-3 mb-0 rounded-0">
      <strong>Want to bid on this job?</strong><br />
      <Link to="/login" className="fw-bold text-primary">Log in</Link> or{' '}
      <Link to="/register" className="fw-bold text-primary">sign up</Link> to submit a bid.
    </div>
  ) : (
    <>
      {canBid && (
        <Link
          to={`/jobs/${id}/bid`}
          className="btn btn-primary px-5 py-3 fw-bold shadow-sm rounded-0"
        >
          <i className="fas fa-currency-dollar me-2"></i>
          Submit Bid
        </Link>
      )}

      {isOwner && (
        <>
          <Link
            to={`/jobs/${id}/bids`}
            className="btn btn-primary px-5 py-3 fw-bold shadow-sm rounded-0"
          >
            <i className="fas fa-list me-2"></i>
            View Bids ({job.bids_count || 0})
          </Link>

          <Link
            to={`/jobs/${id}/edit`}
            className="btn btn-warning px-5 py-3 fw-bold shadow-sm rounded-0"
          >
            <i className="fas fa-edit me-2"></i>
            Edit Job
          </Link>
        </>
      )}

      {canReview && (
        <Link
          to="/reviews/post"
          state={{ jobId: job.id, reviewedId: job.contract?.freelancer_id }}
          className="btn btn-outline-success px-5 py-3 fw-bold shadow-sm rounded-0"
        >
          <i className="fas fa-star-fill me-2"></i>
          Leave a Review
        </Link>
      )}
    </>
  )}
</div>

            </div>

            {/* Back Button */}
            <div className="text-center">
              <Link to="/jobs" className="btn btn-outline-secondary btn-lg px-5 py-3 shadow-sm">
                ← Back to All Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobDetail;