<?php

namespace App\Http\Controllers;

use App\Models\BlogComment;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BlogCommentController extends Controller
{
    public function indexbck()
    {
        $comments = BlogComment::with(['post:id,title', 'author:id,name'])
            ->latest()
            ->paginate(20);

        return response()->json($comments);
    }
    
    // Search in index
public function index(Request $request)
{
    $query = BlogComment::with(['post:id,title', 'author:id,name', 'parent.author:id,name']);

    if ($request->has('search')) {
        $search = $request->query('search');
        $query->where('content', 'like', "%{$search}%")
              ->orWhereHas('author', fn($q) => $q->where('name', 'like', "%{$search}%"));
    }

    $comments = $query->latest()->paginate(20);

    return response()->json($comments);
}

public function publicComments($slug)
{
    $post = BlogPost::where('slug', $slug)->firstOrFail();

    $comments = $post->comments()
        ->with([
            'author:id,name',
            'replies' => function ($query) {
                $query->where('approved', true)
                      ->with(['author:id,name', 'replies' => function ($q) {
                          $q->where('approved', true)
                            ->with(['author:id,name', 'replies' => function ($q2) {
                                $q2->where('approved', true)->with('author:id,name');
                            }]);
                      }]);
            }
        ])
        ->where('approved', true)           // Top-level must be approved
        ->whereNull('parent_id')            // Only top-level
        ->orderBy('created_at')
        ->get();

    return response()->json($comments);
}

public function publicCommentsxt($slug)
{
    $post = BlogPost::where('slug', $slug)->firstOrFail();

    $comments = $post->comments()
        ->with('replies.replies.replies.author:id,name') // 3 levels deep (adjust if needed)
        ->with('author:id,name')
        ->where('approved', true)
        ->whereNull('parent_id') // only top-level
        ->orderBy('created_at')
        ->get();

    return response()->json($comments);
}

public function publicCommentsBck($slug)
{
    $post = BlogPost::where('slug', $slug)->firstOrFail();

    $comments = $post->comments()
        ->with(['author:id,name', 'replies.author:id,name'])
        ->where('approved', true)
        ->whereNull('parent_id') // top-level only
        ->orderBy('created_at')
        ->get();

    return response()->json($comments);
}

    public function store(Request $request)
    {
  
        
        // Add to store() — allow parent_id
$validated = $request->validate([
    'blog_post_id' => 'required|exists:blog_posts,id',
    'content'      => 'required|string|min:3|max:1000',
    'parent_id'    => 'nullable|exists:blog_comments,id',
]);

$comment = BlogComment::create([
    'blog_post_id' => $validated['blog_post_id'],
    'user_id'      => Auth::id(),
    'content'      => $validated['content'],
    'parent_id'    => $validated['parent_id'] ?? null,
    'approved'     => true,
]);

        return response()->json($comment->load('author:id,name'), 201);
    }
    
 
/**
 * Public: Store comment (guest or logged in)
 */
public function createPublic(Request $request)
{
    $validated = $request->validate([
        'blog_post_id' => 'required|exists:blog_posts,id',
        'content'      => 'required|string|min:3|max:1000',
        'parent_id'    => 'nullable|exists:blog_comments,id',
        'guest_name'   => 'required_if:user_id,null|string|max:100',
        'guest_email'  => 'nullable|email|max:255',
    ]);

    // Honeypot spam protection
    if ($request->filled('website') || $request->filled('honeypot')) {
        return response()->json(['message' => 'Spam detected'], 422);
    }

    $comment = BlogComment::create([
        'blog_post_id' => $validated['blog_post_id'],
        'user_id'      => Auth::id(), // null if guest
        'parent_id'    => $validated['parent_id'] ?? null,
        'content'      => strip_tags($validated['content']),
        'guest_name'   => Auth::check() ? null : ($validated['guest_name'] ?? 'Anonymous'),
        'guest_email'  => Auth::check() ? null : ($validated['guest_email'] ?? null),
        'approved'     => true, // Always moderate
    ]);

    return response()->json([
        'message' => 'Comment submitted! It will appear after moderation.',
        'comment' => $comment->load('author:id,name'),
    ], 201);
}

    public function show(BlogComment $comment)
    {
        return response()->json($comment->load(['post:id,title', 'author:id,name']));
    }

    public function update(Request $request, BlogComment $comment)
    {
        $validated = $request->validate([
            'content'  => 'required|string|min:3|max:1000',
            'approved' => 'boolean',
        ]);

        $comment->update($validated);

        return response()->json($comment->load(['post:id,title', 'author:id,name']));
    }

    public function destroy(BlogComment $comment)
    {
        $comment->delete();
        return response()->json(['message' => 'Comment deleted successfully']);
    }

    // Approve comment (separate route for admin)
    public function approve(BlogComment $comment)
    {
        $comment->update(['approved' => true]);
        return response()->json(['message' => 'Comment approved']);
    }
    
    // app/Http/Controllers/BlogCommentController.php

/**
 * Unapprove / Suspend a comment
 */
public function unapprove(BlogComment $comment)
{
    $comment->update(['approved' => false]);

    return response()->json(['message' => 'Comment has been unapproved/suspended']);
}
}