<?php

// app/Http/Controllers/DashboardController.php
namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        return [
            'jobs_posted' => $user->jobs->count(),
            'bids_made' => $user->bids->count(),
            'active_contracts' => $user->contractsAsEmployer->merge($user->contractsAsFreelancer)->where('status', 'active')->count(),
            'average_rating' => $user->reviewsReceived->avg('rating'),
            // More analytics...
        ];
    }
}
