<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Task;
use App\Models\TaskComment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TaskCommentController extends Controller
{

    
    public function all()
{
    $userId = Auth::id();

    $comments = TaskComment::with(['user', 'task.project'])
        ->whereHas('task', function ($q) use ($userId) {
            $q->where('created_by', $userId)
              ->orWhere('assigned_to', $userId);
        })
        ->latest()
        ->get();

    return response()->json($comments);
}

    public function index(Task $task)
    {
        $this->authorizeTaskAccess($task);

        $comments = $task->comments()
            ->with('user')
            ->latest()
            ->get();

        return response()->json($comments);
    }

    public function store(Request $request, Task $task)
    {
        $this->authorizeTaskAccess($task);

        $validated = $request->validate([
            'comment' => 'required|string|min:1|max:2000',
        ]);

        $comment = TaskComment::create([
            'task_id' => $task->id,
            'user_id' => Auth::id(),
            'comment' => $validated['comment'],
        ]);

        $comment->load('user');

        return response()->json($comment, 201);
    }

    public function show(Task $task, TaskComment $comment)
    {
        $this->authorizeTaskAccess($task);

        if ($comment->task_id !== $task->id) {
            return response()->json(['error' => 'Comment does not belong to this task'], 404);
        }

        $comment->load('user');

        return response()->json($comment);
    }

    public function update(Request $request, Task $task, TaskComment $comment)
    {
        $this->authorizeTaskAccess($task);

        if ($comment->task_id !== $task->id || $comment->user_id !== Auth::id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'comment' => 'required|string|min:1|max:2000',
        ]);

        $comment->update($validated);

        $comment->load('user');

        return response()->json($comment);
    }

    public function destroy(Task $task, TaskComment $comment)
    {
        $this->authorizeTaskAccess($task);

        if ($comment->task_id !== $task->id || $comment->user_id !== Auth::id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $comment->delete();

        return response()->json(['message' => 'Comment deleted successfully']);
    }

    protected function authorizeTaskAccess(Task $task)
    {
        $project = $task->project;
        if ($project->created_by != Auth::id() && $task->assigned_to != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }
    }
}