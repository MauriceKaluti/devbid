import { useEffect, useState } from 'react';
import { publicAPI } from '../api';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import Footer from '../components/Footer';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function ProjectPage() {
  const { slug } = useParams(); // e.g., "website-redesign-2025"
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPublicProject = async () => {
      if (!slug) return;

      try {
        setLoading(true);

        const projectRes = await publicAPI.getPublicProjectBySlug(slug);
        const proj = projectRes.data;

        // Use tasks already loaded with the project!
        const projectTasks = proj.tasks || [];

        setProject(proj);
        setTasks(projectTasks);
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Project not found or access denied');
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProject();
  }, [slug]);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  // Progress Charts
  const statusCounts = tasks.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = {
    labels: ['To Do', 'In Progress', 'Completed'],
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
      label: 'Tasks',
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
      <div className="container text-center">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-4 fs-4">Loading project...</p>
      </div>
    </section>
    );
  }

  if (error || !project) {
    return (
    <section>
      <div className="container">
        <div className="alert alert-warning text-center">
          <h4>Project Not Found</h4>
          <p>The project you're looking for doesn't exist or is not publicly accessible.</p>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    </section>
    );
  }

  return (
    <>
    <section>
      <div className="container-fluid">
        {/* Hero Header */}
        <div className="text-center mb-5">
          <h5 className="display-6 fw-bold">{project.name}</h5>
          <p className="lead text-muted">
            Created on {formatDateTime(project.created_at)}
          </p>
        </div>

        <div className="row mb-5">
            {/* Project Info */}
            <div className="col-lg-5">
              <div className="card shadow-sm h-100">
                <div className="card-header bg-gradient bg-primary text-white">
                  <h5 className="mb-0">Project Details</h5>
                </div>
                <div className="card-body">
                  {project.description ? (
                    <p className="card-text">{project.description}</p>
                  ) : (
                    <p className="text-muted fst-italic">No description provided.</p>
                  )}

                  <hr />

                  <div className="row">
                    <div className="col-6">
                      <strong>Start Date</strong>
                      <p className="mb-0">{formatDate(project.start_date)}</p>
                    </div>
                    <div className="col-6">
                      <strong>End Date</strong>
                      <p className="mb-0">{formatDate(project.end_date)}</p>
                    </div>
                    <div className="col-12 mt-3">
                      <strong>Total Tasks</strong>
                      <h4 className="mb-0 text-primary">{tasks.length}</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress & Tasks */}
            <div className="col-lg-7">
                <div className="card shadow-sm h-100 mb-4">
                    <div className="card-header bg-gradient bg-primary text-white">
                      <h5 className="mb-0">Stats</h5>
                    </div>
                    <div className="card-body">
                      {/* Charts */}
                      {tasks.length > 0 && (
                        <div className="row mb-5">
                          <div className="col-md-6">
                            <div className="card shadow-sm">
                              <div className="card-body text-center">
                                <h6>Task Status</h6>
                                <div style={{ height: '260px' }}>
                                  <Pie data={pieData} options={chartOptions} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="card shadow-sm">
                              <div className="card-body text-center">
                                <h6>Priority Distribution</h6>
                                <div style={{ height: '260px' }}>
                                  <Bar data={barData} options={chartOptions} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                </div>
            </div>
        </div>

        {/* Task List */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-light">
            <h5 className="mb-0">Tasks</h5>
          </div>
          <div className="card-body">
            {tasks.length === 0 ? (
              <p className="text-muted text-center py-4">
                No tasks added yet. This project is just getting started!
              </p>
            ) : (
              <ul className="list-group list-group-flush">
                {tasks.map((task) => (
                  <li key={task.id} className="list-group-item px-0 py-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="mb-1">{task.title}</h6>
                        {task.description && (
                          <p className="text-muted small mb-1">{task.description}</p>
                        )}
                        <div className="small text-muted">
                          Due: {formatDate(task.due_date)} • 
                          Assignee: {task.assignee?.name || 'Unassigned'}
                        </div>
                      </div>
                      <div className="text-end">
                        <span className={`badge ${
                          task.status === 'done' ? 'bg-success' :
                          task.status === 'in_progress' ? 'bg-warning text-dark' :
                          'bg-secondary'
                        }`}>
                          {task.status === 'todo' ? 'To Do' :
                           task.status === 'in_progress' ? 'In Progress' : 'Done'}
                        </span>
                        <span className={`badge ms-2 ${
                          task.priority === 'high' ? 'bg-danger' :
                          task.priority === 'medium' ? 'bg-primary' :
                          'bg-info'
                        }`}>
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>

       {/* Footer */}
      <Footer />
    </>
  );
}