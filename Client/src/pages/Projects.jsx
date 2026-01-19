import { useEffect, useState } from 'react';
import { publicAPI } from '../api';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useSkeletonTheme } from '../context/SkeletonThemeContext';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
   const { baseColor, highlightColor } = useSkeletonTheme();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const res = await publicAPI.getPublicProjects();
        setProjects(res.data || []);
      } catch (err) {
        setError('Failed to load projects');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <>
      <section>
        <div className="container-fluid">
          {/* Hero Header */}
          <div className="text-center mb-5">
            <h4 className="display-6 fw-bold mb-3">Our Projects</h4>
            <p className="lead text-muted col-lg-8 mx-auto">
              Explore our active and completed projects. Each one represents a unique challenge and solution.
            </p>
          </div>

          {loading ? (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-4">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="col">
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body d-flex flex-column">
                      {/* Title */}
                      <Skeleton height={28} width="80%" className="mb-3" baseColor={baseColor} highlightColor={highlightColor} />

                      {/* Description */}
                      <Skeleton count={4} className="mb-2" baseColor={baseColor} highlightColor={highlightColor} />

                      {/* Date */}
                      <div className="mt-3">
                        <Skeleton width={140} height={20} baseColor={baseColor} highlightColor={highlightColor} />
                      </div>

                      {/* Footer */}
                      <div className="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">
                        <Skeleton width={90} height={28} baseColor={baseColor} highlightColor={highlightColor} />
                        <Skeleton width={120} height={36} baseColor={baseColor} highlightColor={highlightColor} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="alert alert-warning text-center py-5">
              <h4>Unable to load projects</h4>
              <p className="mb-0">{error}</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="fas fa-folder-open fa-5x text-muted opacity-50"></i>
              </div>
              <h3 className="text-muted">No projects yet</h3>
              <p className="text-muted">Check back soon — exciting things are in the works!</p>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-4">
              {projects.map((project) => (
                <div key={project.id} className="col">
                  <div className="card h-100 shadow-sm border-0 hover-shadow transition">
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title fw-bold">
                        <Link
                          to={`/project/${project.slug}`}
                          className="text-decoration-none text-primary stretched-link"
                        >
                          {project.name}
                        </Link>
                      </h5>

                      <p className="card-text text-muted flex-grow-1">
                        {project.description ? (
                          project.description.length > 120
                            ? project.description.substring(0, 120) + '...'
                            : project.description
                        ) : (
                          <em>No description</em>
                        )}
                      </p>

                      <div className="mt-3">
                        <small className="text-muted">
                          <i className="fas fa-calendar-alt me-1"></i>
                          {project.start_date && project.end_date ? (
                            <>
                              {formatDate(project.start_date)} – {formatDate(project.end_date)}
                            </>
                          ) : project.start_date ? (
                            <>Started {formatDate(project.start_date)}</>
                          ) : project.end_date ? (
                            <>Due {formatDate(project.end_date)}</>
                          ) : (
                            'No dates set'
                          )}
                        </small>
                      </div>

                      <div className="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">
                        <span className="badge bg-primary">
                          {project.tasks_count || 0} task{project.tasks_count !== 1 ? 's' : ''}
                        </span>
                        <Link
                          to={`/project/${project.slug}`}
                          className="btn btn-outline-primary btn-sm"
                        >
                          View Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}