import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout, loading, hasRole, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Loading state with Bootstrap skeleton
  if (loading) {
    return (
      <div className="container py-5">
        <div className="row">
          <div className="col-12">
            <div className="placeholder-glow">
              <div
                className="placeholder col-6 bg-primary"
                style={{ height: "40px" }}
              ></div>
              <div className="card mt-4">
                <div className="card-body">
                  <div
                    className="placeholder col-12"
                    style={{ height: "150px" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (

<section>
  <div className="container-fluid">
    {/* Page Header */}
    <div className="d-flex justify-content-between align-items-center mb-5">
      <div>
        <h3 className="display-6 fw-bold text-primary">
          <i className="fas fa-tachometer-alt me-3"></i>Dashboard
        </h3>
        <p className="text-muted fs-5">
          Welcome back, <strong>{user?.name || "User"}</strong>!
        </p>
      </div>

      <button
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="btn btn-danger btn-lg d-flex align-items-center gap-2 shadow-sm"
      >
        {isLoggingOut ? (
          <>
            <span
              className="spinner-border spinner-border-sm"
              role="status"
            ></span>
            Logging out...
          </>
        ) : (
          <>
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </>
        )}
      </button>
    </div>

    <div className="row mb-5">
      {user && hasPermission("view_permission_groups") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link
            className="text-decoration-none"
            to="/admin/permission-groups"
          >
            <div className="card border-0 shadow-sm h-100 bg-success text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-users-cog fa-3x opacity-75"></i>
                </div>
                <span>Manage Permission Groups</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {user && hasPermission("view_permissions") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/permissions">
            <div className="card border-0 shadow-sm h-100 bg-navy text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-lock fa-3x opacity-75"></i>
                </div>
                <span>Manage Permissions</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {user && hasPermission("view_role_permissions") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/role-permissions">
            <div className="card border-0 shadow-sm h-100 bg-warning text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-users-cog fa-3x opacity-75"></i>
                </div>
                <span>Manage Role Permissions</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {user && hasPermission("view_users") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/users">
            <div className="card border-0 shadow-sm h-100 bg-primary text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-users fa-3x opacity-75"></i>
                </div>
                <span>Manage Users</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {user && hasPermission("view_roles") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/roles">
            <div className="card border-0 shadow-sm h-100 bg-info text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-user-tie fa-3x opacity-75"></i>
                </div>
                <span>Manage Roles</span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {user && hasPermission("view_tasks") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/tasks">
            <div className="card border-0 shadow-sm h-100 bg-danger text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-list-check fa-3x opacity-75"></i>
                </div>
                <span>Manage Tasks</span>
              </div>
            </div>
          </Link>
        </div>
      )}

        {user && hasPermission("view_projects") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/projects">
            <div className="card border-0 shadow-sm h-100 bg-indigo text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-diagram-project fa-3x opacity-75"></i>
                </div>
                <span>Manage Projects</span>
              </div>
            </div>
          </Link>
        </div>
      )}

          {user && hasPermission("view_task_comments") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/task_comments">
            <div className="card border-0 shadow-sm h-100 bg-orange text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-comment-dots fa-3x opacity-75"></i>
                </div>
                <span>Manage Task Comments</span>
              </div>
            </div>
          </Link>
        </div>
      )}


                   {user && hasPermission("view_blog_categories") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/blog_categories">
            <div className="card border-0 shadow-sm h-100 bg-indigo text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-list-alt fa-3x opacity-75"></i>
                </div>
                <span>Manage Blog Categories</span>
              </div>
            </div>
          </Link>
        </div>
      )}


                         {user && hasPermission("view_blog_tags") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/blog_tags">
            <div className="card border-0 shadow-sm h-100 bg-pink text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-tags fa-3x opacity-75"></i>
                </div>
                <span>Manage Blog Tags</span>
              </div>
            </div>
          </Link>
        </div>
      )}

    {user && hasPermission("view_blog_posts") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/blog">
            <div className="card border-0 shadow-sm h-100 bg-fuchsia text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-upload fa-3x opacity-75"></i>
                </div>
                <span>Manage Blog Posts</span>
              </div>
            </div>
          </Link>
        </div>
      )}



    {user && hasPermission("view_blog_comments") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/blog_comments">
            <div className="card border-0 shadow-sm h-100 bg-navy text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-comment fa-3x opacity-75"></i>
                </div>
                <span>Manage Blog Comments</span>
              </div>
            </div>
          </Link>
        </div>
      )}

        {user && hasPermission("view_pages") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/pages">
            <div className="card border-0 shadow-sm h-100 bg-burgundy text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-plus fa-3x opacity-75"></i>
                </div>
                <span>Manage Pages</span>
              </div>
            </div>
          </Link>
        </div>
      )}

             {user && hasPermission("view_media") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/media">
            <div className="card border-0 shadow-sm h-100 bg-green text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-image fa-3x opacity-75"></i>
                </div>
                <span>Manage Media</span>
              </div>
            </div>
          </Link>
        </div>
      )}

                {user && hasPermission("view_settings") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/settings">
            <div className="card border-0 shadow-sm h-100 bg-pink text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-cog fa-3x opacity-75"></i>
                </div>
                <span>Manage Settings</span>
              </div>
            </div>
          </Link>
        </div>
      )}


   {user && hasPermission("view_categories") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/admin/categories">
            <div className="card border-0 shadow-sm h-100 bg-green text-white">
              <div className="card-body">
                <div className="">
                  <i className="fas fa-list-alt fa-3x opacity-75"></i>
                </div>
                <span>Manage Categories</span>
              </div>
            </div>
          </Link>
        </div>
      )}


         {user && hasPermission("view_jobs") && (
        <div className="col-md-6 col-lg-3 mb-3">
          <Link className="text-decoration-none" to="/jobs">
            <div className="card border-0 shadow-sm h-100 bg-info text-white">
              <div className="card-body">
                <div className="flex-shrink-0 mb-3">
                  <i className="fas fa-briefcase fa-3x opacity-75"></i>
                </div>
                <span>Manage Jobs</span>
              </div>
            </div>
          </Link>
        </div>
      )}

    </div>


        {/* Quick Actions */}
    <div className="mt-5 mb-4 text-center">
      <h4 className="mb-4 text-secondary">Quick Actions</h4>
      <div className="d-flex flex-wrap justify-content-center gap-3">
          
    {user && hasPermission("create_projects") && (
        <Link to={'/admin/projects/create'} className="btn btn-outline-primary btn-lg px-5">
          <i className="fas fa-plus-circle me-2"></i>New Project
        </Link>
      )}

     {user && hasPermission("create_tasks") && (
               <Link to={'/admin/tasks/create'} className="btn btn-outline-success btn-lg px-5">
          <i className="fas fa-tasks me-2"></i>Create Task
        </Link>
      )}


     {user && hasPermission("create_users") && (
          <Link to={'/admin/users/create'} className="btn btn-outline-info btn-lg px-5">
          <i className="fas fa-users me-2"></i>Add User
        </Link>
      )}
       


      </div>
    </div>

    {/* Stats Cards */}
    <div className="row g-4 mb-5">
      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card border-0 shadow-sm h-100 bg-danger text-white">
          <div className="card-body d-flex align-items-center">
            <div className="flex-shrink-0">
              <i className="fas fa-tasks fa-3x opacity-75"></i>
            </div>
            <div className="flex-grow-1 ms-4">
              <h5 className="mb-1">Tasks</h5>
              <h3 className="mb-0">24</h3>
              <small>8 pending</small>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card border-0 shadow-sm h-100 bg-success text-white">
          <div className="card-body d-flex align-items-center">
            <div className="flex-shrink-0">
              <i className="fas fa-check-circle fa-3x opacity-75"></i>
            </div>
            <div className="flex-grow-1 ms-4">
              <h5 className="mb-1">Completed</h5>
              <h3 className="mb-0">142</h3>
              <small>This month</small>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card border-0 shadow-sm h-100 bg-warning text-white">
          <div className="card-body d-flex align-items-center">
            <div className="flex-shrink-0">
              <i className="fas fa-clock fa-3x opacity-75"></i>
            </div>
            <div className="flex-grow-1 ms-4">
              <h5 className="mb-1">Pending</h5>
              <h3 className="mb-0">8</h3>
              <small>Requires action</small>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 mb-3">
        <div className="card border-0 shadow-sm h-100 bg-info text-white">
          <div className="card-body d-flex align-items-center">
            <div className="flex-shrink-0">
              <i className="fas fa-users fa-3x opacity-75"></i>
            </div>
            <div className="flex-grow-1 ms-4">
              <h5 className="mb-1">Team Members</h5>
              <h3 className="mb-0">12</h3>
              <small>Active</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Main Content Row */}
    <div className="row g-4">
      {/* User Info Card */}
      <div className="col-lg-4">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-header bg-white border-0">
            <h5 className="mb-0">
              <i className="fas fa-user-circle me-2 text-primary"></i>
              Your Profile
            </h5>
          </div>
          <div className="card-body text-center">
            <div
              className="avatar bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
              style={{ width: "100px", height: "100px", fontSize: "40px" }}
            >
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <h4 className="mb-1">{user?.name}</h4>
            <p className="text-muted mb-3">{user?.email}</p>
            <div className="d-grid gap-2">
              <Link to="/profile" className="btn btn-outline-primary btn-sm">
                <i className="fas fa-user-edit me-2"></i>Edit Profile
              </Link>
              <Link
                to="/profile"
                className="btn btn-outline-secondary btn-sm"
              >
                <i className="fas fa-key me-2"></i>Change Password
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="col-lg-8">
        <div className="card border-0 shadow-sm h-100">
          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h5 className="mb-0">
              <i className="fas fa-history me-2 text-success"></i>
              Recent Activity
            </h5>
            <a href="#" className="small text-muted">
              View all
            </a>
          </div>
          <div className="card-body">
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0 d-flex align-items-center">
                <i className="fas fa-check-circle text-success me-3"></i>
                <div>
                  <strong>Completed task:</strong> Design new landing page
                  <small className="text-muted d-block">2 hours ago</small>
                </div>
              </li>
              <li className="list-group-item px-0 d-flex align-items-center">
                <i className="fas fa-comment text-info me-3"></i>
                <div>
                  <strong>New comment</strong> on your project
                  <small className="text-muted d-block">5 hours ago</small>
                </div>
              </li>
              <li className="list-group-item px-0 d-flex align-items-center">
                <i className="fas fa-user-plus text-primary me-3"></i>
                <div>
                  <strong>John Doe</strong> joined your team
                  <small className="text-muted d-block">Yesterday</small>
                </div>
              </li>
              <li className="list-group-item px-0 d-flex align-items-center">
                <i className="fas fa-bell text-warning me-3"></i>
                <div>
                  <strong>Reminder:</strong> Team meeting at 3 PM
                  <small className="text-muted d-block">2 days ago</small>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>



    {/* DEBUG: Remove after fixing */}
    <div className="alert alert-info mb-3">
      <strong>Debug Permissions:</strong>
      <pre>{JSON.stringify(user?.permissions, null, 2)}</pre>
    </div>

    <div className="alert alert-warning mb-3">
      <strong>Debug Roles:</strong>
      <pre>{JSON.stringify(user?.roles, null, 2)}</pre>
    </div>
  </div>
</section>


  );
}
