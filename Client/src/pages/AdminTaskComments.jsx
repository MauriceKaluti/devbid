// src/pages/admin/AdminTaskComments.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AdminTaskComments() {
  const { user, hasPermission } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchAllComments = async () => {
      try {
        setLoading(true);
        // We'll add this endpoint to fetch all accessible comments
        const res = await adminAPI.getAllTaskComments();
        setComments(res.data || []);
      } catch (err) {
        setError('Failed to load task comments');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllComments();
  }, []);

  const filteredComments = comments.filter(comment =>
    comment.comment?.toLowerCase().includes(search.toLowerCase()) ||
    comment.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    comment.task?.title?.toLowerCase().includes(search.toLowerCase()) ||
    comment.task?.project?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {user && hasPermission('view_projects') && (
              <li className="breadcrumb-item"><Link to="/admin/projects">Projects</Link></li>
            )}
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
            <li className="breadcrumb-item active" aria-current="page">Task Comments</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          {/* Header */}
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">All Task Comments</h6>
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
              <h5 className="mb-0">Recent Comments</h5>
              <div className="text-muted small">
                Total: {filteredComments.length} comment{filteredComments.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Search */}
            <div className="mb-5">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search by comment text, user, task, or project..."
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
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Loading comments...</p>
              </div>
            ) : filteredComments.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 dark:text-gray-700 mb-4">
                  <i className="fas fa-comments"></i>
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  {search ? 'No comments match your search.' : 'No comments yet. Start discussing tasks!'}
                </p>
              </div>
            ) : (
              <div className="table-responsive rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="table table-hover align-middle mb-0 bg-white dark:bg-gray-800">
                  <thead className="bg-gray-50 dark:bg-gray-700 text-xs uppercase font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                    <tr>
                      <th className="px-6 py-4 text-left">#</th>
                      <th className="px-6 py-4 text-left">Comment</th>
                      <th className="px-6 py-4 text-left">Author</th>
                      <th className="px-6 py-4 text-left">Task</th>
                      <th className="px-6 py-4 text-left">Project</th>
                      <th className="px-6 py-4 text-left">Posted</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredComments.map((comment, index) => (
                      <tr
                        key={comment.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                      >
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 font-medium text-sm">
                          {index + 1}.
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          <div className="max-w-md">
                            "{truncateText(comment.comment, 120)}"
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <strong className="text-gray-900 dark:text-white">
                            {comment.user?.name || 'Unknown User'}
                          </strong>
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {comment.task ? (
                            <Link to={`/admin/tasks/${comment.task.id}`} className="text-primary hover:underline">
                              {comment.task.title}
                            </Link>
                          ) : (
                            <em className="text-muted">Deleted Task</em>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {comment.task?.project ? (
                            <Link to={`/admin/projects/${comment.task.project.id}`} className="text-primary hover:underline">
                              {comment.task.project.name}
                            </Link>
                          ) : (
                            <em className="text-muted">—</em>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(comment.created_at)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {comment.task && (
                            <Link
                              to={`/admin/tasks/${comment.task.id}#comments`}
                              className="btn btn-primary btn-sm std-font"
                            >
                              <i className="fas fa-eye me-1"></i>
                              View Task
                            </Link>
                          )}

    <Link
    to={`/admin/task-comments/${comment.id}/edit`}
    className="btn btn-sm btn-outline-warning ms-2"
  >
    <i className="fas fa-edit"></i>
  </Link>

      <Link
      to={`/admin/task-comments/${comment.id}/delete`}
      className="btn btn-sm btn-outline-danger"
    >
      <i className="fas fa-trash"></i>
    </Link>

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