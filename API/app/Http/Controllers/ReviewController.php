<?php

// app/Http/Controllers/ReviewController.php
namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'job_id' => 'required|exists:jobs,id',
            'reviewed_id' => 'required|exists:users,id',
            'rating' => 'required|integer|between:1,5',
            'comment' => 'nullable|string',
        ]);

        $job = \App\Models\Job::findOrFail($validated['job_id']);
        if ($job->status !== 'completed' || ($job->user_id !== Auth::id() && $job->contract->freelancer_id !== Auth::id())) {
            abort(403);
        }

        $review = Review::create(array_merge($validated, ['reviewer_id' => Auth::id()]));
        return $review;
    }

    // ... add other methods as needed
}
