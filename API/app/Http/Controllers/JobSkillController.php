<?php

namespace App\Http\Controllers;

use App\Models\Skill;
use Illuminate\Http\Request;

class JobSkillController extends Controller
{
    public function index()
    {
        return Skill::select('id', 'name', 'slug')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:skills,name',
            'slug' => 'nullable|string|unique:skills,slug',
        ]);

        $skill = Skill::create($validated);
        return response()->json($skill, 201);
    }

    // ... show, update, destroy similar to categories ...
}