<?php

namespace App\Http\Controllers;

use App\Models\BlogCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogCategoryController extends Controller
{


public function index()
{
    $categories = BlogCategory::withCount('posts')
        ->orderByDesc('posts_count')  // Most popular first
        // ->orderBy('name')
        ->get();

    return response()->json($categories);
}

    public function indexOld()
    {
        $categories = BlogCategory::latest()->get();
        return response()->json($categories);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100|unique:blog_categories,name',
            'description' => 'nullable|string',
        ]);

        $category = BlogCategory::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return response()->json($category, 201);
    }

    public function show(BlogCategory $category)
    {
        return response()->json($category);
    }

    public function update(Request $request, BlogCategory $category)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100|unique:blog_categories,name,' . $category->id,
            'description' => 'nullable|string',
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
        ]);

        return response()->json($category);
    }

    public function destroy(BlogCategory $category)
    {
        // Optional: Prevent deletion if category has posts
        if ($category->posts()->exists()) {
            return response()->json(['message' => 'Cannot delete category with associated posts'], 422);
        }

        $category->delete();

        return response()->json(['message' => 'Category deleted successfully']);
    }
}
