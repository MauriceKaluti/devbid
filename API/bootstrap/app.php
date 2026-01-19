<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        //

         
 $middleware->alias([
        'auth:sanctum' => \Laravel\Sanctum\Http\Middleware\AuthenticateSession::class, 
          'role'             => \Spatie\Permission\Middleware\RoleMiddleware::class,
        'permission'       => \Spatie\Permission\Middleware\PermissionMiddleware::class,
        'role_or_permission' => \Spatie\Permission\Middleware\RoleOrPermissionMiddleware::class,
    ]);

        $middleware->statefulApi();  // Enables Sanctum stateful middleware for api/* routes
        $middleware->validateCsrfTokens(except: [
            'sanctum/csrf-cookie',  // Exclude CSRF endpoint
            'api/*',  // Optionally exclude all API routes if stateless
            'login', // Exclude /login if needed
        ]);


    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();

