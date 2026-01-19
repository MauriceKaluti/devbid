// src/pages/Settings.jsx
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

export default function Settings() {
 
   const { darkMode, setDarkMode } = useTheme();


  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
 

  return (
    <section>
      <div className="container min-vh-100 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <h1 className="display-6 fw-bold mb-5 text-primary dark:text-indigo-400">
          Settings
        </h1>
        <div className="row g-4">
          {/* Preferences */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4 bg-white dark:bg-slate-800">
              <div className="card-header bg-white dark:bg-slate-900 border-0">
                <h5 className="mb-0 text-gray-800 dark:text-white">
                  Preferences
                </h5>
              </div>
              <div className="card-body">
                <div className="form-check form-switch mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="notifications"
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                  />
                  <label className="form-check-label text-gray-700 dark:text-gray-300" htmlFor="notifications">
                    Push Notifications
                  </label>
                </div>

                <div className="form-check form-switch mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="emailAlerts"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                  />
                  <label className="form-check-label text-gray-700 dark:text-gray-300" htmlFor="emailAlerts">
                    Email Alerts
                  </label>
                </div>

                {/* Dark Mode Toggle */}
                <div className="form-check form-switch d-flex align-items-center">
                  <input
                    className="form-check-input me-3"
                    type="checkbox"
                    id="darkMode"
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                  />
                  <label className="form-check-label text-gray-700 dark:text-gray-300" htmlFor="darkMode">
                    Dark Mode
                  </label>
                  <div className="ms-auto">
                    {darkMode ? (
                      <i className="fas fa-moon text-indigo-400 fa-lg"></i>
                    ) : (
                      <i className="fas fa-sun text-yellow-400 fa-lg"></i>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="card border-0 shadow-sm bg-white dark:bg-slate-800">
              <div className="card-header bg-white dark:bg-slate-900 border-0">
                <h5 className="mb-0 text-gray-800 dark:text-white">
                  Security
                </h5>
              </div>
              <div className="card-body">
                <button className="btn btn-outline-danger w-100 text-start d-flex align-items-center justify-content-between mb-3 hover:bg-red-50 dark:hover:bg-red-900">
                  <span>Change Password</span>
                  <i className="fas fa-chevron-right"></i>
                </button>
                <hr className="border-gray-300 dark:border-gray-700" />
                <button className="btn btn-outline-warning w-100 text-start d-flex align-items-center justify-content-between hover:bg-yellow-50 dark:hover:bg-yellow-900/20">
                  <span>Enable Two-Factor Auth</span>
                  <i className="fas fa-chevron-right"></i>
                </button>

                     <hr className="border-gray-300 dark:border-gray-700" />
                <Link to={`https://jobsapi.codekali.co.ke/log-viewer`} className="btn btn-outline-warning w-100 text-start d-flex align-items-center justify-content-between hover:bg-yellow-50 dark:hover:bg-yellow-900/20">
                  <span>View Logs</span>
                  <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm bg-white dark:bg-slate-800">
              <div className="card-header bg-white dark:bg-slate-900 border-0">
                <h5 className="mb-0 text-danger">
                  Danger Zone
                </h5>
              </div>
              <div className="card-body">
                <button className="btn btn-outline-danger w-100 mb-3">
                  Export My Data
                </button>
                <button className="btn btn-danger w-100">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}