// src/components/Footer.jsx
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { publicAPI } from '../api';

export default function Footer() {
  const [siteSettings, setSiteSettings] = useState({
    site_name: 'JobApp',
    site_tagline: '#1 Job Platform In Africa',
    site_description: 'The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.',
    site_logo_url: null,
    social_links: {
      facebook: '#',
      twitter: '#',
      instagram: '#',
      linkedin: '#',
    },
  });
  const [settingsLoading, setSettingsLoading] = useState(true);

  useEffect(() => {
    setSettingsLoading(true);
    publicAPI.getSiteSettings()
      .then(res => {
        const data = res.data;
        setSiteSettings({
          site_name: data.site_name || 'JobApp',
          site_tagline: data.site_tagline || '#1 Job Platform In Africa',
          site_description: data.site_description || 'The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.',
          site_logo_url: data.site_logo_url || '/applogo.png',
          social_links: data.social_links || {
            facebook: '#',
            twitter: '#',
            instagram: '#',
            linkedin: '#',
          },
        });
      })
      .catch(() => {
        setSiteSettings({
          site_name: 'JobApp',
          site_tagline: '#1 Job Platform In Africa',
          site_description: 'The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.',
          site_logo_url: '/applogo.png',
          social_links: {
            facebook: '#',
            twitter: '#',
            instagram: '#',
            linkedin: '#',
          },
        });
      })
      .finally(() => {
        setSettingsLoading(false);
      });
  }, []);

  return (
    <footer className="bg-light text-white shadow py-5 py-lg-7">
      <div className="container">
        <div className="row gy-5">
          {/* Brand & Description */}
          <div className="col-lg-5">
            <div className="d-flex align-items-center mb-4">
              {settingsLoading ? (
                <div className="d-flex align-items-center gap-3">
                  <div className="placeholder-glow">
                    <div className="placeholder rounded" style={{ width: '48px', height: '48px' }}></div>
                  </div>
                  <div>
                    <div className="placeholder-glow">
                      <div className="placeholder rounded" style={{ width: '120px', height: '24px' }}></div>
                    </div>
                    <div className="placeholder-glow mt-1">
                      <div className="placeholder rounded" style={{ width: '100px', height: '16px' }}></div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {siteSettings.site_logo_url ? (
                    <img
                      src={siteSettings.site_logo_url}
                      alt={`${siteSettings.site_name} logo`}
                      className="me-3"
                      style={{ height: '48px', objectFit: 'contain' }}
                      onError={(e) => {
                        e.target.src = '/applogo.png';
                      }}
                    />
                  ) : (
                    <div
                      className="bg-gradient text-muted p-4 rounded me-3"
                      style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)' }}
                    >
                      <i className="fas fa-tasks fa-2x"></i>
                    </div>
                  )}
                  <div>
                    <h3 className="fw-bold text-muted mb-0">{siteSettings.site_name}</h3>
                    <small className="text-muted">{siteSettings.site_tagline}</small>
                  </div>
                </>
              )}
            </div>

            {settingsLoading ? (
              <div className="lh-lg">
                <div className="placeholder-glow">
                  <div className="placeholder rounded mb-2" style={{ width: '100%', height: '20px' }}></div>
                  <div className="placeholder rounded mb-2" style={{ width: '90%', height: '20px' }}></div>
                  <div className="placeholder rounded mb-2" style={{ width: '95%', height: '20px' }}></div>
                  <div className="placeholder rounded" style={{ width: '70%', height: '20px' }}></div>
                </div>
              </div>
            ) : (
              <p className="text-muted lh-lg">
                {siteSettings.site_description}
              </p>
            )}

            <div className="d-flex gap-3 mt-4">
              {settingsLoading ? (
                <>
                  <div className="placeholder rounded" style={{ width: '48px', height: '48px' }}></div>
                  <div className="placeholder rounded" style={{ width: '48px', height: '48px' }}></div>
                  <div className="placeholder rounded" style={{ width: '48px', height: '48px' }}></div>
                  <div className="placeholder rounded" style={{ width: '48px', height: '48px' }}></div>
                </>
              ) : (
                <>
                  {siteSettings.social_links?.facebook && (
                    <Link to={siteSettings.social_links.facebook} className="btn btn-outline-secondary p-3" aria-label="Facebook">
                      <i className="fab fa-facebook-f"></i>
                    </Link>
                  )}
                  {siteSettings.social_links?.twitter && (
                    <Link to={siteSettings.social_links.twitter} className="btn btn-outline-secondary p-3" aria-label="Twitter">
                      <i className="fab fa-twitter"></i>
                    </Link>
                  )}
                  {siteSettings.social_links?.instagram && (
                    <Link to={siteSettings.social_links.instagram} className="btn btn-outline-secondary p-3" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  )}
                  {siteSettings.social_links?.linkedin && (
                    <Link to={siteSettings.social_links.linkedin} className="btn btn-outline-secondary p-3" aria-label="LinkedIn">
                      <i className="fab fa-linkedin-in"></i>
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Platform Links */}
          <div className="col-6 col-lg-2 offset-lg-1">
            <h5 className="text-muted fw-bold mb-4">Platform</h5>
            <ul className="list-unstyled">
              <li className="mb-3"><Link to="/" className="text-muted text-decoration-none hover-text-white">Home</Link></li>
              <li className="mb-3"><Link to="/media" className="text-muted text-decoration-none hover-text-white">Media</Link></li>
              <li className="mb-3"><Link to="#" className="text-muted text-decoration-none hover-text-white">Terms</Link></li>
              <li className="mb-3"><Link to="/settings" className="text-muted text-decoration-none hover-text-white">Settings</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="col-6 col-lg-2">
            <h5 className="text-muted fw-bold mb-4">Company</h5>
            <ul className="list-unstyled">
              <li className="mb-3"><Link to="/about" className="text-muted text-decoration-none hover-text-white">About</Link></li>
              <li className="mb-3"><Link to="/blog" className="text-muted text-decoration-none hover-text-white">Blog</Link></li>
              <li className="mb-3"><Link to="#" className="text-muted text-decoration-none hover-text-white">Careers</Link></li>
              <li className="mb-3"><Link to="/contact" className="text-muted text-decoration-none hover-text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Get Started / Demo */}
          <div className="col-lg-2">
            <h5 className="text-muted fw-bold mb-4">Get Started</h5>
            <p className="text-muted mb-4 small">
              See JobApp in action with a free personalized demo.
            </p>
          </div>
        </div>

        <hr className="my-5 border-secondary opacity-25" />

        {/* Bottom Bar */}
        <div className="row align-items-center text-center text-lg-start">
          <div className="col-lg-6">
            <small className="text-muted">
              © 2025 {siteSettings.site_name}, Inc. All rights reserved.
            </small>
          </div>
          <div className="col-lg-6 text-lg-end mt-3 mt-lg-0">
            <Link to="/privacy" className="text-muted text-decoration-none me-4 small">
              Privacy
            </Link>
            <Link to="#" className="text-muted text-decoration-none me-4 small">
              Terms
            </Link>
            <Link to="#" className="text-muted text-decoration-none small">
              FEC Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}