<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    
    /**
 * Public: Get all projects (for public listing)
 */
public function publicIndex()
{
    $projects = Project::withCount('tasks')
        ->latest()
        ->get()
        ->makeHidden(['created_by']); // Hide sensitive fields

    return response()->json($projects);
}

/**
 * Public: Show single project by slug
 */
public function publicShow($slug)
{
    $project = Project::where('slug', $slug)
        ->with(['tasks' => function ($query) {
            $query->with(['assignee']) // Load assignee name
                  ->select(['id', 'project_id', 'title', 'description', 'status', 'priority', 'due_date', 'assigned_to']);
        }])
        ->withCount('tasks')
        ->firstOrFail();

    // Hide sensitive info
    $project->makeHidden(['created_by']);

    // Ensure tasks are included in response
    $project->loadMissing('tasks');

    return response()->json($project);
}

public function publicShowx($slug)
{
    $project = Project::where('slug', $slug)
        ->with(['tasks' => function ($query) {
            $query->withCount('comments');
        }])
        ->withCount('tasks')
        ->firstOrFail();

    // Hide sensitive info
    $project->makeHidden(['created_by']);

    return response()->json($project);
}

    public function index()
    {
        $projects = Project::where('created_by', Auth::id())
            ->withCount('tasks')
            ->latest()
            ->get();

        return response()->json($projects);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

     
        $slug = $this->generateUniqueSlug($validated['name']);

        $project = Project::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'start_date' => $validated['start_date'] ?? null,
            'end_date' => $validated['end_date'] ?? null,
            'created_by' => Auth::id(),
        ]);

        return response()->json($project, 201);
    }

    public function show(Project $project)
    {
        $this->authorizeProject($project);

        $project->load('tasks');

        return response()->json($project);
    }

    public function update(Request $request, Project $project)
    {
        $this->authorizeProject($project);

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);
        
         $data = $validated;

        // Only regenerate slug if name is being updated or slug is currently null
        if (isset($validated['name']) && $validated['name'] !== $project->name || is_null($project->slug)) {
            $data['slug'] = $this->generateUniqueSlug($validated['name'] ?? $project->name);
        }

        $project->update($data);


        return response()->json($project);
    }

    public function destroy(Project $project)
    {
        $this->authorizeProject($project);

        $project->delete();

        return response()->json(['message' => 'Project deleted successfully']);
    }

    protected function authorizeProject(Project $project)
    {
        if ($project->created_by != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }
    }
    
       /**
     * Generate a unique slug from the given name
     */
    private function generateUniqueSlug(string $name): string
    {
        $slug = Str::slug($name);

        $originalSlug = $slug;
        $count = 1;

        // Ensure uniqueness
        while (Project::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $count;
            $count++;
        }

        return $slug;
    }
}