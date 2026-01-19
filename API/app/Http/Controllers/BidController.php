<?php

// app/Http/Controllers/BidController.php
namespace App\Http\Controllers;

use App\Models\Bid;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BidController extends Controller
{
    public function index($jobId)
    {
        return Bid::where('job_id', $jobId)->with('user')->get();
    }

public function store(Request $request)
{
    $validated = $request->validate([
        'job_id'   => 'required|exists:jobs,id',
        'amount'   => 'required|numeric|min:1',
        'timeline' => 'required|integer|min:1',
        'proposal' => 'required|string|min:10',
    ]);

    $bid = Auth::user()->bids()->create($validated);

    // IMPORTANT: Load relations BEFORE notifying
    $bid->load(['job', 'user']);

    $job = $bid->job;

    // Now safe to notify
    $job->user->notify(new \App\Notifications\NewBid($bid));

    return response()->json($bid, 201);
}

    public function storeff(Request $request)
{
    $validated = $request->validate([
        'job_id'   => 'required|exists:jobs,id',
        'amount'   => 'required|numeric|min:1',
        'timeline' => 'required|integer|min:1',
        'proposal' => 'required|string|min:10',
    ]);

    $bid = Auth::user()->bids()->create($validated);

    // Load relations to avoid N+1 in notification
    $bid->load(['job', 'user']);

    $job = $bid->job;
    $job->user->notify(new \App\Notifications\NewBid($bid));

    return response()->json($bid, 201);
}

    public function storeBck(Request $request)
    {
        $validated = $request->validate([
            'job_id' => 'required|exists:jobs,id',
            'amount' => 'required|numeric',
            'timeline' => 'required|integer',
            'proposal' => 'required|string',
        ]);

        $bid = Auth::user()->bids()->create($validated);
        // Notify employer
        $job = $bid->job;
        $job->user->notify(new \App\Notifications\NewBid($bid));
        return response()->json($bid, 201);
    }

    // ... add update, show, destroy methods as needed
}
