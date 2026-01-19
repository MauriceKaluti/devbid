import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AdminProjects() {
  const { user, hasPermission } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getProjects(); // We'll define this below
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

  const filteredProjects = projects.filter(project =>
    project.name?.toLowerCase().includes(search.toLowerCase()) ||
    project.description?.toLowerCase().includes(search.toLowerCase())
  );

  // Add this helper function inside the component (after state declarations)
const truncateDescription = (description, wordLimit = 10) => {
  if (!description) return <em className="text-muted">No description</em>;

  const words = description.trim().split(/\s+/);
  if (words.length <= wordLimit) {
    return description;
  }

  return (
    <span title={description}>
      {words.slice(0, wordLimit).join(' ')}...
    </span>
  );
};

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_tasks') && (
              <li className="breadcrumb-item"><Link to="/admin/tasks">Tasks</Link></li>
            )}
            {user && hasPermission('view_permission_groups') && (
              <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_roles') && (
              <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
            {user && hasPermission('view_users') && (
              <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Projects</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          {/* Header */}
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Manage Projects</h6>
          </div>

          <div className="card-body">
            {/* Alerts */}
            {success && (
              <div className="alert alert-success alert-dismissible fade show border border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                {success}
                <button className="btn-close" onClick={() => setSuccess('')}></button>
              </div>
            )}
            {error && (
              <div className="alert alert-danger alert-dismissible fade show border border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="mb-0">All Projects</h5>
              {hasPermission('create_projects') && (
                <Link to="/admin/projects/create" className="btn btn-success">
                  <i className="fas fa-plus me-2"></i>
                  New Project
                </Link>
              )}
            </div>

            {/* Search */}
            <div className="mb-5">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search by project name or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Loading or Empty State */}
            {loading ? (
              <div className="text-center py-12">
                <div className="spinner-border text-primary dark:text-indigo-400" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Loading projects...</p>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 dark:text-gray-700 mb-4">
                  <i className="fas fa-folder-open"></i>
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  {search ? 'No projects match your search.' : 'No projects yet. Create your first one!'}
                </p>
              </div>
            ) : (
              <div className="table-responsive rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="table table-hover align-middle mb-0 bg-white dark:bg-gray-800">
                      <thead className="bg-gray-50 dark:bg-gray-700 text-xs uppercase font-semibold text-gray-600 dark:text-gray-300 tracking-wider mobile-font">
                    <tr>
                      <th className="px-6 py-4 text-left">#</th>
                      <th className="px-6 py-4 text-left">Project Name</th>
                      <th className="px-6 py-4 text-left">Description</th>
                      <th className="px-6 py-4 text-left">Dates</th>
                      <th className="px-6 py-4 text-center">Tasks</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                    {filteredProjects.map((project, index) => (
                      <tr
                        key={project.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                      >
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 font-medium text-sm sm:px-6">
                          {index + 1}.
                        </td>
                        <td className="px-4 py-4 sm:px-6">
                             <strong className="text-gray-900 dark:text-white text-base sm:text-lg mobile-font">
                            {project.name}
                          </strong>
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300 mobile-font">
                        {truncateDescription(project.description)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 mobile-font">
                          {project.start_date && (
                            <div>Start: {new Date(project.start_date).toLocaleDateString()}</div>
                          )}
                          {project.end_date && (
                            <div>End: {new Date(project.end_date).toLocaleDateString()}</div>
                          )}
                          {!project.start_date && !project.end_date && '—'}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="badge badge-info bg-info text-white std-font">
                            {project.tasks_count || 0} task{project.tasks_count !== 1 ? 's' : ''}
                          </span>
                        </td>
                         <td className="px-6 py-4 text-center">
                        <div className="d-flex justify-content-center gap-2">
                          <Link
                            to={`/admin/projects/${project.id}/edit`}
                            className="btn btn-warning btn-sm std-font"
                          >
                            <i className="fas fa-edit me-1"></i>
                            Edit
                          </Link>
                          <Link
                            to={`/admin/projects/${project.id}`}
                            className="btn btn-primary btn-sm std-font"
                          >
                            <i className="fas fa-eye me-1"></i>
                            View
                          </Link>
                        </div>
                      </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}