<?php

// app/Http/Controllers/JobController.php
namespace App\Http\Controllers;

use App\Models\Job;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

use Illuminate\Support\Facades\File;


class JobController extends Controller
{
    public function index()
    {
        // return Job::with(['user', 'category'])->paginate(10);
        
    $jobs = Job::with(['user', 'category'])->paginate(12);
    
    return $jobs->through(function ($job) {
    return [
    ...$job->toArray(),
    'image_url' => $job->image_url,
    ];
    });
    
    }

 public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required',
            'budget'      => 'required|numeric|min:100',
            'deadline'    => 'required|date|after:today',
            'category_id' => 'required|exists:categories,id',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072', // 3MB max
        ]);

        $data = $validated;
        $data['user_id'] = Auth::id();
        
        
            $uploadFolder = 'images/jobs';           // Relative to public/
    $fullPath = public_path($uploadFolder);              // Full server path

    // Ensure directory exists
    if (!File::exists($fullPath)) {
        File::makeDirectory($fullPath, 0755, true);
    }
    
 
         if ($request->hasFile('image')) {
      
        $file = $request->file('image');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move($fullPath, $filename);

        $data['image'] = $filename; // Store only filename in DB
    }
 

        $job = Job::create($data);

        return response()->json($job, 201);
    }
    
    
    public function update(Request $request, $id)
    {
        $job = Job::findOrFail($id);
        // $this->authorize('update', $job);

        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required',
            'budget'      => 'required|numeric|min:100',
            'deadline'    => 'required|date|after:today',
            'category_id' => 'required|exists:categories,id',
            'status'      => 'sometimes|in:open,closed,in_progress,completed',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072', // 3MB max
        ]);

        // Handle image update/replacement
 
        
         $uploadFolder = 'images/jobs';           // Relative to public/
    $fullPath = public_path($uploadFolder);   
    
        if ($request->hasFile('image')) {
        // Delete old file if exists
        if ($job->image) {
            $oldFile = public_path($uploadFolder . '/' . $job->image);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
        }

        $file = $request->file('image');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move($fullPath, $filename);
        
        $validated['image'] = $filename;
    }

        $job->update($validated);

        return response()->json($job);
    }


    public function showgbh($id)
    {
        return Job::with(['user', 'category'])
                  ->withCount('bids')   // ← This adds "bids_count" attribute
                  ->findOrFail($id);
    }
    
    public function show($id)
{
    $job = Job::with(['user', 'category'])
              ->withCount('bids')
              ->findOrFail($id);

    return [
        ...$job->toArray(),
        'image_url' => $job->image_url,
    ];
}
     

    public function destroy($id)
    {
        $job = Job::findOrFail($id);
        $this->authorize('delete', $job);
        $job->delete();
        return response()->json(null, 204);
    }

    public function publicIndexBck()
    {
        return Job::where('status', 'open')->with(['user', 'category'])->paginate(10);
    }
 
public function publicIndexgff()
{
    return Job::where('status', 'open')
              ->with(['user' => function ($q) {
                  $q->select('id', 'name'); // minimal user info
              }, 'category'])
              ->withCount('bids')
              ->latest()
              ->paginate(12);
}


public function publicIndex()
{
    $query = Job::where('status', 'open')
                ->with(['user' => fn($q) => $q->select('id', 'name'), 'category'])
                ->withCount('bids')
                ->latest();

    // Filter by category slug if provided
    if ($categorySlug = request()->query('category')) {
        $query->whereHas('category', function ($q) use ($categorySlug) {
            $q->where('slug', $categorySlug);
        });
    }

    return $query->paginate(12);
}

public function publicShow($id)
{
    $job = Job::where('status', 'open')
              ->with(['user' => function ($q) {
                  $q->select('id', 'name');
              }, 'category'])
              ->withCount('bids')
              ->findOrFail($id);

    // Hide sensitive fields for public view
    $job->makeHidden(['bids']); // don't expose full bids list

    return $job;
}
}
