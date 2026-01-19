import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { useEffect, useLayoutEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import AdminUsers from "./pages/AdminUsers";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import ProjectPage from "./pages/ProjectPage";
import TaskDetail from "./pages/TaskDetail";
import AdminTasks from "./pages/AdminTasks";
import AdminProjects from "./pages/AdminProjects";
import AdminTaskComments from "./pages/AdminTaskComments";
import CreateUser from "./pages/CreateUser";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import AdminBlogPosts from "./pages/AdminBlogPosts";
import AdminBlogCategories from "./pages/AdminBlogCategories";
import AdminBlogTags from "./pages/AdminBlogTags";
import AdminBlogComments from "./pages/AdminBlogComments";
import CreateBlogPost from "./pages/CreateBlogPost";
import CreateBlogCommentAdmin from "./pages/CreateBlogCommentAdmin";
import CreateBlogCategory from "./pages/CreateBlogCategory";
import CreateBlogTag from "./pages/CreateBlogTag";
import EditBlogPost from "./pages/EditBlogPost";
import CreateProject from "./pages/CreateProject";
import CreateTask from "./pages/CreateTask";
import CreateTaskComment from "./pages/CreateTaskComment";
import EditTask from "./pages/EditTask";
import AdminPages from "./pages/AdminPages";
import AdminPagesCreate from "./pages/AdminPagesCreate";
import AdminPagesEdit from "./pages/AdminPagesEdit";

import AdminCategories from "./pages/AdminCategories";
import AdminCategoriesCreate from "./pages/AdminCategoriesCreate";
import AdminCategoriesEdit from "./pages/AdminCategoriesEdit";

import DynamicPage from "./pages/DynamicPage";
import AdminSettings from "./pages/AdminSettings";
import AdminMediaLibrary from "./pages/AdminMediaLibrary";
import PublicMediaGallery from "./pages/PublicMediaGallery";
import EditBlogCategory from "./pages/EditBlogCategory";
import EditBlogCommentAdmin from "./pages/EditBlogCommentAdmin";
import EditBlogTag from "./pages/EditBlogTag";
import EditProject from "./pages/EditProject";
import EditTaskComment from "./pages/EditTaskComment";
import DeleteTaskComment from "./pages/DeleteTaskComment";
import AdminRoles from "./pages/AdminRoles";
import AdminPermissions from "./pages/AdminPermissions";
import AdminPermissionGroups from "./pages/AdminPermissionGroups";
import AdminRolePermissions from "./pages/AdminRolePermissions";
import AdminUserPermissions from "./pages/AdminUserPermissions";

import JobPosting from "./pages/JobPosting";
import JobUpdate from "./pages/JobUpdate";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import BidSubmit from "./pages/BidSubmit";
import BidList from "./pages/BidList";
import Search from "./pages/Search";
import Messaging from "./pages/Messaging";
import Reports from "./pages/Reports";
import ContractManagement from "./pages/ContractManagement";
import MilestoneManagement from "./pages/MilestoneManagement";
import PaymentProcessing from "./pages/PaymentProcessing";
import ReviewForm from "./pages/ReviewForm";
import AdminPanel from "./pages/AdminPanel";
import NotificationList from "./pages/NotificationList";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import Layout from "./components/Layout";
import PermissionGuard from "./components/PermissionGuard";
import AccessDenied from "./pages/AccessDenied";

function ScrollToTop() {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.key]);

  return null;
}

function AppLoading() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="text-center">
        <div
          className="spinner-border text-primary"
          style={{ width: "4rem", height: "4rem" }}
        ></div>
        <p className="mt-3 fs-5">Loading...</p>
      </div>
    </div>
  );
}

function SmartLayout() {
  const { user, loading } = useAuth();
  if (loading) return <AppLoading />;
  return (
    <Layout user={user}>
      <Outlet />
    </Layout>
  );
}

function AppContent() {
  const { user } = useAuth();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SmartLayout />}>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/" element={<Home />} />

          <Route path="/project/:slug" element={<ProjectPage />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/blog" element={<BlogList />} />
          <Route path="/media" element={<PublicMediaGallery />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          {/* Dynamic Pages */}
          <Route path="/:slug" element={<DynamicPage />} />

          {/* Protected User Routes */}
          <Route
            path="/dashboard"
            element={user ? <Dashboard /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/profile"
            element={user ? <Profile /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/settings"
            element={user ? <Settings /> : <Navigate to="/login" replace />}
          />

          {/* Job & Freelance Routes - with Permission Guards only */}

          {/* Publicly accessible */}
          <Route path="/jobs" element={<JobList />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/search" element={<Search />} />

          {/* Require specific permissions (assumes user is already authenticated) */}
          <Route
            path="/jobs/post"
            element={
              <PermissionGuard permission="create_jobs">
                <JobPosting />
              </PermissionGuard>
            }
          />

          <Route
            path="/jobs/:id/bid"
            element={
              <PermissionGuard permission="create_bids">
                <BidSubmit />
              </PermissionGuard>
            }
          />


             <Route
            path="/jobs/:id/edit"
            element={
              <PermissionGuard permission="edit_jobs">
                <JobUpdate />
              </PermissionGuard>
            }
          />


          <Route
            path="/jobs/:id/bids"
            element={
              <PermissionGuard permission="view_bids">
                <BidList />
              </PermissionGuard>
            }
          />

          <Route path="/messages" element={<Messaging />} />

          <Route
            path="/reports"
            element={
              <PermissionGuard permission="view_analytics">
                <Reports />
              </PermissionGuard>
            }
          />

          <Route
            path="/contracts"
            element={
              <PermissionGuard permission="view_contracts">
                <ContractManagement />
              </PermissionGuard>
            }
          />

          <Route
            path="/contracts/:id/milestones"
            element={
              <PermissionGuard permission="manage_milestones">
                <MilestoneManagement />
              </PermissionGuard>
            }
          />

          <Route
            path="/payments"
            element={
              <PermissionGuard permission="view_payments">
                <PaymentProcessing />
              </PermissionGuard>
            }
          />

          <Route
            path="/reviews/post"
            element={
              <PermissionGuard permission="create_reviews">
                <ReviewForm />
              </PermissionGuard>
            }
          />

          <Route path="/notifications" element={<NotificationList />} />

          {/* ADMIN ROUTES — Now 100% Secure */}
          <Route path="/admin">
            <Route index element={<Navigate to="/admin/users" replace />} />

            {/* Fixed: Use relative path */}
            <Route
              path="settings"
              element={
                <PermissionGuard permission="view_settings">
                  <AdminSettings />
                </PermissionGuard>
              }
            />

            {/* Admin Pages */}
            <Route
              path="pages"
              element={
                <PermissionGuard permission="view_pages">
                  <AdminPages />
                </PermissionGuard>
              }
            />

            <Route
              path="pages/create"
              element={
                <PermissionGuard permission="create_pages">
                  <AdminPagesCreate />
                </PermissionGuard>
              }
            />

            <Route
              path="pages/:id/edit"
              element={
                <PermissionGuard permission="edit_pages">
                  <AdminPagesEdit />
                </PermissionGuard>
              }
            />



            <Route
              path="categories"
              element={
                <PermissionGuard permission="view_categories">
                  <AdminCategories />
                </PermissionGuard>
              }
            />

            <Route
              path="categories/create"
              element={
                <PermissionGuard permission="create_categories">
                  <AdminCategoriesCreate />
                </PermissionGuard>
              }
            />

            <Route
              path="categories/:id/edit"
              element={
                <PermissionGuard permission="edit_categories">
                  <AdminCategoriesEdit />
                </PermissionGuard>
              }
            />

            <Route
              path="media"
              element={
                <PermissionGuard permission="view_media">
                  <AdminMediaLibrary />
                </PermissionGuard>
              }
            />

            <Route
              path="blog"
              element={
                <PermissionGuard permission="view_blog_posts">
                  <AdminBlogPosts />
                </PermissionGuard>
              }
            />

            <Route
              path="blog/create"
              element={
                <PermissionGuard permission="create_blog_posts">
                  <CreateBlogPost />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_categories"
              element={
                <PermissionGuard permission="view_blog_categories">
                  <AdminBlogCategories />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_tags"
              element={
                <PermissionGuard permission="view_blog_tags">
                  <AdminBlogTags />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_comments"
              element={
                <PermissionGuard permission="view_blog_comments">
                  <AdminBlogComments />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_comment/create"
              element={
                <PermissionGuard permission="create_blog_comments">
                  <CreateBlogCommentAdmin />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_category/create"
              element={
                <PermissionGuard permission="create_blog_posts">
                  <CreateBlogCategory />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_tag/create"
              element={
                <PermissionGuard permission="create_blog_tags">
                  <CreateBlogTag />
                </PermissionGuard>
              }
            />

            <Route
              path="blog/:id/edit"
              element={
                <PermissionGuard permission="edit_blog_posts">
                  <EditBlogPost />
                </PermissionGuard>
              }
            />

            <Route
              path="users/create"
              element={
                <PermissionGuard permission="create_users">
                  <CreateUser />
                </PermissionGuard>
              }
            />

            <Route
              path="users"
              element={
                <PermissionGuard permission="view_users">
                  <AdminUsers />
                </PermissionGuard>
              }
            />

            <Route
              path="roles"
              element={
                <PermissionGuard permission="view_roles">
                  <AdminRoles />
                </PermissionGuard>
              }
            />

            <Route
              path="projects"
              element={
                <PermissionGuard permission="view_projects">
                  <AdminProjects />
                </PermissionGuard>
              }
            />

            <Route
              path="tasks"
              element={
                <PermissionGuard permission="view_tasks">
                  <AdminTasks />
                </PermissionGuard>
              }
            />

            <Route
              path="task_comments"
              element={
                <PermissionGuard permission="view_task_comments">
                  <AdminTaskComments />
                </PermissionGuard>
              }
            />

            <Route
              path="projects/create"
              element={
                <PermissionGuard permission="create_projects">
                  <CreateProject />
                </PermissionGuard>
              }
            />

            <Route
              path="tasks/create"
              element={
                <PermissionGuard permission="create_tasks">
                  <CreateTask />
                </PermissionGuard>
              }
            />

            <Route
              path="task-comments/create"
              element={
                <PermissionGuard permission="create_task_comments">
                  <CreateTaskComment />
                </PermissionGuard>
              }
            />

            <Route
              path="projects/:id"
              element={
                <PermissionGuard permission="view_projects">
                  <ProjectDetail />
                </PermissionGuard>
              }
            />

            <Route
              path="tasks/:id"
              element={
                <PermissionGuard permission="view_tasks">
                  <TaskDetail />
                </PermissionGuard>
              }
            />

            <Route
              path="tasks/:id/edit"
              element={
                <PermissionGuard permission="edit_tasks">
                  <EditTask />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_categories/:id/edit"
              element={
                <PermissionGuard permission="edit_blog_categories">
                  <EditBlogCategory />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_comments/:id/edit"
              element={
                <PermissionGuard permission="edit_blog_comments">
                  <EditBlogCommentAdmin />
                </PermissionGuard>
              }
            />

            <Route
              path="blog_tags/:id/edit"
              element={
                <PermissionGuard permission="edit_blog_tags">
                  <EditBlogTag />
                </PermissionGuard>
              }
            />

            <Route
              path="projects/:id/edit"
              element={
                <PermissionGuard permission="edit_projects">
                  <EditProject />
                </PermissionGuard>
              }
            />

            <Route
              path="task-comments/:commentId/delete"
              element={
                <PermissionGuard permission="delete_task_comments">
                  <DeleteTaskComment />
                </PermissionGuard>
              }
            />

            <Route
              path="permission-groups"
              element={
                <PermissionGuard permission="view_permission_groups">
                  <AdminPermissionGroups />
                </PermissionGuard>
              }
            />

            <Route
              path="permissions"
              element={
                <PermissionGuard permission="view_permissions">
                  <AdminPermissions />
                </PermissionGuard>
              }
            />

            <Route
              path="role-permissions"
              element={
                <PermissionGuard permission="view_role_permissions">
                  <AdminRolePermissions />
                </PermissionGuard>
              }
            />

            <Route
              path="user-permissions/:id"
              element={
                <PermissionGuard permission="view_user_permissions">
                  <AdminUserPermissions />
                </PermissionGuard>
              }
            />

            <Route
              path="panel"
              element={
                <PermissionGuard permission="view_dashboard">
                  <AdminPanel />
                </PermissionGuard>
              }
            />
          </Route>

          {/* Root & 404 */}
          {/*<Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />*/}
          <Route path="/access-denied" element={<AccessDenied />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
