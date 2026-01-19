<?php

namespace App\Http\Controllers;

use App\Models\BlogTag;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogTagController extends Controller
{
    
    public function index()
{
    $tags = BlogTag::withCount('posts')
        ->orderByDesc('posts_count')  // Most popular first
        // ->orderBy('name')
        ->get();

    return response()->json($tags);
}

    public function indexbck()
    {
        $tags = BlogTag::latest()->get();
        return response()->json($tags);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50|unique:blog_tags,name',
        ]);

        $tag = BlogTag::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return response()->json($tag, 201);
    }

    public function show(BlogTag $tag)
    {
        return response()->json($tag);
    }

    public function update(Request $request, BlogTag $tag)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50|unique:blog_tags,name,' . $tag->id,
        ]);

        $tag->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return response()->json($tag);
    }

    public function destroy(BlogTag $tag)
    {
        // Detach from posts first
        $tag->posts()->detach();

        $tag->delete();

        return response()->json(['message' => 'Tag deleted successfully']);
    }
}
