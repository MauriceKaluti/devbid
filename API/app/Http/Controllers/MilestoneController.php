<?php

// app/Http/Controllers/MilestoneController.php
namespace App\Http\Controllers;

use App\Models\Milestone;
use Illuminate\Http\Request;

class MilestoneController extends Controller
{
    public function store(Request $request, $contractId)
    {
        $validated = $request->validate([
            'description' => 'required',
            'amount' => 'required|numeric',
            'due_date' => 'date',
        ]);

        $contract = \App\Models\Contract::findOrFail($contractId);
        $this->authorize('create', Milestone::class); // Policy check

        $milestone = $contract->milestones()->create($validated);
        return $milestone;
    }

    // ... add approve, pay, etc. methods as needed
}
