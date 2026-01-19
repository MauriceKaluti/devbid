<?php

namespace App\Http\Controllers;

use App\Models\Category; // Assuming you have a Category model
use Illuminate\Http\Request;

class JobCategoryController extends Controller
{
    public function index()
    {
        return Category::select('id', 'name', 'slug')->get();
        // You can add ->where('type', 'job') if you have different category types
    }

    // Optional: admin CRUD methods
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'slug' => 'nullable|string|unique:categories,slug',
        ]);

        $category = Category::create($validated);
        return response()->json($category, 201);
    }

    public function show($id)
    {
        return Category::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);
        $validated = $request->validate([
            'name' => 'string|max:255|unique:categories,name,' . $id,
            'slug' => 'nullable|string|unique:categories,slug,' . $id,
        ]);

        $category->update($validated);
        return $category;
    }

    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        $category->delete();
        return response()->json(null, 204);
    }
}