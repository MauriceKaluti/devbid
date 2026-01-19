// src/pages/admin/AdminTasks.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function AdminTasks() {
  const { user, hasPermission } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const res = await adminAPI.getTasks();
        setTasks(res.data || []);
      } catch (err) {
        setError('Failed to load tasks');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(task =>
    task.title?.toLowerCase().includes(search.toLowerCase()) ||
    task.description?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'todo': return 'bg-secondary';
      case 'in_progress': return 'bg-warning';
      case 'done': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getPriorityBadgeColor = (priority) => {
    switch (priority) {
      case 'low': return 'bg-info';
      case 'medium': return 'bg-primary';
      case 'high': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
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
            {user && hasPermission('view_permission_groups') && (
              <li className="breadcrumb-item"><Link to="/admin/permission-groups">Groups</Link></li>
            )}
            {user && hasPermission('view_roles') && (
              <li className="breadcrumb-item"><Link to="/admin/roles">Roles</Link></li>
            )}
            {user && hasPermission('view_users') && (
              <li className="breadcrumb-item"><Link to="/admin/users">Users</Link></li>
            )}
            <li className="breadcrumb-item active" aria-current="page">Tasks</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          {/* Header */}
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">Manage Tasks</h6>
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
              <h5 className="mb-0">All Tasks</h5>
              {hasPermission('create_tasks') && (
                <Link to="/admin/tasks/create" className="btn btn-success">
                  <i className="fas fa-plus me-2"></i>
                  New Task
                </Link>
              )}
            </div>

            {/* Search */}
            <div className="mb-5">
              <input
                type="text"
                className="form-control form-control-lg shadow-sm bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Search by task title or description..."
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
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">Loading tasks...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 dark:text-gray-700 mb-4">
                  <i className="fas fa-tasks"></i>
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  {search ? 'No tasks match your search.' : 'No tasks yet. Create one to get started!'}
                </p>
              </div>
            ) : (
              <div className="table-responsive rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="table table-hover align-middle mb-0 bg-white dark:bg-gray-800">
                  <thead className="bg-gray-50 dark:bg-gray-700 text-xs uppercase font-semibold text-gray-600 dark:text-gray-300 tracking-wider">
                    <tr>
                      <th className="px-6 py-4 text-left">#</th>
                      <th className="px-6 py-4 text-left">Task Title</th>
                      <th className="px-6 py-4 text-left">Project</th>
                      <th className="px-6 py-4 text-left">Assignee</th>
                      <th className="px-6 py-4 text-center">Status</th>
                      <th className="px-6 py-4 text-center">Priority</th>
                      <th className="px-6 py-4 text-left">Due Date</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredTasks.map((task, index) => (
                      <tr
                        key={task.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                      >
                        <td className="px-6 py-4 text-gray-500 dark:text-gray-400 font-medium text-sm">
                          {index + 1}.
                        </td>
                        <td className="px-6 py-4">
                          <strong className="text-gray-900 dark:text-white">
                            {task.title}
                          </strong>
                          {task.description && (
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              {task.description.length > 80
                                ? task.description.substring(0, 80) + '...'
                                : task.description}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {task.project?.name || <em className="text-muted">No Project</em>}
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                          {task.assignee?.name || <em className="text-muted">Unassigned</em>}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`badge ${getStatusBadgeColor(task.status)} text-white std-font`}>
                            {task.status === 'todo' ? 'To Do' :
                             task.status === 'in_progress' ? 'In Progress' :
                             task.status === 'done' ? 'Done' : task.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`badge ${getPriorityBadgeColor(task.priority)} text-white std-font`}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(task.due_date)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <Link to={`/admin/tasks/${task.id}/edit`} className="btn btn-warning btn-sm std-font me-2">
                          <i className="fas fa-edit me-1"></i>
                          Edit
                          </Link>
                          <Link to={`/admin/tasks/${task.id}`} className="btn btn-primary btn-sm std-font">
                          <i className="fas fa-eye me-1"></i>
                          View
                          </Link>

                        <Link
                        to={`/admin/task-comments/create?task_id=${task.id}`}
                        className="btn btn-success btn-sm"
                        >
                        <i className="fas fa-comment-medical me-1"></i>
                        Add Comment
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