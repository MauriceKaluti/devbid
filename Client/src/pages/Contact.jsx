import { useState } from 'react';
import api from '../api';
import Footer from '../components/Footer';   // ← Import the new Footer

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error' | 'throttled'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent double submission
    if (status === 'sending') return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await api.post('/contact', formData);

      if (response.data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 10000);
      }
    } catch (error) {
      console.error('Contact form error:', error);

      // Handle Laravel Throttle (429)
      if (error.response?.status === 429) {
        setStatus('throttled');
        setErrorMessage(
          error.response.data.message ||
          'Too many messages sent. Please wait a few minutes before trying again.'
        );
        setTimeout(() => setStatus('idle'), 10000); // Show warning longer
      }
      // Handle Validation Errors (422)
      else if (error.response?.status === 422) {
        setStatus('error');
        const errors = error.response.data.errors;
        const firstError = Object.values(errors)[0][0];
        setErrorMessage(firstError || 'Please check the form and try again.');
        setTimeout(() => setStatus('idle'), 8000);
      }
      // Other errors (500, network, etc.)
      else {
        setStatus('error');
        setErrorMessage(
          error.response?.data?.message ||
          'Failed to send message. Please check your connection and try again.'
        );
        setTimeout(() => setStatus('idle'), 8000);
      }
    }
  };

  return (
    <>
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-xl-12">

            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-5 fw-bold mb-3">
                Get in Touch
              </h1>
              <p className="lead text-muted">
                Have a question or want to work together? We'd love to hear from you.
              </p>
            </div>

            <div className="row">
              {/* Contact Form */}
              <div className="col-lg-8 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body">

                    {/* Success */}
                    {status === 'success' && (
                      <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                        <i className="fas fa-check-circle fa-2x me-3 text-success"></i>
                        <div>
                          <strong>Thank you!</strong> Your message has been sent successfully.<br />
                          We'll get back to you as soon as possible.
                        </div>
                      </div>
                    )}

                    {/* Rate Limit Warning */}
                    {status === 'throttled' && (
                      <div className="alert alert-warning d-flex align-items-center mb-4" role="alert">
                        <i className="fas fa-clock fa-2x me-3"></i>
                        <div>
                          <strong>Slow down!</strong><br />
                          {errorMessage}
                        </div>
                      </div>
                    )}

                    {/* Validation / General Error */}
                    {status === 'error' && (
                      <div className="alert alert-danger d-flex align-items-center mb-4" role="alert">
                        <i className="fas fa-exclamation-triangle fa-2x me-3"></i>
                        <div>
                          <strong>Oops!</strong><br />
                          {errorMessage}
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="row">
                        <div className="col-md-6 mb-4">
                          <label className="form-label fw-semibold">
                            Your Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            disabled={status === 'sending'}
                          />
                        </div>
                        <div className="col-md-6 mb-4">
                          <label className="form-label fw-semibold">
                            Email Address <span className="text-danger">*</span>
                          </label>
                          <input
                            type="email"
                            className="form-control form-control-lg"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled={status === 'sending'}
                          />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Subject <span className="text-danger">*</span>
                        </label>
                        <select
                          className="form-select form-select-lg"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          disabled={status === 'sending'}
                        >
                          <option value="">Choose a topic...</option>
                          <option value="general">General Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="business">Business & Partnership</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Message <span className="text-danger">*</span>
                        </label>
                        <textarea
                          className="form-control form-control-lg"
                          name="message"
                          rows={7}
                          value={formData.message}
                          onChange={handleChange}
                          required
                          disabled={status === 'sending'}
                          style={{ resize: 'vertical' }}
                        />
                      </div>

                      <div className="d-grid">
                        <button
                          type="submit"
                          className="btn btn-primary btn-lg py-3 fw-semibold"
                          disabled={status === 'sending'}
                        >
                          {status === 'sending' ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-3" aria-hidden="true"></span>
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              {/* Contact Info Sidebar */}
              <div className="col-lg-4">
                <div className="h-100 d-flex flex-column">
                  <h4 className="mb-4 fw-bold">Contact Information</h4>

                  <div className="d-flex mb-4 align-items-start">
                    <div className="flex-shrink-0">
                      <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3">
                        <i className="fas fa-envelope fa-lg"></i>
                      </div>
                    </div>
                    <div className="ms-4">
                      <h6 className="mb-1">Email Us</h6>
                      <p className="text-muted mb-1">hello@bizplus.com</p>
                      <p className="text-muted mb-0">support@bizplus.com</p>
                    </div>
                  </div>

                  <div className="d-flex mb-4 align-items-start">
                    <div className="flex-shrink-0">
                      <div className="bg-success bg-opacity-10 text-success rounded-circle p-3">
                        <i className="fas fa-phone fa-lg"></i>
                      </div>
                    </div>
                    <div className="ms-4">
                      <h6 className="mb-1">Call Us</h6>
                      <p className="text-muted mb-1">+254 700 422 699</p>
                      <p className="text-muted mb-0">Mon – Fri: 9AM – 6PM EST</p>
                    </div>
                  </div>

                  <div className="d-flex mb-5 align-items-start">
                    <div className="flex-shrink-0">
                      <div className="bg-info bg-opacity-10 text-info rounded-circle p-3">
                        <i className="fas fa-map-marker-alt fa-lg"></i>
                      </div>
                    </div>
                    <div className="ms-4">
                      <h6 className="mb-1">Visit Us</h6>
                      <p className="text-muted mb-1">368 Upper Hill</p>
                      <p className="text-muted mb-0">Nairobi, NBO 10001, Kenya</p>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="mt-auto">
                    <h6 className="mb-3">Follow Us</h6>
                    <div className="d-flex gap-3">
                      <a href="#" className="text-muted hover:text-primary fs-4 transition">
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a href="#" className="text-muted hover:text-primary fs-4 transition">
                        <i className="fab fa-linkedin"></i>
                      </a>
                      <a href="#" className="text-muted hover:text-primary fs-4 transition">
                        <i className="fab fa-github"></i>
                      </a>
                      <a href="#" className="text-muted hover:text-primary fs-4 transition">
                        <i className="fab fa-discord"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

          {/* IMPORTED FOOTER */}
      <Footer />
    </>
  );
}