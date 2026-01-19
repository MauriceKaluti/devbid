// src/pages/admin/CreateTask.jsx
import { useEffect, useState, useMemo } from 'react';
import { adminAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import Select from 'react-select'; // ← New import
import { useTheme } from '../context/ThemeContext'; // Add this

export default function CreateTask() {
  const { user, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    project_id: '',
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    due_date: '',
    assigned_to: '',
  });

  // Extract project_id from URL
  const queryParams = new URLSearchParams(location.search);
  const urlProjectId = queryParams.get('project_id');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [projRes, userRes] = await Promise.all([
          adminAPI.getProjects(),
          adminAPI.getAllUsers(),
        ]);
        setProjects(projRes.data || []);
        setUsers(userRes.data || []);

        if (urlProjectId) {
          const foundProject = (projRes.data || []).find(p => p.id == urlProjectId);
          if (foundProject) {
            setForm(prev => ({ ...prev, project_id: urlProjectId }));
          } else {
            toast.warn('Invalid project ID in URL');
          }
        }
      } catch (err) {
        setError('Failed to load projects or users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [urlProjectId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.project_id || !form.title.trim()) {
      toast.warn('Project and title are required');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await adminAPI.createTask({
        project_id: Number(form.project_id),
        title: form.title.trim(),
        description: form.description.trim() || null,
        status: form.status,
        priority: form.priority,
        due_date: form.due_date || null,
        assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
      });

      toast.success('Task created successfully!');
      navigate('/admin/tasks');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || 'Failed to create task';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // React Select options
  const projectOptions = useMemo(() => 
    projects.map(proj => ({
      value: proj.id,
      label: proj.name,
    })), 
    [projects]
  );

  const userOptions = useMemo(() => 
    users.map(u => ({
      value: u.id,
      label: `${u.name} (${u.email})`,
    })), 
    [users]
  );

  const selectedProjectOption = projectOptions.find(opt => opt.value == form.project_id) || null;
  const selectedUserOption = userOptions.find(opt => opt.value == form.assigned_to) || null;

  // Inside your component, after selectedProjectOption

const selectedProject = projects.find(p => p.id == form.project_id);

// Calculate min/max dates from selected project
const projectStartDate = selectedProject?.start_date 
  ? selectedProject.start_date.split('T')[0]  // Extract YYYY-MM-DD
  : null;

const projectEndDate = selectedProject?.end_date 
  ? selectedProject.end_date.split('T')[0]
  : null;

// Only enable date restrictions if project has at least one date
const hasDateRange = projectStartDate || projectEndDate;


  const { darkMode } = useTheme(); // Get from context

const getCustomStyles = (darkMode) => ({
  control: (provided, state) => ({
    ...provided,
    minHeight: '38px',
    backgroundColor: darkMode ? '#334155' : '#ffffff', // slate-700 / white
    borderColor: state.isFocused
      ? (darkMode ? '#818cf8' : '#80bdff') // indigo-400 / blue focus
      : (darkMode ? '#475569' : '#ced4da'), // slate-600 / gray-400
    color: darkMode ? '#f1f5f9' : '#212529', // slate-100 / dark text
    boxShadow: state.isFocused
      ? `0 0 0 0.25rem rgba(${darkMode ? '129,140,248' : '0,123,255'}, 0.25)`
      : 'none',
    '&:hover': {
      borderColor: darkMode ? '#818cf8' : '#80bdff',
    },
  }),

  placeholder: (provided) => ({
    ...provided,
    color: darkMode ? '#94a3b8' : '#6c757d', // slate-400 / secondary text
  }),

  singleValue: (provided) => ({
    ...provided,
    color: darkMode ? '#f1f5f9' : '#212529', // slate-100 / dark text
  }),

  input: (provided) => ({
    ...provided,
    color: darkMode ? '#f1f5f9' : '#212529',
  }),

  menu: (provided) => ({
    ...provided,
    backgroundColor: darkMode ? '#334155' : '#ffffff', // slate-700 / white
    border: darkMode ? '1px solid #475569' : '1px solid #ced4da',
    zIndex: 9999,
  }),

  menuList: (provided) => ({
    ...provided,
    padding: 0,
  }),

  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? (darkMode ? '#6366f1' : '#007bff') // indigo-500 / primary blue
      : state.isFocused
      ? (darkMode ? '#475569' : '#e9ecef') // slate-600 / light gray hover
      : (darkMode ? '#334155' : '#ffffff'), // default bg
    color: state.isSelected
      ? '#ffffff'
      : (darkMode ? '#f1f5f9' : '#212529'),
    '&:active': {
      backgroundColor: darkMode ? '#6366f1' : '#007bff',
    },
  }),

  indicatorSeparator: () => ({
    display: 'none',
  }),

  dropdownIndicator: (provided) => ({
    ...provided,
    color: darkMode ? '#cbd5e1' : '#6c757d', // slate-300 / secondary
    '&:hover': {
      color: darkMode ? '#f1f5f9' : '#495057',
    },
  }),

  clearIndicator: (provided) => ({
    ...provided,
    color: darkMode ? '#cbd5e1' : '#6c757d',
    '&:hover': {
      color: darkMode ? '#fca5a5' : '#dc3545',
    },
  }),

  // Multi-value (optional)
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: darkMode ? '#475569' : '#e2e6ea',
  }),

  multiValueLabel: (provided) => ({
    ...provided,
    color: darkMode ? '#f1f5f9' : '#212529',
  }),

  multiValueRemove: (provided) => ({
    ...provided,
    '&:hover': {
      backgroundColor: '#dc3545',
      color: 'white',
    },
  }),
});

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      borderColor: state.isFocused ? '#80bdff' : '#ced4da',
      boxShadow: state.isFocused ? '0 0 0 0.2rem rgba(0,123,255,.25)' : 'none',
      '&:hover': { borderColor: '#80bdff' }
    })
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
            <li className="breadcrumb-item active" aria-current="page">Create Task</li>
          </ol>
        </nav>

        <div className="card border-0 shadow-lg bg-white dark:bg-gray-800">
          <div className="card-header bg-primary dark:bg-indigo-600 text-white border-0">
            <h6 className="mb-0 font-semibold">
              Create New Task
              {selectedProjectOption && (
                <span className="ms-3 small opacity-75">
                  for project: <strong>{selectedProjectOption.label}</strong>
                </span>
              )}
            </h6>
          </div>

          <div className="card-body">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show">
                {error}
                <button className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}>
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-4 text-lg">Loading projects and users...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="row g-4">
                {/* Project Selection - Searchable */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Project <span className="text-danger">*</span></label>
                  <Select
                    options={projectOptions}
                    value={selectedProjectOption}
                    onChange={(option) => setForm({ ...form, project_id: option ? option.value : '' })}
                    placeholder={urlProjectId ? 'Locked to selected project' : 'Search and select project...'}
                    isSearchable={true}
                    isClearable={!urlProjectId}
                    isDisabled={!!urlProjectId}
                    required
                    noOptionsMessage={() => 'No projects found'}
                     styles={{
                      ...getCustomStyles(darkMode),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    }}
                    menuPlacement="auto"           // ← Flips menu up/down to fit screen
                    menuPortalTarget={document.body} // ← Keeps menu visible over overflow parents
                    menuPosition="fixed"           // ← PREVENTS BODY SCROLLBAR
                    className="react-select-container"
                    classNamePrefix="react-select"

                  />
                  {urlProjectId && selectedProjectOption && (
                    <small className="text-muted d-block mt-2">
                      Pre-selected from project detail page
                    </small>
                  )}
                </div>

                {/* Title */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Task Title <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control shadow-none"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Implement user authentication"
                    required
                    maxLength={255}
                    autoFocus={!urlProjectId}
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control shadow-none"
                    rows="4"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Provide details about the task..."
                  />
                </div>

                {/* Status & Priority */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Status</label>
                  <select className="form-select shadow-none" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold">Priority</label>
                  <select className="form-select shadow-none" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

              {/* Due Date - Restricted to Project Timeline */}
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Due Date</label>
                  <input
                    type="date"
                    className="form-control shadow-none"
                    value={form.due_date}
                    onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                    min={projectStartDate || undefined}   // Enable only if project has start date
                    max={projectEndDate || undefined}     // Enable only if project has end date
                    disabled={!form.project_id}            // Disable if no project selected
                  />
                  {form.project_id && hasDateRange && (
                    <small className="text-muted d-block mt-2">
                      Must be between project dates:
                      {projectStartDate && ` ${new Date(projectStartDate).toLocaleDateString()}`}
                      {projectStartDate && projectEndDate && ' – '}
                      {projectEndDate && ` ${new Date(projectEndDate).toLocaleDateString()}`}
                    </small>
                  )}
                  {form.project_id && !hasDateRange && (
                    <small className="text-muted d-block mt-2">
                      No date restrictions (project has no start/end date)
                    </small>
                  )}
                  {!form.project_id && (
                    <small className="text-muted d-block mt-2">
                      Select a project first
                    </small>
                  )}
                </div>

                {/* Assignee - Searchable */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Assign To</label>


                  <Select
                    options={userOptions}
                    value={selectedUserOption}
                    onChange={(option) => setForm({ ...form, assigned_to: option ? option.value : '' })}
                    placeholder="Search and select user..."
                    isSearchable={true}
                        isClearable
                    styles={{
                      ...getCustomStyles(darkMode),
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    }}
                    menuPlacement="auto"
                    menuPortalTarget={document.body}
                    menuPosition="fixed"
                    className="react-select-container"
                    classNamePrefix="react-select"
                    noOptionsMessage={() => 'No users found'}
                  />
                </div>

                {/* Actions */}
                <div className="col-12 text-end">
                  <Link to="/admin/tasks" className="btn btn-secondary me-3">
                    Cancel
                  </Link>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating...
                      </>
                    ) : (
                      'Create Task'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}