import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import './index.css';
import './dark.css';
import './colors.css';
import { BrowserRouter as Router } from 'react-router-dom';

// Toast Notifications
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider } from './context/ThemeContext'; // Import
import { SkeletonThemeProvider } from './context/SkeletonThemeContext.jsx'; // ← new

// CSRF for Sanctum
import { initCSRF } from './api';

// Initialize CSRF cookie once on app start
initCSRF();

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <ThemeProvider>
       <SkeletonThemeProvider>  {/* ← wrap here */}
    <Router>
      <App />
      
      {/* BEAUTIFUL TOAST CONTAINER — DARK MODE + ANIMATED */}
      <ToastContainer
        position="top-right"
        autoClose={6000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastStyle={{
          backgroundColor: '#1f2937',
          color: '#e5e7eb',
          borderRadius: '12px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
          fontFamily: 'inherit',
        }}
        progressStyle={{
          background: 'linear-gradient(to right, #10b981, #34d399)',
        }}
         icon={({ type }) => {
    switch (type) {
      case 'success':
        return <i className="fas fa-check-circle text-success me-2 fa-lg"></i>;
      case 'error':
        return <i className="fas fa-times-circle text-danger me-2 fa-lg"></i>;
      case 'warning':
        return <i className="fas fa-exclamation-triangle text-warning me-2 fa-lg"></i>;
      case 'info':
      default:
        return <i className="fas fa-info-circle text-info me-2 fa-lg"></i>;
    }
  }}
      />
    </Router>
     </SkeletonThemeProvider>  
     </ThemeProvider>
  </StrictMode>
);