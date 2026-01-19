// src/pages/JobList.jsx
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { publicJobAPI } from '../api'; // adjust path as needed
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext'; // Add this
import { useSkeletonTheme } from '../context/SkeletonThemeContext';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesLoaded, setCategoriesLoaded] = useState(false); // prevent re-fetch
  const [loadingJobs, setLoadingJobs] = useState(true);            // only for jobs
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
   const { baseColor, highlightColor } = useSkeletonTheme();


  // 1. Load categories ONLY ONCE (on mount)
  useEffect(() => {
    const loadCategories = async () => {
      if (categoriesLoaded) return;

      try {
        const catsRes = await publicJobAPI.getJobCategories?.() ?? { data: [] };
        const catData = Array.isArray(catsRes?.data) ? catsRes.data : [];
        setCategories(catData);
        setCategoriesLoaded(true);
      } catch (err) {
        console.error('Failed to load categories:', err);
        toast.error('Failed to load categories');
      }
    };

    loadCategories();
  }, []); // empty deps = run once

  // 2. Load jobs when page or category changes
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoadingJobs(true);

        const params = {
          page: currentPage,
          per_page: 12,
        };
        if (selectedCategory) {
          params.category = selectedCategory;
        }

        const jobsRes = await publicJobAPI.getPublicJobs(params);

        // Laravel paginator structure
        const jobList = jobsRes?.data?.data || jobsRes?.data || [];
        setJobs(jobList);
        setTotalPages(jobsRes?.data?.last_page || 1);
      } catch (err) {
        console.error('Failed to load jobs:', err);
        toast.error('Failed to load jobs');
        setJobs([]);
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, [currentPage, selectedCategory]); // re-run only when these change

  const handleCategoryClick = (slug) => {
    const newParams = new URLSearchParams();
    if (slug) {
      newParams.set('category', slug);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchParams({ page: '1' });
    setCurrentPage(1);
  };

  const hasActiveFilter = !!selectedCategory;

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const newParams = new URLSearchParams(searchParams);
      newParams.set('page', page.toString());
      setSearchParams(newParams);
    }
  };

  return (
    <>
      <section>
        <div className="container">

          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="fw-bold display-5 mb-3">Find Your Next Opportunity</h1>
            <p className="lead text-muted">Browse open jobs by category</p>
          </div>

          {/* Active Filter Indicator */}
          {hasActiveFilter && (
            <div className="text-center mb-4">
              <span className="text-muted fs-5">
                Showing jobs in: <strong className="text-primary">{selectedCategory}</strong>
                <button
                  onClick={clearFilters}
                  className="btn btn-sm btn-outline-secondary ms-3 px-3 py-1"
                >
                  Clear Filter
                </button>
              </span>
            </div>
          )}

          {/* Category Filters – skeleton only on first load */}
          <div className="mb-5">
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {!categoriesLoaded ? (
                Array(7).fill(0).map((_, i) => (
                  <Skeleton key={i} width={140} height={38} borderRadius={50} className="me-2 mb-2" baseColor={baseColor}
                      highlightColor={highlightColor}/>
                ))
              ) : (
                <>
                  <button
                    onClick={() => handleCategoryClick('')}
                    className={`badge rounded-pill px-4 py-2 fs-6 fw-medium ${!selectedCategory ? 'bg-dark text-white' : 'bg-light text-dark border'}`}
                  >
                    All Categories
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id || cat.slug}
                      onClick={() => handleCategoryClick(cat.slug || cat.name)}
                      className={`badge rounded-pill px-4 py-2 fs-6 fw-medium ${selectedCategory === (cat.slug || cat.name) ? 'bg-dark text-white' : 'bg-light text-dark border'}`}
                    >
                      {cat.name} {cat.count ? `(${cat.count})` : ''}
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Jobs Grid / Skeletons */}
          {loadingJobs ? (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {Array(9).fill(0).map((_, i) => (
                <div key={i} className="col">
                  <div className="card h-100 border-0 shadow-sm rounded-4">
                    <Skeleton height={180} className="card-img-top rounded-top" baseColor={baseColor}
                      highlightColor={highlightColor} />
                    <div className="card-body">
                      <Skeleton height={28} width="80%" className="mb-3" baseColor={baseColor}
                      highlightColor={highlightColor} />
                      <Skeleton count={3} className="mb-2" baseColor={baseColor}
                      highlightColor={highlightColor} />
                      <div className="mt-auto pt-3">
                        <Skeleton height={40} width="100%" baseColor={baseColor}
                      highlightColor={highlightColor} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-5 my-5">
              <i className="bi bi-briefcase-fill fa-5x text-muted opacity-50 mb-4 d-block"></i>
              <h3 className="text-muted mb-3">
                {hasActiveFilter ? 'No jobs found in this category' : 'No open jobs available yet'}
              </h3>
              <p className="text-muted lead mb-4">
                {hasActiveFilter ? 'Try another category or clear the filter.' : 'Check back soon for new opportunities!'}
              </p>
              <Link to="/jobs" className="btn btn-primary btn-lg px-5">
                Browse All Jobs
              </Link>
            </div>
          ) : (
            <>
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
                {jobs.map(job => (
                  <div key={job.id} className="col">
                    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden hover-lift transition">
                      {/* Placeholder / Company Logo */}
                      <div className="bg-light text-center mb-3" style={{ height: '160px' }}>
                        {job.image_url ? (   // ← use image_url instead of image
                        <img
                          src={job.image_url}
                          alt={job.title || 'Job image'}
                          className="img-fluid w-100"
                          style={{ maxHeight: '180px', objectFit: 'cover' }}
                          loading="lazy"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/applogo.png'; // fallback in public/
                          }}
                        />
                      ) : (
                        <i className="fas fa-briefcase fs-1 text-muted opacity-50"></i>
                      )}
                      </div>

                      <div className="card-body d-flex flex-column p-4">
                        <h5 className="card-title fw-bold mb-3">
                          <Link
                            to={`/jobs/${job.id}`}
                            className="text-decoration-none text-muted stretched-link"
                          >
                            {job.title}
                          </Link>
                        </h5>

                        <p className="card-text text-muted flex-grow-1 mb-4">
                          {job.description?.substring(0, 100)}
                          {job.description?.length > 100 ? '...' : ''}
                        </p>

                        <div className="mt-auto">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="badge bg-success small-font px-3 py-2">
                              KES {Number(job.budget).toLocaleString()}
                            </span>
                            <small className="text-muted">
                              <i className="bi bi-clock me-1"></i>
                              {new Date(job.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </small>
                          </div>

                          {/* Category Badge */}
                          {job.category?.name && (
                            <div className="mt-2">
                              <span className="badge bg-warning small">
                                {job.category.name}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <nav aria-label="Jobs pagination" className="mt-5">
                  <ul className="pagination pagination-lg justify-content-center">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => goToPage(currentPage - 1)}
                        aria-label="Previous"
                      >
                        Previous
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(p => p === 1 || p === totalPages || (p >= currentPage - 2 && p <= currentPage + 2))
                      .map(p => (
                        <li key={p} className={`page-item ${p === currentPage ? 'active' : ''}`}>
                          <button className="page-link" onClick={() => goToPage(p)}>
                            {p}
                          </button>
                        </li>
                      ))}

                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => goToPage(currentPage + 1)}
                        aria-label="Next"
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}