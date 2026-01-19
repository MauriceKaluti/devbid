<?php

namespace App\Http\Controllers;

use App\Models\PermissionGroup;
use App\Models\Permission;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PermissionGroupController extends Controller
{
    public function index()
    {
        $groups = PermissionGroup::withCount('permissions')
             ->with('permissions')
            ->orderBy('name')
            ->get();

        return response()->json($groups);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:permission_groups,name',
        ]);

        $group = PermissionGroup::create([
            'user_id' => auth()->id(), // the admin who created it
            'name'    => $request->name,
            'slug'    => Str::slug($request->name),
            // 'icon'    => 'fas fa-folder',
             'icon'    => $request->icon ?? 'fas fa-folder', // dynamic, default if not provided

             'status'  => 1, // ← changed from 'active' to 1
        ]);

        return response()->json($group, 201);
    }

    public function show($id)
    {
        $group = PermissionGroup::with('permissions')->findOrFail($id);
        return response()->json($group);
    }

    public function update(Request $request, $id)
    {
        $group = PermissionGroup::findOrFail($id);

        $request->validate([
            'name'   => ['required', 'string', 'max:255', Rule::unique('permission_groups')->ignore($id)],
            'icon'   => 'nullable|string|max:100',
             // 'status' => 'required|in:0,1',
              'status' => 'required|in:active,inactive',



        ]);

        $group->update([
            'name'   => $request->name,
            'slug'   => Str::slug($request->name),
            'icon'   => $request->icon ?? $group->icon,
            // 'status' => $request->status,
              // 'status' => (int) $request->status,
            'status' => $request->status === 'active' ? 1 : 0,



        ]);

        return response()->json($group);
    }

    public function destroy($id)
    {
        $group = PermissionGroup::findOrFail($id);

        // Optional: Prevent delete if group has permissions
        if ($group->permissions()->exists()) {
            return response()->json([
                'message' => 'Cannot delete group that still has permissions assigned. Move or delete them first.'
            ], 400);
        }

        $group->delete();

        return response()->json(['message' => 'Permission group deleted successfully']);
    }

    // NEW: Lightweight list for dropdowns
    public function list()
    {
        return response()->json(
            PermissionGroup::select('id', 'name', 'icon','slug')
                ->where('status', 1)
                ->orderBy('name')
                ->get()
        );
    }
}