import axios from 'axios';

// const API_BASE = 'http://127.0.0.1:8000/api';
const API_BASE = 'https://jobsapi.codekali.co.ke/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    // 'Accept': 'application/json',
  },
});

// Fetch CSRF cookie once on app start
export const initCSRF = async () => {
  try {
    // await axios.get('http://127.0.0.1:8000/sanctum/csrf-cookie');
    await axios.get('https://jobsapi.codekali.co.ke/sanctum/csrf-cookie');
  } catch (err) {
    console.warn('CSRF cookie fetch failed (might be cached):', err.message);
  }
};

// Add Bearer token to every request
// Add Bearer token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
 
    // === CRITICAL: Handle FormData correctly ===
  if (config.data instanceof FormData) {
    // Let Axios set the multipart boundary automatically
    delete config.headers['Content-Type']; // just in case
  } else {
    // Only set JSON for non-FormData requests
    config.headers['Content-Type'] = 'application/json';
  }

  return config;
});

// ULTIMATE RESPONSE INTERCEPTOR — CLEAN CONSOLE + SMART HANDLING
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // 401 → Auto logout (unauthenticated)
    if (status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return Promise.reject(error);
    }

    // 400, 403, 422, 404 → Expected validation errors → DO NOT SPAM CONSOLE
    if (status && [400, 403, 422, 404].includes(status)) {
      // Let component handle via .catch() → show toast
      return Promise.reject(error);
    }

    // ONLY LOG REAL UNEXPECTED ERRORS (500, network, timeout, etc.)
    console.error('Unexpected API Error:', {
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      status: status || 'Network Error',
      message: error.response?.data?.message || error.message,
      data: error.response?.data,
    });

    return Promise.reject(error);
  }
);

export const contactAPI = {
  sendMessage: (data) => api.post('/contact', data),
};

// Auth & Profile API
export const authAPI = {
    // sendContactMessage: (data) => api.post('/contact', data),

  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  dashboard: () => api.get('/dashboard'),
  getProfile: () => api.get('/user'),
  // updateProfile: (data) => api.put('/profile', data),
  updateProfile: (data) => api.post('/update/profile', data),
  getAllUsers: () => api.get('/admin/users'),
  assignUserRole: (userId, role) => api.put(`/admin/users/${userId}/role`, { role }),
   // ADD THIS: Create sub-user under company
  createSubUser: (data) => api.post('/company/users', data),
};

 
export const publicAPI = {

  // In your existing publicAPI object
getMedia: (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return api.get(`/media${query ? '?' + query : ''}`);
},

createPublicBlogComment: (data) => api.post('/public/blog_comments', data), // reuse admin route or make public

// In publicAPI
getPublicBlogTags: () => api.get('/blog/tags'),
getPublicBlogCategories: () => api.get('/blog/categories'),
 
  // Public endpoints (no auth required)
getPublicProjects: () => api.get('/public/projects'),
getPublicProjectBySlug: (slug) => api.get(`/public/projects/${slug}`),
 getPublicTasks: () => api.get('/public/tasks'), // ← NEW

// Public
getPublicComments: (slug) => api.get(`/blog/${slug}/comments`),
createPublicBlogComment: (data) => api.post('/public/blog_comments', data),


 // Add to publicAPI
// getPublicBlogPosts: () => api.get('/blog'),
 // getPublicBlogPosts: (url = '/blog') => axios.get(url),
getPublicBlogPost: (slug) => api.get(`/blog/${slug}`),


   getPublicBlogPosts: (params = {}) => {
    const searchParams = new URLSearchParams(
      Object.entries(params).filter(([_, v]) => v != null)
    );
    const query = searchParams.toString();
    return api.get(`/blog${query ? '?' + query : ''}`);
  },


  // new pages routes

    getPageBySlug: (slug) => api.get(`/pages/${slug}`),
  getAllPages: () => api.get('/pages'),
  getSiteSettings: () => api.get('/settings'),
  getMedia: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/media${query ? '?' + query : ''}`);
  },
};

// Add to adminAPI
export const adminAPI = {
  // ... existing

  // Dynamic Pages
  getPages: () => api.get('/admin/pages'),
  getPage: (id) => api.get(`/admin/pages/${id}`),
  createPage: (data) => api.post('/admin/pages', data),
  updatePage: (id, data) => api.put(`/admin/pages/${id}`, data),
  deletePage: (id) => api.delete(`/admin/pages/${id}`),
  publishPage: (id) => api.patch(`/admin/pages/${id}/publish`),
  unpublishPage: (id) => api.patch(`/admin/pages/${id}/unpublish`),

  // Media Management
  uploadMedia: (formData) => api.post('/admin/media', formData),
  getAllMedia: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/media${query ? '?' + query : ''}`);
  },
  deleteMedia: (id) => api.delete(`/admin/media/${id}`),

  // Site Settings
  getSettings: () => api.get('/admin/settings'),
  // updateSettings: (data) => api.put('/admin/settings', data),

 
// updateSettings: (formData) => api.put('/admin/settings', formData),

updateSettings: (formData) => {
  formData.append('_method', 'PUT');
  return api.post('/admin/settings', formData);
},

  // Add to adminAPI
getBlogPosts: () => api.get('/admin/blog'),
createBlogPost: (data) => api.post('/admin/blog', data),
updateBlogPost: (id, data) => api.put(`/admin/blog/${id}`, data),
deleteBlogPost: (id) => api.delete(`/admin/blog/${id}`),

// In adminAPI
getBlogPost: (id) => api.get(`/admin/blog_post/${id}`),

// Blog Categories
getBlogCategories: () => api.get('/admin/blog_categories'),
createBlogCategory: (data) => api.post('/admin/blog_categories', data),
updateBlogCategory: (id, data) => api.put(`/admin/blog_categories/${id}`, data),
deleteBlogCategory: (id) => api.delete(`/admin/blog_categories/${id}`),
getBlogCategory: (id) => api.get(`/admin/blog_categories/${id}`),

// Blog Comments
// Admin
getBlogComments: (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return api.get(`/admin/blog_comments${query ? '?' + query : ''}`);
},
// getBlogComments: () => api.get('/admin/blog_comments'),
createBlogComment: (data) => api.post('/admin/blog_comments', data),
updateBlogComment: (id, data) => api.put(`/admin/blog_comments/${id}`, data),
deleteBlogComment: (id) => api.delete(`/admin/blog_comments/${id}`),
approveBlogComment: (id) => api.patch(`/admin/blog_comments/${id}/approve`),
unapproveBlogComment: (id) => api.patch(`/admin/blog_comments/${id}/unapprove`),
getBlogComment: (id) => api.get(`/admin/blog_comments/${id}`),


// Blog Tags
getBlogTags: () => api.get('/admin/blog_tags'),
createBlogTag: (data) => api.post('/admin/blog_tags', data),
updateBlogTag: (id, data) => api.put(`/admin/blog_tags/${id}`, data),
deleteBlogTag: (id) => api.delete(`/admin/blog_tags/${id}`),
getBlogTag: (id) => api.get(`/admin/blog_tags/${id}`),
  createProject: (data) => api.post('/projects', data),

  getAllUsers: () => api.get('/admin/users'), // or authAPI.getAllUsers() if already defined
getProjects: () => api.get('/projects'),
createTask: (data) => api.post('/tasks', data),

createTaskComment: (taskId, data) => api.post(`/tasks/${taskId}/comments`, data),
getAllTaskComments: () => api.get('/admin/task-comments'),

getTaskComment: (commentId) => api.get(`/comments/${commentId}`), // uses your shallow route
updateTaskComment: (taskId, commentId, data) => api.put(`/comments/${commentId}`, data),
deleteTaskComment: (taskId, commentId) => api.delete(`/comments/${commentId}`),

  // Inside adminAPI or a new taskAPI object
getTasks: () => api.get('/tasks'),
createTask: (data) => api.post('/tasks', data),
updateTask: (id, data) => api.put(`/tasks/${id}`, data),
deleteTask: (id) => api.delete(`/tasks/${id}`),
getTask: (id) => api.get(`/tasks/${id}`),

  // Inside adminAPI object
  getProjects: () => api.get('/projects'),
  createProject: (data) => api.post('/projects', data),
  updateProject: (id, data) => api.put(`/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/projects/${id}`),
  getProject: (id) => api.get(`/projects/${id}`),

  getRoles: () => api.get('/admin/roles'),
  createRole: (name) => api.post('/admin/roles', { name }),
  updateRole: (id, name) => api.put(`/admin/roles/${id}`, { name }),
  deleteRole: (id) => api.delete(`/admin/roles/${id}`),

   // Permission Groups
  getPermissionGroups: () => api.get('/admin/permission-groups/list'), // lightweight for dropdown
  getAllPermissionGroups: () => api.get('/admin/permission-groups'), // full list with counts
  createPermissionGroup: (data) => api.post('/admin/permission-groups', data),
  updatePermissionGroup: (id, data) => api.put(`/admin/permission-groups/${id}`, data),
  deletePermissionGroup: (id) => api.delete(`/admin/permission-groups/${id}`),

  // Permissions (updated to accept object)
  createPermission: (data) => api.post('/admin/permissions', data),
  getPermissions: () => api.get('/admin/permissions'),
  // createPermission: (name) => api.post('/admin/permissions', { name }),
  // updatePermission: (id, name) => api.put(`/admin/permissions/${id}`, { name }),
  deletePermission: (id) => api.delete(`/admin/permissions/${id}`),
  getPermissionUsage: () => api.get('/admin/permissions/usage'), // ← NEW
  updatePermission: (id, data) => api.put(`/admin/permissions/${id}`, data),



  assignRolePermissions: (roleId, permissions) =>
    api.post(`/admin/roles/${roleId}/permissions`, { permissions }),
  getRolePermissions: (roleId) => api.get(`/admin/roles/${roleId}/permissions`),

  getRolePermissionsData: () => api.get('/admin/role-permissions'),
  syncRolePermissions: (roleId, permissions) =>
    api.post('/admin/role-permissions', { role_id: roleId, permissions }),

  getUserPermissions: (userId) => api.get(`/admin/user-permissions/${userId}`),
  syncUserPermissions: (userId, permissions) =>
    api.post(`/admin/user-permissions/${userId}`, { permissions }),


};

// src/api.js – add to existing exports

export const publicJobAPI = {
  getPublicJobs: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/public/jobs${query ? '?' + query : ''}`);
  },
  getPublicJob: (id) => api.get(`/public/jobs/${id}`),

    getJobCategories: () => api.get('/job-categories'),           // ← new
  getJobSkills: () => api.get('/job-skills'),                   // ← new
};

// src/api.js (add these exports to the existing file)
export const jobAPI = {
  getJobs: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/jobs${query ? '?' + query : ''}`);
  },
  createJob: (data) => api.post('/jobs', data),
  getJob: (id) => api.get(`/jobs/${id}`),
  // updateJob: (id, data) => api.put(`/jobs/${id}`, data),
    updateJob: (id, data) => api.post(`/jobs/${id}`, data), 

  deleteJob: (id) => api.delete(`/jobs/${id}`),
  // getPublicJobs: () => api.get('/public/jobs'),
};

export const bidAPI = {
  getBidsForJob: (jobId) => api.get(`/jobs/${jobId}/bids`),
  createBid: (data) => api.post('/bids', data),
  getBid: (id) => api.get(`/bids/${id}`),
  updateBid: (id, data) => api.put(`/bids/${id}`, data),
  deleteBid: (id) => api.delete(`/bids/${id}`),
  getUserBids: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/bids${query ? '?' + query : ''}`);
  },
};

export const contractAPI = {
  getContracts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/contracts${query ? '?' + query : ''}`);
  },
  getContract: (id) => api.get(`/contracts/${id}`),
  createContract: (data) => api.post('/contracts', data),
  updateContract: (id, data) => api.put(`/contracts/${id}`, data),
  deleteContract: (id) => api.delete(`/contracts/${id}`),
};

export const milestoneAPI = {
  getMilestones: (contractId, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/contracts/${contractId}/milestones${query ? '?' + query : ''}`);
  },
  getMilestone: (id) => api.get(`/milestones/${id}`),
  createMilestone: (contractId, data) => api.post(`/contracts/${contractId}/milestones`, data),
  updateMilestone: (id, data) => api.put(`/milestones/${id}`, data),
  deleteMilestone: (id) => api.delete(`/milestones/${id}`),
  approveMilestone: (id, data = {}) => api.patch(`/milestones/${id}/approve`, data),
  payMilestone: (id, data) => api.post(`/payments/milestone/${id}`, data), // Tied to payment, but including here for completeness
};


export const messageAPI = {
  getMessages: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/messages${query ? '?' + query : ''}`);
  },
  sendMessage: (data) => api.post('/messages', data),
};

export const reviewAPI = {
  createReview: (data) => api.post('/reviews', data),
  // etc.
};

export const categoryAPI = {
  getCategories: () => api.get('/categories'),
   getAdminCategories: () => api.get('/admin/categories'),
  getCategory: (id) => api.get(`/admin/categories/${id}`),
  createCategory: (data) => api.post('/admin/categories', data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),
};
 

export const searchAPI = {
  searchJobs: (params) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/search/jobs?${query}`);
  },
  searchFreelancers: (params) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/search/freelancers?${query}`);
  },
};

export const dashboardAPI = {
  getReports: () => api.get('/reports'),
};


// src/api.js (Add notificationAPI)
export const notificationAPI = {
  getNotifications: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get(`/notifications${query ? '?' + query : ''}`);
  },
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.post('/notifications/read-all'),
};


export const paymentAPI = {
  // ... existing
  payMilestone: (milestoneId, data) => api.post(`/payments/milestone/${milestoneId}`, data),
  initiateMpesaPayment: (data) => api.post('/payments/mpesa/initiate', data),
 getMilestone: (id) => api.get(`/milestones/${id}`), // To fetch amount/description
  initiateMpesaPayment: (data) => api.post('/payments/mpesa/initiate', data),
  checkMpesaStatus: (checkoutRequfcategoryapestId) => api.get(`/payments/mpesa/status/${checkoutRequestId}`),
};
 


export default api;