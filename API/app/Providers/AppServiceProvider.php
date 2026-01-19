<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Cache\RateLimiting\Limit;

use Opcodes\LogViewer\Facades\LogViewer;
use Illuminate\Support\Facades\Auth; // If needed for auth()->user()

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */

  public function boot(): void
    {
        // Define Gates (for authorization)
        Gate::define('admin', fn($user) => $user->hasRole('admin'));
        Gate::define('permission', fn($user, $permission) => $user->hasPermissionTo($permission));
        Gate::define('politician', fn($user) => $user->hasRole('politician'));

   
        RateLimiter::for('global', function (Request $request) {
       
            if ($request->user() || $request->bearerToken()) {
                return; // Unlimited for logged-in users
            }

            // Throttle guests: 60 requests per minute per IP
            return Limit::perMinute(1)
                ->by($request->ip())
                ->response(fn () => response()->json([
                    'message' => 'Too many requests. Please slow down.',
                ], 429));
        });

        // Specific limiter for contact form (more strict)
        RateLimiter::for('contact', function (Request $request) {
            return Limit::perMinutes(10, 2) // 2 attempts every 10 minutes
                ->by($request->ip())
                ->response(fn () => response()->json([
                    'message' => 'Too many contact form submissions. Please wait before trying again.',
                ], 429));
        });
        
            LogViewer::auth(function ($request) {
 
        if ($request->user()) {
            return true;
        }

        return false; // Deny by default
    });
    
    
    }

    
}
