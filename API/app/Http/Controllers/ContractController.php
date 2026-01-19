<?php

// app/Http/Controllers/ContractController.php
namespace App\Http\Controllers;

use App\Models\Contract;
use App\Models\Bid;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ContractController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'bid_id' => 'required|exists:bids,id',
        ]);

        $bid = Bid::findOrFail($validated['bid_id']);
        if ($bid->job->user_id !== Auth::id()) {
            abort(403);
        }

        $contract = Contract::create([
            'job_id' => $bid->job_id,
            'freelancer_id' => $bid->user_id,
            'employer_id' => Auth::id(),
        ]);

        $bid->update(['status' => 'accepted']);
        Bid::where('job_id', $bid->job_id)->where('id', '!=', $bid->id)->update(['status' => 'rejected']);

        // Notify freelancer
        $bid->user->notify(new \App\Notifications\BidAccepted($contract));

        return $contract;
    }

    // ... add other methods as needed
}
