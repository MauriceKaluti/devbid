<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\BlogTag;
use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class BlogController extends Controller
{

    // Public: List all published posts
    
    public function blog(Request $request)
{
    $query = BlogPost::published()
        ->with(['author:id,name', 'category:id,name', 'tags:id,name']);

    if ($request->has('tag')) {
        $query->whereHas('tags', function($q) use ($request) {
            $q->where('slug', $request->query('tag'));
        });
    }

    if ($request->has('category')) {
        $query->whereHas('category', function($q) use ($request) {
            $q->where('slug', $request->query('category'));
        });
    }

    $posts = $query->latest('published_at')->paginate(12);

    return response()->json($posts);
}


    public function blogBck()
    {
        $posts = BlogPost::published()
            ->with('author:id,name')
            ->with('category:id,name')
            ->with('tags:id,name')
            ->latest()
            ->paginate(12);

        return response()->json($posts);
    }
    
    public function index()
{
    $posts = BlogPost::with([
            'author:id,name',
            'category:id,name',
            'tags:id,name'
        ])
        ->latest()
        ->paginate(20);

    return response()->json($posts);
}

    // Public: Show single post by slug
    public function show($slug)
    {
        $post = BlogPost::published()
            ->with('author:id,name')
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($post);
    }

 
    public function adminIndex()
{
    $posts = BlogPost::with([
            'author:id,name',
            'category:id,name',
            'tags:id,name'
        ])
        ->latest()
        ->paginate(20);

    return response()->json($posts);
}

    // Authenticated: Store new post
    public function store(Request $request)
    {

$validated = $request->validate([
    'title' => 'required|string|max:255',
    'excerpt' => 'nullable|string|max:500',
    'content' => 'required|string',
    'featured_image' => 'nullable|url',
    'category_id' => 'nullable|exists:blog_categories,id',
    'tag_ids' => 'nullable|array',
    'tag_ids.*' => 'exists:blog_tags,id',
    'published' => 'boolean',
    'published_at' => 'nullable|date',
    'meta_title' => 'nullable|string|max:60',
'meta_description' => 'nullable|string|max:160',
]);




        $post = BlogPost::create([
            'title' => $validated['title'],
            'excerpt' => $validated['excerpt'],
            'content' => $validated['content'],
            'featured_image' => $validated['featured_image'] ?? null,
            'published' => $validated['published'] ?? false,
            'published_at' => $validated['published'] ?? false ? now() : null,
            'created_by' => Auth::id(),
            'meta_title' => $validated['meta_title'] ?? $validated['title'],
'meta_description' => $validated['meta_description'] ?? Str::limit(strip_tags($validated['content']), 160),
        ]);

        // After creating/updating $post
$post->category_id = $validated['category_id'] ?? null;
if (isset($validated['tag_ids'])) {
    $post->tags()->sync($validated['tag_ids']);
}
$post->save();

        return response()->json($post, 201);
    }

    // Authenticated: Update post
    public function update(Request $request, BlogPost $post)
    {
        $this->authorizePost($post);
 

        // In store() and update()
$validated = $request->validate([
    'title' => 'required|string|max:255',
    'excerpt' => 'nullable|string|max:500',
    'content' => 'required|string',
    'featured_image' => 'nullable|url',
    'category_id' => 'nullable|exists:blog_categories,id',
    'tag_ids' => 'nullable|array',
    'tag_ids.*' => 'exists:blog_tags,id',
    'published' => 'boolean',
    'published_at' => 'nullable|date',
    'meta_title' => 'nullable|string|max:60',
'meta_description' => 'nullable|string|max:160',
]);


        $post->update($validated);

        // After creating/updating $post
$post->category_id = $validated['category_id'] ?? null;
$post->meta_title = $validated['meta_title'] ?? $validated['title'];
$post->meta_description = $validated['meta_description'] ?? Str::limit(strip_tags($validated['content']), 160);

if (isset($validated['tag_ids'])) {
    $post->tags()->sync($validated['tag_ids']);
}

$post->save();


        return response()->json($post);
    }

    // Authenticated: Delete post
    public function destroy(BlogPost $post)
    {
        $this->authorizePost($post);

        $post->delete();

        return response()->json(['message' => 'Blog post deleted successfully']);
    }

    protected function authorizePost(BlogPost $post)
    {
        if ($post->created_by != Auth::id()) {
            abort(403, 'Unauthorized action.');
        }
    }

// app/Http/Controllers/BlogController.php

/**
 * Public: Get all blog tags with post count
 */
public function tags()
{
    $tags = BlogTag::withCount('posts')
        ->orderBy('name')
        ->get();

    return response()->json($tags);
}


/**
 * Public: Get all blog categories with post count
 */
public function categories()
{
    $categories = BlogCategory::withCount('posts')
        ->orderBy('name')
        ->get();

    return response()->json($categories);
}


/**
 * Admin: Get single blog post by ID (for editing)
 */
public function showAdmin(BlogPost $post)
{
    // Optional: authorize if needed
    // $this->authorizePost($post);

    // $post->load(['author:id,name', 'category', 'tags']);

    $post->load([
    'author:id,name',
     'category:id,name',    // ← Fixed
    'tags:id,name', // explicitly select fields from blog_tags table
]);

    return response()->json($post);
}


}