// src/pages/TaskDetail.jsx
import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function TaskDetail() {
  const { user, hasPermission } = useAuth();
  const { id } = useParams(); // Task ID
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [project, setProject] = useState(null);
  const [projectTasks, setProjectTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        setLoading(true);

        const [taskRes, tasksRes] = await Promise.all([
          adminAPI.getTask(id),
          adminAPI.getTasks(),
        ]);

        const currentTask = taskRes.data;
        const allTasks = tasksRes.data || [];

        setTask(currentTask);
        setComments(currentTask.comments || []);
        setProject(currentTask.project || null);

        // Get all tasks in the same project for progress stats
        if (currentTask.project_id) {
          const projTasks = allTasks.filter(t => t.project_id == currentTask.project_id);
          setProjectTasks(projTasks);
        }
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load task details';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchTaskDetails();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      toast.warn('Comment cannot be empty');
      return;
    }

    try {
      const res = await adminAPI.createTaskComment(id, { comment: newComment.trim() });
      const created = res.data;
      created.user = { id: user.id, name: user.name }; // Optimistic UI

      setComments([...comments, created]);
      setNewComment('');
      toast.success('Comment added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add comment');
    }
  };

  const handleDeleteTask = async () => {
    const result = await Swal.fire({
      title: 'Delete Task?',
      text: `Delete "${task?.title}"? All comments will also be deleted.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteTask(id);
      toast.success('Task deleted successfully');
      navigate('/admin/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'todo': return 'bg-secondary';
      case 'in_progress': return 'bg-warning text-dark';
      case 'done': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'low': return 'bg-info';
      case 'medium': return 'bg-primary';
      case 'high': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  // Project Progress Charts Data
  const statusCounts = projectTasks.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = {
    labels: ['To Do', 'In Progress', 'Done'],
    datasets: [{
      data: [
        statusCounts['todo'] || 0,
        statusCounts['in_progress'] || 0,
        statusCounts['done'] || 0,
      ],
      backgroundColor: ['#6c757d', '#ffc107', '#28a745'],
      borderWidth: 2,
      borderColor: '#fff',
    }],
  };

  const priorityCounts = projectTasks.reduce((acc, t) => {
    acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, {});

  const barData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [{
      label: 'Tasks by Priority',
      data: [
        priorityCounts['low'] || 0,
        priorityCounts['medium'] || 0,
        priorityCounts['high'] || 0,
      ],
      backgroundColor: ['#17a2b8', '#007bff', '#dc3545'],
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  if (loading) {
    return (
      <section>
        <div className="container-fluid text-center py-12">
          <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-4 text-lg">Loading task details...</p>
        </div>
      </section>
    );
  }

  if (error || !task) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-danger text-center py-5">
            {error || 'Task not found'}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container-fluid">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/dashboard">Home</Link></li>
            {project && (
              <li className="breadcrumb-item"><Link to={`/admin/projects/${project.id}`}>{project.name}</Link></li>
            )}
            <li className="breadcrumb-item"><Link to="/admin/tasks">Tasks</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{task.title}</li>
          </ol>
        </nav>

        <div className="row g-4">
          {/* Task Info Card */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg h-100">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Task Details</h6>
                <div>
                  {hasPermission('edit_tasks') && (
                    <Link to={`/admin/tasks/${id}/edit`} className="btn btn-sm btn-light me-2">
                      <i className="fas fa-edit"></i>
                    </Link>
                  )}
                  {hasPermission('delete_tasks') && (
                    <button onClick={handleDeleteTask} className="btn btn-sm btn-danger">
                      <i className="fas fa-trash"></i>
                    </button>
                  )}
                </div>
              </div>
              <div className="card-body">
                <h4 className="mb-3">{task.title}</h4>

                <div className="mb-3">
                  <strong>Description</strong>
                  <p className="mt-2 text-muted">
                    {task.description || <em>No description</em>}
                  </p>
                </div>

                <div className="row text-sm mb-3">
                  <div className="col-6"><strong>Status</strong></div>
                  <div className="col-6 text-end">
                    <span className={`badge ${getStatusBadge(task.status)}`}>
                      {task.status === 'todo' ? 'To Do' : task.status === 'in_progress' ? 'In Progress' : 'Done'}
                    </span>
                  </div>

                  <div className="col-6 mt-3"><strong>Priority</strong></div>
                  <div className="col-6 text-end mt-3">
                    <span className={`badge ${getPriorityBadge(task.priority)}`}>
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                  </div>

                  <div className="col-6 mt-3"><strong>Due Date</strong></div>
                  <div className="col-6 text-end mt-3">{formatDate(task.due_date)}</div>

                  <div className="col-6 mt-3"><strong>Assignee</strong></div>
                  <div className="col-6 text-end mt-3">
                    {task.assignee?.name || <em className="text-muted">Unassigned</em>}
                  </div>

                  <div className="col-6 mt-3"><strong>Project</strong></div>
                  <div className="col-6 text-end mt-3">
                    {project ? (
                      <Link to={`/admin/projects/${project.id}`} className="text-primary">
                        {project.name}
                      </Link>
                    ) : '—'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comments & Project Progress */}
          <div className="col-lg-8">
            {/* Project Progress Charts */}
            {project && projectTasks.length > 0 && (
              <div className="card border-0 shadow mb-4">
                <div className="card-header bg-info text-white">
                  <h6 className="mb-0">Project Progress Overview</h6>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <h6 className="text-center mb-3">Task Status Distribution</h6>
                      <div style={{ height: '260px' }}>
                        <Pie data={pieData} options={chartOptions} />
                      </div>
                    </div>
                    <div className="col-md-6 mb-4">
                      <h6 className="text-center mb-3">Tasks by Priority</h6>
                      <div style={{ height: '260px' }}>
                        <Bar data={barData} options={chartOptions} />
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-muted small">
                    Based on {projectTasks.length} task{projectTasks.length !== 1 ? 's' : ''} in this project
                  </div>
                </div>
              </div>
            )}

            {/* Comments Section */}
            <div className="card border-0 shadow-lg">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Comments ({comments.length})</h6>
                <Link
                  to={`/admin/task-comments/create?task_id=${id}`}
                  className="btn btn-light btn-sm"
                >
                  <i className="fas fa-plus me-2"></i>Add Comment
                </Link>
              </div>
              <div className="card-body" id="comments">
                {comments.length === 0 ? (
                  <div className="text-center py-8 text-muted">
                    <i className="fas fa-comments fa-4x mb-4 opacity-25"></i>
                    <p>No comments yet. Be the first to comment!</p>
                  </div>
                ) : (
                  <div className="list-group list-group-flush">
                    {comments.map((comment) => (
                      <div key={comment.id} className="list-group-item px-0 py-4 border-bottom">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <strong>{comment.user?.name || 'Unknown User'}</strong>
                            <small className="text-muted ms-3">
                              {new Date(comment.created_at).toLocaleString()}
                            </small>
                            <p className="mt-2 mb-0">{comment.comment}</p>
                          </div>
                          {comment.user_id === user?.id && (
                            <div className="ms-3">
                              <Link
                                to={`/admin/task-comments/${comment.id}/edit`}
                                className="btn btn-sm btn-outline-warning me-2"
                              >
                                <i className="fas fa-edit"></i>
                              </Link>
                              <Link
                                to={`/admin/task-comments/${comment.id}/delete`}
                                className="btn btn-sm btn-outline-danger"
                              >
                                <i className="fas fa-trash"></i>
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}