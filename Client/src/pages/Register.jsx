import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [userType, setUserType] = useState('customer'); // default
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordMatchError, setPasswordMatchError] = useState('');

  const { user, register: registerUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (form.password_confirmation && form.password) {
      setPasswordMatchError(
        form.password !== form.password_confirmation ? "Passwords don't match" : ''
      );
    } else {
      setPasswordMatchError('');
    }
  }, [form.password, form.password_confirmation]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.password_confirmation) {
      setError("Passwords don't match");
      return;
    }

    setIsLoading(true);

    try {
      // ← Important: send user_type / role
      await registerUser({
        ...form,
        role: userType,           // 'customer' or 'employer'
      });
      // Navigation happens via useEffect when user updates
    } catch (err) {
      const errors = err.response?.data?.errors;
      const msg = err.response?.data?.message;
      setError(
        errors
          ? Object.values(errors).flat()[0]
          : msg || 'Registration failed. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid =
    form.name &&
    form.email &&
    form.password &&
    form.password_confirmation &&
    form.password === form.password_confirmation &&
    form.password.length >= 8;

  return (
    <section className="bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-8">
            <div className="card shadow-xl border-0 rounded-4 overflow-hidden">

              <div className="card-header bg-success text-white text-center py-5">
                <h3 className="mb-0 fw-bold fs-2">Create Your Account</h3>
                <p className="mb-0 opacity-90">Choose your account type</p>
              </div>

              <div className="card-body p-5">

                {/* Tabs */}
                <ul className="nav nav-tabs nav-justified mb-4" id="registerTabs" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link fw-bold py-3 ${userType === 'customer' ? 'active' : ''}`}
                      onClick={() => setUserType('customer')}
                      type="button"
                    >
                      I'm looking for work<br/>
                      <small>(Customer / Job Seeker)</small>
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className={`nav-link fw-bold py-3 ${userType === 'employer' ? 'active' : ''}`}
                      onClick={() => setUserType('employer')}
                      type="button"
                    >
                      I'm hiring<br/>
                      <small>(Employer / Company)</small>
                    </button>
                  </li>
                </ul>

                {isLoading && (
                  <div className="alert alert-success d-flex align-items-center mb-4">
                    <div className="spinner-border spinner-border-sm me-3" role="status"></div>
                    <strong>Creating your account...</strong>
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show mb-4">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Form fields – same as before */}
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-lg"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-lg"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold">Password</label>
                      <div className="input-group input-group-lg">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          className={`form-control ${form.password && form.password.length > 0 && form.password.length < 8 ? 'is-invalid' : ''}`}
                          placeholder="••••••••"
                          value={form.password}
                          onChange={handleChange}
                          required
                          minLength={8}
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() => setShowPassword(!showPassword)}
                          disabled={isLoading}
                        >
                          <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                        </button>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label fw-semibold">Confirm Password</label>
                      <div className="input-group input-group-lg">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          name="password_confirmation"
                          className={`form-control ${passwordMatchError ? 'is-invalid' : ''} ${!passwordMatchError && form.password_confirmation ? 'is-valid' : ''}`}
                          placeholder="••••••••"
                          value={form.password_confirmation}
                          onChange={handleChange}
                          required
                          disabled={isLoading}
                        />
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          disabled={isLoading}
                        >
                          <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                        </button>
                      </div>
                      {passwordMatchError && (
                        <div className="invalid-feedback d-block">{passwordMatchError}</div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !isFormValid}
                    className="btn btn-success btn-lg w-100 mt-4 shadow-lg"
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Creating Account...
                      </>
                    ) : (
                      `Register as ${userType === 'employer' ? 'Employer' : 'Customer'}`
                    )}
                  </button>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-2">
                    Already have an account?{' '}
                    <Link to="/login" className="text-success fw-bold">Login here</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}