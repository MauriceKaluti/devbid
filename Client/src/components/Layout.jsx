import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext'; // Add this
import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import { publicAPI } from '../api'; // Make sure this is imported

// Safe layout effect (runs after render but before paint)
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function Layout() {
  const { user, logout, hasPermission } = useAuth();

  const { darkMode, setDarkMode } = useTheme(); // Get from context

  const collapseRef = useRef(null);

  const location = useLocation();

  const navigate = useNavigate();

  // State for site settings (logo + name)
  const [siteSettings, setSiteSettings] = useState({
    site_name: 'JobApp',
    site_logo_url: null, // Will load Laravel logo as fallback
  });

  const [settingsLoading, setSettingsLoading] = useState(true);

  useEffect(() => {
    setSettingsLoading(true);
    publicAPI.getSiteSettings()
      .then(res => {
        const data = res.data;
        setSiteSettings({
          site_name: data.site_name || 'JobApp',
          site_logo_url: data.site_logo_url || '/applogo.png',
        });
      })
      .catch(() => {
        setSiteSettings({
          site_name: 'JobApp',
          site_logo_url: '/applogo.png',
        });
      })
      .finally(() => {
        setSettingsLoading(false);
      });
  }, []);

  useEffect(() => {
    publicAPI.getSiteSettings()
      .then(res => {
        const data = res.data;
        const newSettings = {
          site_name: data.site_name || 'JobApp',
          site_tagline: data.site_tagline || 'All in one website',
          site_logo_url: data.site_logo_url || '/applogo.png',
          site_favicon_url: data.site_favicon_url || '/applogo.png',
          site_description: data.site_description || 'JobApp - All in one website',
        };

        setSiteSettings(newSettings);

        // Save to localStorage so index.html can read it on refresh
        localStorage.setItem('siteSettings', JSON.stringify(newSettings));
      })
      .catch(() => {
        const fallback = {
          site_name: 'JobApp',
          site_tagline: 'All in one website',
          site_logo_url: '/applogo.png',
          site_favicon_url: '/applogo.png',
          site_description: 'JobApp - All in one website',
        };
        setSiteSettings(fallback);
        localStorage.setItem('siteSettings', JSON.stringify(fallback));
      });
  }, []);

  // Inside your Layout component, add this useEffect
  useEffect(() => {
    const handleSettingsUpdate = () => {
      publicAPI.getSiteSettings()
        .then(res => {
          const data = res.data;
          const newSettings = {
            site_name: data.site_name || 'JobApp',
            site_tagline: data.site_tagline || 'All in one website',
            site_description: data.site_description || 'JobApp - All in one website',
            site_logo_url: data.site_logo_url || '/applogo.png',
            site_favicon_url: data.site_favicon_url || '/applogo.png',
          };

          setSiteSettings(newSettings);

          // Save ALL needed fields to localStorage
          localStorage.setItem('siteSettings', JSON.stringify(newSettings));
        })
        .catch(() => {
          const fallback = {
            site_name: 'JobApp',
            site_tagline: 'All in one website',
            site_description: 'JobApp - All in one website',
            site_logo_url: '/applogo.png',
            site_favicon_url: '/applogo.png',
          };
          setSiteSettings(fallback);
          localStorage.setItem('siteSettings', JSON.stringify(fallback));
        });
    };

    handleSettingsUpdate();

    window.addEventListener('settingsUpdated', handleSettingsUpdate);
    return () => window.removeEventListener('settingsUpdated', handleSettingsUpdate);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  /* ---------- 1. Close navbar AFTER new page has rendered (no flash) ---------- */
  useIsomorphicLayoutEffect(() => {
    const collapseEl = collapseRef.current;
    if (!collapseEl?.classList.contains('show')) return;

    collapseEl.classList.remove('show');
    const toggler = document.querySelector('.navbar-toggler');
    if (toggler) {
      toggler.classList.add('collapsed');
      toggler.setAttribute('aria-expanded', 'false');
    }
  }, [location.pathname]);

  /* ---------- 2. Close navbar when clicking outside ---------- */
  useEffect(() => {
    const collapseEl = collapseRef.current;
    if (!collapseEl) return;

    const closeNavbar = () => {
      if (collapseEl.classList.contains('show')) {
        collapseEl.classList.remove('show');
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) {
          toggler.classList.add('collapsed');
          toggler.setAttribute('aria-expanded', 'false');
        }
      }
    };

    const handleClickOutside = (e) => {
      // Ignore clicks on the dark-mode button (and its children)
      if (e.target.closest('.dark-mode-toggle')) return;

      if (
        collapseEl.classList.contains('show') &&
        !collapseEl.contains(e.target) &&
        !e.target.closest('.navbar-toggler')
      ) {
        closeNavbar();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Top Navbar - Light background + dark text */}
      <nav className="navbar navbar-expand-lg shadow-sm fixed-top transition-all duration-300 bg-white dark:bg-gray-800 navbar-light dark:navbar-dark border-b border-gray-300 dark:border-gray-700 yarl__no_scroll_padding">
        <div className="container-fluid">
          {/* Dynamic Logo + Site Name */}
          <Link className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-3 text-dark dark:text-white" to="/">
            {settingsLoading ? (
              <div className="d-flex align-items-center gap-3">
                <div className="placeholder-glow">
                  <div className="placeholder rounded" style={{ width: '40px', height: '40px' }}></div>
                </div>
                <span className="placeholder-glow">
                  <span className="placeholder rounded" style={{ width: '80px', height: '20px' }}></span>
                </span>
              </div>
            ) : (
              <>
                {siteSettings.site_logo_url ? (
                  <img
                    src={siteSettings.site_logo_url}
                    alt={`${siteSettings.site_name} logo`}
                    style={{ height: '40px', objectFit: 'contain' }}
                    onError={(e) => {
                      e.target.src = '/applogo.png'; // graceful fallback
                    }}
                  />
                ) : (
                  <img src="/applogo.png" alt="Logo" style={{ height: '40px', objectFit: 'contain' }} />
                )}
                <span>{siteSettings.site_name}</span>
              </>
            )}
          </Link>

          {/* Dark Mode Toggle in Navbar */}
          <div className="d-flex align-items-center me-3">
            <a
              onClick={() => setDarkMode(!darkMode)}
              className="d-flex align-items-center gap-2 text-dark dark:text-white"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <i className="fas fa-sun"></i>
              ) : (
                <i className="fas fa-moon"></i>
              )}
            </a>
          </div>

          <button
            className="navbar-toggler border-none border-0 p-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent" ref={collapseRef}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* === PROTECTED LINKS (Only when logged in) === */}
              {user && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/dashboard">
                      <i className="fas fa-tachometer-alt me-2"></i>Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/profile">
                      <i className="fas fa-user me-2"></i>Profile
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/jobs/post">
                      <i className="fas fa-upload me-2"></i>Post Job
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/projects">
                      <i className="fas fa-diagram-project me-2"></i>Projects
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/settings">
                      <i className="fas fa-cog me-2"></i>Settings
                    </Link>
                  </li>
                </>
              )}
              <li className="nav-item">
                <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/jobs">
                  Jobs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/blog">
                  Blog
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/media">
                  Media
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark dark:text-white py-2 rounded-md" to="/contact">
                  Contact
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle header-dropdown-toggle text-dark dark:text-white d-flex align-items-center justify-content-between"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <span>More</span>
                  <span className="fas fa-angle-down ms-2"></span>
                </a>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/about">About</Link></li>
                  <li><Link className="dropdown-item" to="/contact">Contact</Link></li>
                  <li><Link className="dropdown-item" to="/media">Media</Link></li>
                  <li><Link className="dropdown-item" to="/blog">Blog</Link></li>
                  <li><hr className="dropdown-divider bg-gray-600" /></li>
                  <li><Link className="dropdown-item" to="/privacy">Privacy Policy</Link></li>
                </ul>
              </li>
            </ul>

            {/* User Menu */}
            {user ? (
              <ul className="navbar-nav">
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle header-dropdown-toggle d-flex align-items-center justify-content-between gap-2 text-dark dark:text-white"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    {/* Profile Picture or Fallback Icon */}
                    {user.profile_picture_url ? (
                      <img
                        src={user.profile_picture_url}
                        alt="Profile"
                        className="rounded-circle"
                        style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                      />
                    ) : (
                      <i className="fas fa-user-circle fa-lg"></i>
                    )}
                    <span className="d-none d-md-inline">{user.name}</span>

                    <span className="fas fa-angle-down ms-2"></span>
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg mt-2">
                    <li>
                      <div className="dropdown-header">
                        <strong>{user.name}</strong><br />
                        <small className="text-gray-400">{user.email}</small>
                      </div>
                    </li>
                    <li><hr className="dropdown-divider bg-gray-600" /></li>
                    <li><Link className="dropdown-item" to="/profile">My Profile</Link></li>
                    <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                    <li><hr className="dropdown-divider bg-gray-600" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt me-2"></i>Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </ul>
            ) : (
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link text-dark dark:text-white header-login-button" to="/login">
                    <i className="fas fa-lock"></i> Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-outline-primary dark:btn-outline-light header-signup-button" to="/register">
                    <i className="fas fa-edit"></i> Register
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}