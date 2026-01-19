// src/pages/AccessDenied.jsx
import { Link, useLocation } from 'react-router-dom';

export default function AccessDenied() {
  const location = useLocation();
  const requiredPermission = location.state?.requiredPermission || 'unknown permission';

  // Optional: make it human-readable
  const formatPermission = (perm) => {
    return perm
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <section>
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light dark:bg-gray-900">
        <div className="text-center p-5 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full mx-4">
          <div className="mb-6">
            <i className="fas fa-shield-alt text-danger dark:text-red-400" style={{ fontSize: '5rem' }}></i>
          </div>

          <h1 className="display-5 fw-bold text-danger dark:text-red-400 mb-3">
            Access Denied
          </h1>

          <p className="lead text-muted dark:text-gray-400 mb-6">
            You don't have permission to access this page.
          </p>

          <div className="alert alert-warning dark:bg-yellow-900/30 dark:border-yellow-700 border border-yellow-300 rounded-xl py-4">
            <div className="flex items-center justify-center gap-3">
              <strong className="text-gray-800 dark:text-gray-200">Required Permission:</strong>
              <code className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-sm font-mono rounded-lg text-indigo-700 dark:text-indigo-300">
                {formatPermission(requiredPermission)}
              </code>
            </div>
          </div>

          <div className="d-flex mb-3 gap-3 justify-content-center mt-6 flex-wrap">
            <Link
              to="/dashboard"
              className="btn btn-primary btn-lg px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              Back to Dashboard
            </Link>
            <Link
              to="/profile"
              className="btn btn-outline-secondary btn-lg px-6 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              View Profile
            </Link>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
            Contact an administrator if you believe this is an error.
          </p>
        </div>
      </div>
    </section>
  );
}