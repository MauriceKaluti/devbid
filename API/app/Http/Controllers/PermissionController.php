<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use App\Models\Permission; // Your custom Permission model
use App\Models\PermissionGroup;

class PermissionController extends Controller
{
    public function index()
    {
        // Fetch all groups
        $groups = PermissionGroup::select('id', 'name', 'icon')
            ->orderBy('name')
            ->get();

        // Fetch all permissions with their group relation
        $permissions = Permission::with('group')->get();

        // Group permissions by permission_group_id (null for ungrouped)
        $grouped = $permissions->groupBy(function ($item) {
            return $item->permission_group_id ?? 'ungrouped';
        });

        // Prepare response structure
        $response = $groups->map(function ($group) use ($grouped) {
            return [
                'id' => $group->id,
                'name' => $group->name,
                'icon' => $group->icon,
                'permissions' => $grouped->get($group->id, collect()),
            ];
        });

        // Add ungrouped permissions if any
        if ($grouped->has('ungrouped')) {
            $response->push([
                'id' => null,
                'name' => 'Ungrouped',
                'icon' => 'fas fa-ban',
                'permissions' => $grouped->get('ungrouped'),
            ]);
        }

        return response()->json($response);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('permissions')->where('guard_name', 'sanctum'),
            ],
            'permission_group_id' => 'nullable|exists:permission_groups,id',
        ]);

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        $permission = Permission::create([
            'name' => $request->name,
            'guard_name' => 'sanctum',
            'permission_group_id' => $request->permission_group_id,
        ]);

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        // Load group for response
        $permission->load('group');

        return response()->json($permission, 201);
    }

    public function update(Request $request, $id)
    {
        $permission = Permission::find($id);

        if (!$permission) {
            return response()->json(['message' => 'Permission not found'], 404);
        }

        $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('permissions')
                    ->where('guard_name', 'sanctum')
                    ->ignore($id),
            ],
            'permission_group_id' => 'nullable|exists:permission_groups,id',
        ]);

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        $permission->update([
            'name' => $request->name,
            'permission_group_id' => $request->permission_group_id,
        ]);

        $permission->load('group');

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        return response()->json($permission);
    }

    public function usage()
    {
        $inUse = DB::table('role_has_permissions')
            ->select('permission_id')
            ->distinct()
            ->pluck('permission_id');

        return response()->json($inUse->map(fn($id) => ['permission_id' => $id]));
    }

    public function destroy($id)
    {
        $permission = Permission::find($id);

        if (!$permission) {
            return response()->json(['message' => 'Permission not found'], 404);
        }

        if ($permission->roles()->exists() || $permission->users()->exists()) {
            return response()->json([
                'message' => 'Cannot delete permission — it is assigned to one or more roles or users.'
            ], 400);
        }

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        $permission->delete();

        app(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();

        return response()->json(['message' => 'Permission deleted successfully']);
    }
}