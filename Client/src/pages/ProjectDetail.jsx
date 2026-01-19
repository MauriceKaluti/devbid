import { useEffect, useState } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Footer from '../components/Footer';
import Swal from 'sweetalert2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function ProjectDetail() {
  const { user, hasPermission } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        setLoading(true);

        const [projectRes, tasksRes] = await Promise.all([
          adminAPI.getProject(id),
          adminAPI.getTasks(),
        ]);

        const proj = projectRes.data;
        const allTasks = tasksRes.data || [];
        const projectTasks = allTasks.filter(task => task.project_id == id);

        setProject(proj);
        setTasks(projectTasks);
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load project details';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [id]);

  const handleDeleteProject = async () => {
    const result = await Swal.fire({
      title: 'Delete Project?',
      html: `<p>Are you sure you want to delete <strong>"${project?.name}"</strong>?</p>
             <p class="text-muted small">All associated tasks and comments will also be deleted.</p>
             <p><small>This action cannot be undone.</small></p>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
      confirmButtonColor: '#dc3545',
    });

    if (!result.isConfirmed) return;

    try {
      await adminAPI.deleteProject(id);
      toast.success('Project deleted successfully');
      navigate('/admin/projects');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete project');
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

  // Add this new function alongside your existing formatDate
const formatDateTime = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true, // 3:34 PM instead of 15:34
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
  const statusCounts = tasks.reduce((acc, t) => {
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

  const priorityCounts = tasks.reduce((acc, t) => {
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
          <p className="mt-4 text-lg">Loading project details...</p>
        </div>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section>
        <div className="container-fluid">
          <div className="alert alert-danger text-center py-5">
            {error || 'Project not found'}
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
            <li className="breadcrumb-item"><Link to="/admin/projects">Projects</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{project.name}</li>
          </ol>
        </nav>

        <div className="row g-4">
          {/* Project Info Card */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg h-100">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Project Overview</h6>
                <div>
                  {hasPermission('edit_projects') && (
                    <Link to={`/admin/projects/${id}/edit`} className="btn btn-sm btn-light me-2">
                      <i className="fas fa-edit"></i>
                    </Link>
                  )}
                  {hasPermission('delete_projects') && (
                    <button onClick={handleDeleteProject} className="btn btn-sm btn-danger">
                      <i className="fas fa-trash"></i>
                    </button>
                  )}
                </div>
              </div>
              <div className="card-body">
                <h4 className="card-title mb-3">{project.name}</h4>

                <div className="mb-4">
                  <strong>Description</strong>
                  <p className="text-muted mt-2">
                    {project.description || <em>No description provided</em>}
                  </p>
                </div>

                <div className="row text-sm">
                  <div className="col-6"><strong>Start Date:</strong></div>
                  <div className="col-6 text-end">{formatDate(project.start_date)}</div>

                  <div className="col-6 mt-2"><strong>End Date:</strong></div>
                  <div className="col-6 text-end mt-2">{formatDate(project.end_date)}</div>


                    <div className="col-6 mt-2"><strong>Created On:</strong></div>
                  <div className="col-6 text-end mt-2">{formatDateTime(project.created_at)}</div>

                  <div className="col-12 mt-4 pt-3 border-top">
                    <div className="d-flex justify-content-between align-items-center">
                      <strong>Total Tasks</strong>
                      <span className="badge bg-primary fs-6">{tasks.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Progress Charts + Tasks List */}
          <div className="col-lg-8">
            {/* Project Progress Charts */}
            {tasks.length > 0 && (
              <div className="card border-0 shadow mb-4">
                <div className="card-header bg-info text-white">
                  <h6 className="mb-0">Project Progress Overview</h6>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <h6 className="text-center mb-3">Task Status Distribution</h6>
                      <div style={{ height: '280px' }}>
                        <Pie data={pieData} options={chartOptions} />
                      </div>
                    </div>
                    <div className="col-md-6 mb-4">
                      <h6 className="text-center mb-3">Tasks by Priority</h6>
                      <div style={{ height: '280px' }}>
                        <Bar data={barData} options={chartOptions} />
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-muted small">
                    Based on {tasks.length} task{tasks.length !== 1 ? 's' : ''} in this project
                  </div>
                </div>
              </div>
            )}

            {/* Tasks List */}
            <div className="card border-0 shadow-lg">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h6 className="mb-0">Tasks in this Project</h6>
                {hasPermission('create_tasks') && (
                  <Link
                    to={`/admin/tasks/create?project_id=${id}`}
                    className="btn btn-light btn-sm"
                  >
                    <i className="fas fa-plus me-2"></i>New Task
                  </Link>
                )}
              </div>
              <div className="card-body">
                {tasks.length === 0 ? (
                  <div className="text-center py-8 text-muted">
                    <i className="fas fa-tasks fa-4x mb-4 opacity-25"></i>
                    <p>No tasks yet. Create the first one!</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Title</th>
                          <th>Assignee</th>
                          <th>Status</th>
                          <th>Priority</th>
                          <th>Due Date</th>
                          <th className="text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tasks.map((task, index) => (
                          <tr key={task.id}>
                            <td className="text-muted">{index + 1}</td>
                            <td>
                              <Link to={`/admin/tasks/${task.id}`} className="text-decoration-none fw-medium">
                                {task.title}
                              </Link>
                            </td>
                            <td>
                              {task.assignee?.name || <em className="text-muted">Unassigned</em>}
                            </td>
                            <td>
                              <span className={`badge ${getStatusBadge(task.status)}`}>
                                {task.status === 'todo' ? 'To Do' :
                                 task.status === 'in_progress' ? 'In Progress' : 'Done'}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${getPriorityBadge(task.priority)}`}>
                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                              </span>
                            </td>
                            <td>{formatDate(task.due_date)}</td>
                            <td className="text-center">
                              <Link to={`/admin/tasks/${task.id}`} className="btn btn-primary btn-sm">
                                <i className="fas fa-eye"></i>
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
        </div>
      </div>
    </section>
  );
}