<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TaskController extends Controller
{
    
        /**
     * Public: Get all tasks (for public project pages)
     */
    public function publicIndex()
    {
        $tasks = Task::with(['project', 'assignee'])
            ->select(['id', 'project_id', 'title', 'description', 'status', 'priority', 'due_date', 'assigned_to'])
            ->get();
    
        // Hide sensitive fields
        $tasks->makeHidden(['created_by', 'updated_at']);
    
        return response()->json($tasks);
    }
  
    public function index(Request $request)
    {
        $query = Task::with(['project', 'assignee']);

        if ($request->has('project_id')) {
            $query->where('project_id', $request->project_id);
        }

        $tasks = $query->where('created_by', Auth::id())
            ->orWhere('assigned_to', Auth::id())
            ->latest()
            ->get();

        return response()->json($tasks);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'project_id' => 'required|exists:projects,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:todo,in_progress,done',
            'priority' => 'required|in:low,medium,high',
            'due_date' => 'nullable|date',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        // Check if user owns the project
        $project = Project::findOrFail($validated['project_id']);
        if ($project->created_by != Auth::id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $task = Task::create([
            'project_id' => $validated['project_id'],
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'priority' => $validated['priority'],
            'due_date' => $validated['due_date'] ?? null,
            'assigned_to' => $validated['assigned_to'] ?? null,
            'created_by' => Auth::id(),
        ]);

        $task->load('assignee', 'project');

        return response()->json($task, 201);
    }

    public function show(Task $task)
    {
        $this->authorizeTask($task);

        $task->load(['assignee', 'project', 'comments.user']);

        return response()->json($task);
    }

    public function update(Request $request, Task $task)
    {
        $this->authorizeTask($task);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'sometimes|required|in:todo,in_progress,done',
            'priority' => 'sometimes|required|in:low,medium,high',
            'due_date' => 'nullable|date',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $task->update($validated);

        $task->load('assignee');

        return response()->json($task);
    }

    public function destroy(Task $task)
    {
        $this->authorizeTask($task);

        $task->delete();

        return response()->json(['message' => 'Task deleted successfully']);
    }

    protected function authorizeTask(Task $task)
    {
        $project = $task->project;
        if ($project->created_by != Auth::id() && $task->assigned_to != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }
    }
}