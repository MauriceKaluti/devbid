import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="text-center">
        <div className="mb-5">
          <h1 className="display-1 fw-bold text-primary">404</h1>
          <h2 className="display-5">Oops! Page Not Found</h2>
          <p className="lead text-muted">
            The page you're looking for seems to have taken a vacation
          </p>
        </div>

        <div className="mb-5">
          <i className="fas fa-satellite-dish fa-10x text-secondary opacity-25"></i>
        </div>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/dashboard" className="btn btn-primary btn-lg px-5">
            <i className="fas fa-home me-2"></i>Back to Dashboard
          </Link>
          <Link to="/" className="btn btn-outline-secondary btn-lg px-5">
            <i className="fas fa-compass me-2"></i>Go Home
          </Link>
        </div>

        <div className="mt-5 text-muted">
          <small>
            Error Code: 404 • Lost in cyberspace since {new Date().getFullYear()}
          </small>
        </div>
      </div>
    </div>
    </section>
  );
}