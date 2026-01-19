<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\PermissionGroupController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskCommentController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\BlogCategoryController;
use App\Http\Controllers\BlogTagController;
use App\Http\Controllers\BlogCommentController;

use App\Http\Controllers\PageController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\SettingController;

use App\Http\Controllers\JobSkillController;
use App\Http\Controllers\JobCategoryController;

use App\Http\Controllers\JobController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\BidController;
use App\Http\Controllers\ContractController;
use App\Http\Controllers\MilestoneController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Public routes (no auth middleware)
Route::prefix('public')->group(function () {
    Route::get('/jobs', [JobController::class, 'publicIndex']);
    Route::get('/jobs/{id}', [JobController::class, 'publicShow']);
});



Route::get('/categories', [CategoryController::class, 'categories']);

// Search
Route::get('/search/jobs', [SearchController::class, 'jobs']);
Route::get('/search/freelancers', [SearchController::class, 'freelancers']);

    // Public Dynamic Pages
Route::get('/pages', [PageController::class, 'index']);
Route::get('/pages/{slug}', [PageController::class, 'show']);

// Public category & skill lists (no auth)
Route::get('/job-categories', [JobCategoryController::class, 'index']);
Route::get('/job-skills', [JobSkillController::class, 'index']);

// Public Site Settings (cached)
Route::get('/settings', [SettingController::class, 'show']);

// Public Media (optional: only featured or approved)
Route::get('/media', [MediaController::class, 'publicIndex']);

// Public Contact Form Route
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:global');

// PUBLIC PROJECT ENDPOINTS
Route::get('/public/projects', [ProjectController::class, 'publicIndex']);
Route::get('/public/projects/{slug}', [ProjectController::class, 'publicShow']);

// PUBLIC TASKS ENDPOINT - No auth required
Route::get('/public/tasks', [TaskController::class, 'publicIndex']);


// Public: Get site settings (no auth required - cached)
Route::get('/settings', [SettingController::class, 'show']);
 

// Public
Route::get('/blog/categories', [BlogController::class, 'categories']);
Route::get('/blog/tags', [BlogController::class, 'tags']);

// routes/api.php - Add these public routes
Route::get('/blog', [BlogController::class, 'blog']);
Route::get('/blog/{slug}', [BlogController::class, 'show']); // ← Matches any string (including numbers)

// Public routes (no auth needed for viewing approved comments)
Route::get('/blog/{slug}/comments', [BlogCommentController::class, 'publicComments']);

Route::post('/public/blog_comments', [BlogCommentController::class, 'createPublic']);



Route::middleware('auth:sanctum')->group(function () {

    Route::get('/dashboard', [AuthController::class, 'dashboard']);
 
    
        Route::post('/update/profile', [AuthController::class, 'updateProfile']); // ← New route


    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

});

// Route::middleware(['auth:sanctum', 'role:superadmin|admin|moderator'])->group(function () {

// });


// All admin role/permission routes - protected by Sanctum + individual permissions
Route::middleware('auth:sanctum')->group(function () {

    // User management - requires 'view_users'
    Route::middleware('permission:view_users')->group(function () {
        Route::get('/admin/users', [RoleController::class, 'users']);
        Route::put('/admin/users/{user}/role', [RoleController::class, 'assignRole']);
    });

    // User direct permissions - requires 'view_user_permissions'
    Route::middleware('permission:view_user_permissions')->group(function () {
        Route::get('/admin/user-permissions/{user}', [RoleController::class, 'userPermissions']);
        Route::post('/admin/user-permissions/{user}', [RoleController::class, 'syncUserPermissions']);
    });

    // Role management - requires 'view_roles'
    Route::middleware('permission:view_roles')->group(function () {
        Route::get('/admin/roles', [RoleController::class, 'index']);
        Route::post('/admin/roles', [RoleController::class, 'store']);
        Route::put('/admin/roles/{id}', [RoleController::class, 'update']);
        Route::delete('/admin/roles/{id}', [RoleController::class, 'destroy']);
        Route::get('/admin/roles/{id}/permissions', [RoleController::class, 'getRolePermissions']);
        Route::post('/admin/roles/{id}/permissions', [RoleController::class, 'assignPermissions']);
    });

    // Role-permission sync (bulk) - separate permission
    Route::middleware('permission:view_role_permissions')->group(function () {
        Route::get('/admin/role-permissions', [RoleController::class, 'rolePermissionsIndex']);
        Route::post('/admin/role-permissions', [RoleController::class, 'syncRolePermissions']);
    });

    // Permission management - requires 'view_permissions'
    Route::middleware('permission:view_permissions')->group(function () {
        Route::apiResource('/admin/permissions', PermissionController::class)
            ->only(['index', 'store', 'update', 'destroy']);

        Route::get('/admin/permissions/usage', [PermissionController::class, 'usage']);

    });


    // Permission Groups Management
 


   Route::middleware('permission:view_permissions')->group(function () {
     Route::get('/admin/permission-groups/list', [PermissionGroupController::class, 'list']); // for dropdown
    Route::apiResource('/admin/permission-groups', PermissionGroupController::class);

    });


        // List users — requires view_users
    Route::get('/company/users', [UserController::class, 'index'])
        ->middleware('permission:view_users');

    // Create user — requires create_users
    Route::post('/company/users', [UserController::class, 'store'])
        ->middleware('permission:create_users');

    // Update user — requires edit_users
    Route::put('/company/users/{user}', [UserController::class, 'update'])
        ->middleware('permission:edit_users');

    // Delete user — requires delete_users
    Route::delete('/company/users/{user}', [UserController::class, 'destroy'])
        ->middleware('permission:delete_users');

    // Show single user
    Route::get('/company/users/{user}', [UserController::class, 'show'])
        ->middleware('permission:view_users');


            // Projects Routes
    Route::get('/projects', [ProjectController::class, 'index'])->middleware('permission:view_projects');
    Route::post('/projects', [ProjectController::class, 'store'])->middleware('permission:create_projects');
    Route::get('/projects/{project}', [ProjectController::class, 'show'])->middleware('permission:view_projects');
    Route::put('/projects/{project}', [ProjectController::class, 'update'])->middleware('permission:edit_projects');
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->middleware('permission:delete_projects');

    // Tasks Routes
    Route::get('/tasks', [TaskController::class, 'index'])->middleware('permission:view_tasks');
    Route::post('/tasks', [TaskController::class, 'store'])->middleware('permission:create_tasks');
    Route::get('/tasks/{task}', [TaskController::class, 'show'])->middleware('permission:view_tasks');
    Route::put('/tasks/{task}', [TaskController::class, 'update'])->middleware('permission:edit_tasks');
    Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->middleware('permission:delete_tasks');

    // Task Comments Routes (shallow style - comment routes are under tasks)
    Route::get('/tasks/{task}/comments', [TaskCommentController::class, 'index'])->middleware('permission:view_task_comments');
    Route::post('/tasks/{task}/comments', [TaskCommentController::class, 'store'])->middleware('permission:create_task_comments');
    Route::get('/comments/{comment}', [TaskCommentController::class, 'show'])->middleware('permission:view_task_comments');
    Route::put('/comments/{comment}', [TaskCommentController::class, 'update'])->middleware('permission:edit_task_comments');
    Route::delete('/comments/{comment}', [TaskCommentController::class, 'destroy'])->middleware('permission:delete_task_comments');
    
    Route::get('/admin/task-comments', [TaskCommentController::class, 'all'])
    ->middleware('permission:view_task_comments');


    // Notifications
Route::get('/notifications', [NotificationController::class, 'index'])->middleware('permission:view_notifications');
Route::patch('/notifications/{id}/read', [NotificationController::class, 'markAsRead'])->middleware('permission:edit_notifications');
Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead'])->middleware('permission:edit_notifications');





// Admin Blog Categories
Route::get('/admin/blog_categories', [BlogCategoryController::class, 'index'])
    ->middleware('permission:view_blog_categories');
Route::post('/admin/blog_categories', [BlogCategoryController::class, 'store'])
    ->middleware('permission:create_blog_categories');
Route::get('/admin/blog_categories/{category}', [BlogCategoryController::class, 'show'])
    ->middleware('permission:view_blog_categories');
Route::put('/admin/blog_categories/{category}', [BlogCategoryController::class, 'update'])
    ->middleware('permission:edit_blog_categories');
Route::delete('/admin/blog_categories/{category}', [BlogCategoryController::class, 'destroy'])
    ->middleware('permission:delete_blog_categories');
    
    
    // Admin Blog Tags
Route::get('/admin/blog_tags', [BlogTagController::class, 'index'])
    ->middleware('permission:view_blog_tags');
Route::post('/admin/blog_tags', [BlogTagController::class, 'store'])
    ->middleware('permission:create_blog_tags');
Route::get('/admin/blog_tags/{tag}', [BlogTagController::class, 'show'])
    ->middleware('permission:view_blog_tags');
Route::put('/admin/blog_tags/{tag}', [BlogTagController::class, 'update'])
    ->middleware('permission:edit_blog_tags');
Route::delete('/admin/blog_tags/{tag}', [BlogTagController::class, 'destroy'])
    ->middleware('permission:delete_blog_tags');

    Route::get('/admin/blog', [BlogController::class, 'index'])->middleware('permission:view_blog_posts');
    Route::post('/admin/blog', [BlogController::class, 'store'])->middleware('permission:create_blog_posts');
    Route::put('/admin/blog/{post}', [BlogController::class, 'update'])->middleware('permission:edit_blog_posts');
    Route::delete('/admin/blog/{post}', [BlogController::class, 'destroy'])->middleware('permission:delete_blog_posts');

Route::get('/admin/blog_post/{post}', [BlogController::class, 'showAdmin'])->middleware('permission:view_blog_posts'); // ← NEW



 
// Admin Blog Comments
Route::get('/admin/blog_comments', [BlogCommentController::class, 'index'])
    ->middleware('permission:view_blog_comments');
Route::post('/admin/blog_comments', [BlogCommentController::class, 'store'])
    ->middleware('permission:create_blog_comments');
Route::get('/admin/blog_comments/{comment}', [BlogCommentController::class, 'show'])
    ->middleware('permission:view_blog_comments');
Route::put('/admin/blog_comments/{comment}', [BlogCommentController::class, 'update'])
    ->middleware('permission:edit_blog_comments');
Route::delete('/admin/blog_comments/{comment}', [BlogCommentController::class, 'destroy'])
    ->middleware('permission:delete_blog_comments');
Route::patch('/admin/blog_comments/{comment}/approve', [BlogCommentController::class, 'approve'])
    ->middleware('permission:edit_blog_comments');
    
    Route::patch('/admin/blog_comments/{comment}/unapprove', [BlogCommentController::class, 'unapprove'])
    ->middleware('permission:edit_blog_comments');

    // Dynamic Pages - Admin
    Route::middleware('permission:view_pages')->group(function () {
        Route::get('/admin/pages', [PageController::class, 'adminIndex']);
        Route::get('/admin/pages/{page}', [PageController::class, 'showAdmin']);
    });
    Route::middleware('permission:create_pages')->post('/admin/pages', [PageController::class, 'store']);
    Route::middleware('permission:edit_pages')->put('/admin/pages/{page}', [PageController::class, 'update']);
    Route::middleware('permission:delete_pages')->delete('/admin/pages/{page}', [PageController::class, 'destroy']);
    Route::middleware('permission:publish_pages')->patch('/admin/pages/{page}/publish', [PageController::class, 'publish']);
    Route::middleware('permission:publish_pages')->patch('/admin/pages/{page}/unpublish', [PageController::class, 'unpublish']);

    // Media Management
    
        Route::post('/admin/media', [MediaController::class, 'store'])->middleware('permission:create_media');
        Route::get('/admin/media', [MediaController::class, 'index'])->middleware('permission:view_media');
        Route::delete('/admin/media/{media}', [MediaController::class, 'destroy'])->middleware('permission:delete_media');
    

    // Site Settings
    Route::get('/admin/settings', [SettingController::class, 'index'])->middleware('permission:view_settings');
   
      
Route::match(['put', 'patch'], '/admin/settings', [SettingController::class, 'update'])
    ->middleware('permission:edit_settings');
 
    

    // Jobs
Route::get('/jobs', [JobController::class, 'index'])->middleware('permission:view_jobs');
Route::post('/jobs', [JobController::class, 'store'])->middleware('permission:create_jobs');
Route::get('/jobs/{job}', [JobController::class, 'show'])->middleware('permission:view_jobs');
Route::put('/jobs/{job}', [JobController::class, 'update'])->middleware('permission:edit_jobs');
Route::delete('/jobs/{job}', [JobController::class, 'destroy'])->middleware('permission:delete_jobs');

    // Route::put('/jobs/{id}', [JobController::class, 'update'])->name('jobs.update');

// Bids (nested under jobs)
Route::get('/jobs/{job}/bids', [BidController::class, 'index'])->middleware('permission:view_bids');


Route::post('/bids', [BidController::class, 'store']); // Not nested for simplicity
// Add other bid routes

// Contracts
Route::post('/contracts', [ContractController::class, 'store'])->middleware('permission:create_contracts');
// etc.

// Milestones (nested)
Route::post('/contracts/{contract}/milestones', [MilestoneController::class, 'store'])->middleware('permission:create_milestones');
// etc.

// Payments
Route::post('/payments/milestone/{milestone}', [PaymentController::class, 'payMilestone'])->middleware('permission:create_payments');

// Messages
Route::get('/messages', [MessageController::class, 'index'])->middleware('permission:view_messages');
Route::post('/messages', [MessageController::class, 'store'])->middleware('permission:create_messages');

// Reviews
Route::post('/reviews', [ReviewController::class, 'store'])->middleware('permission:create_reviews');
// etc.

// Categories
Route::apiResource('/admin/categories', CategoryController::class)->middleware('permission:view_categories');



// Dashboard
Route::get('/reports', [DashboardController::class, 'index'])->middleware('permission:view_dashboard');


// routes/api.php (Add these routes)
Route::post('/payments/mpesa/initiate', [PaymentController::class, 'initiateMpesa']);
Route::get('/payments/mpesa/status/{checkoutRequestId}', [PaymentController::class, 'checkStatus']);
Route::post('/payments/mpesa/callback', [PaymentController::class, 'mpesaCallback']);


// routes/api.php

// ... other routes

// Admin Categories (protected by permissions)
Route::prefix('admin')->group(function () {
    Route::get('/categories', [CategoryController::class, 'index'])
        ->middleware('permission:view_categories');

    Route::post('/categories', [CategoryController::class, 'store'])
        ->middleware('permission:create_categories');

    Route::get('/categories/{category}', [CategoryController::class, 'show'])
        ->middleware('permission:view_categories');

    Route::put('/categories/{category}', [CategoryController::class, 'update'])
        ->middleware('permission:edit_categories');

    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])
        ->middleware('permission:delete_categories');

    // Optional: Restore soft-deleted category
    Route::patch('/categories/{id}/restore', [CategoryController::class, 'restore'])
        ->middleware('permission:edit_categories');
});

});