// src/components/search/Search.js
import React, { useState } from 'react';
import { searchAPI, categoryAPI } from '../api'; // Assuming categoryAPI for dropdown

const Search = () => {
  const [formData, setFormData] = useState({
    q: '',
    category_id: '',
    budget_min: '',
    budget_max: '',
  });
  const [categories, setCategories] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingCategories, setFetchingCategories] = useState(true);
  const [error, setError] = useState(null);

  // Fetch categories for dropdown (optional but improves UX)
  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryAPI.getCategories();
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to load categories');
      } finally {
        setFetchingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const res = await searchAPI.searchJobs(formData);
      setResults(res.data || []);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-3xl font-bold mb-5 text-center">Search Jobs</h1>

      <div className="card shadow mb-5">
        <div className="card-header bg-primary text-white">
          <h2 className="h5 mb-0">Search Filters</h2>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="q" className="form-label">Keywords</label>
                <input
                  type="text"
                  className="form-control"
                  id="q"
                  name="q"
                  value={formData.q}
                  onChange={handleChange}
                  placeholder="e.g., web developer, graphic design"
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="category_id" className="form-label">Category</label>
                <select
                  className="form-select"
                  id="category_id"
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  disabled={fetchingCategories}
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <label htmlFor="budget_min" className="form-label">Min Budget (KES)</label>
                <input
                  type="number"
                  className="form-control"
                  id="budget_min"
                  name="budget_min"
                  value={formData.budget_min}
                  onChange={handleChange}
                  placeholder="e.g., 5000"
                  min="0"
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="budget_max" className="form-label">Max Budget (KES)</label>
                <input
                  type="number"
                  className="form-control"
                  id="budget_max"
                  name="budget_max"
                  value={formData.budget_max}
                  onChange={handleChange}
                  placeholder="e.g., 50000"
                  min="0"
                />
              </div>
            </div>

            <div className="d-grid mt-4">
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search Jobs'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">
          Results ({results.length})
        </h2>

        {loading && <p className="text-center">Loading results...</p>}

        {results.length === 0 && !loading && (
          <p className="text-center text-muted">No jobs found. Try adjusting your filters.</p>
        )}

        <div className="row g-4">
          {results.map(job => (
            <div key={job.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{job.title}</h5>
                  <p className="card-text text-muted">
                    {job.description.substring(0, 150)}...
                  </p>
                  <div className="mt-3">
                    <span className="badge bg-success">KES {job.budget}</span>
                    <span className="badge bg-info ms-2">{job.category?.name || 'Uncategorized'}</span>
                  </div>
                </div>
                <div className="card-footer bg-transparent">
                  <a href={`/jobs/${job.id}`} className="btn btn-outline-primary btn-sm">
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;