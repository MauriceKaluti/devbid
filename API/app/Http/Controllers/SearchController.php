<?php

// app/Http/Controllers/SearchController.php
namespace App\Http\Controllers;

use App\Models\Job;
use App\Models\User;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function jobs(Request $request)
    {
        $query = Job::query();
        if ($request->q) $query->where('title', 'like', "%{$request->q}%")->orWhere('description', 'like', "%{$request->q}%");
        if ($request->category_id) $query->where('category_id', $request->category_id);
        if ($request->budget_min) $query->where('budget', '>=', $request->budget_min);
        if ($request->budget_max) $query->where('budget', '<=', $request->budget_max);
        return $query->paginate(10);
    }

    public function freelancers(Request $request)
    {
        $query = User::role('freelancer')->query(); // Assuming roles
        if ($request->skills) $query->whereHas('skills', fn($q) => $q->whereIn('name', explode(',', $request->skills)));
        return $query->paginate(10);
    }
}
