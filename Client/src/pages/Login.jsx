// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);       // ← new
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { user, login, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  if (authLoading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 fs-5 text-muted">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (user) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login({ email, password });
    } catch (err) {
      const errors = err.response?.data?.errors;
      const msg = err.response?.data?.message;
      setError(errors?.email?.[0] || errors?.password?.[0] || msg || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <div className="container mb-4">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm rounded-4">
              <div className="card-header bg-primary text-white text-center py-5">
                <i className="fas fa-user-lock fa-4x mb-3"></i>
                <h3 className="mb-0 fw-bold fs-2">Welcome Back</h3>
                <p className="mb-0 opacity-90">Sign in to your account</p>
              </div>

              <div className="card-body p-5">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show d-flex align-items-center">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    <div>{error}</div>
                    <button
                      type="button"
                      className="btn-close ms-auto"
                      onClick={() => setError('')}
                    ></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>

                  {/* Password field with toggle */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Password</label>
                    <div className="input-group input-group-lg">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                        tabIndex="-1" // prevent focus on click
                      >
                        <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center gap-3 shadow-lg"
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status"></span>
                        Signing in...
                      </>
                    ) : (
                      'Login Now'
                    )}
                  </button>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-2">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-primary fw-bold">
                      Register here
                    </Link>
                  </p>
                  <small className="text-muted">
                    Or return to{' '}
                    <Link to="/" className="text-decoration-underline">
                      Homepage
                    </Link>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}