<?php

namespace App\Http\Controllers;

use App\Models\User;
use Spatie\Permission\Models\Role;
use Illuminate\Http\Request;
use App\Models\Permission; // ← THIS IS CRITICAL
use App\Models\PermissionGroup;

class RoleController extends Controller
{
    // ─────────────────────────────────────────────────────────────
    // USER MANAGEMENT
    // ─────────────────────────────────────────────────────────────
    public function users()
    {
        $users = User::with('roles')
            ->select('id', 'name', 'email', 'phone', 'bio')
            ->get();

        return response()->json(
            $users->map(fn($user) => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'bio'   => $user->bio,
                'roles' => $user->roles?->pluck('name')->toArray() ?? [],
            ])
        );
    }


public function assignRole(Request $request, User $user)
{
        $request->validate(['role' => 'required|exists:roles,name']);
        
    $roleName = $request->input('role');

    if (!$roleName) {
        return response()->json(['message' => 'No role provided'], 400);
    }

    // THIS IS THE KEY: explicitly use 'sanctum' guard
    $role = Role::findByName($roleName, 'sanctum');

    $user->syncRoles($role);  // or $user->assignRole($role);

    return response()->json([
        'message' => 'Role assigned successfully',
        'role' => $roleName
    ]);
}
 
    public function index() // GET /admin/roles
    {
        return response()->json(Role::select('id', 'name')->get());
    }

    public function store(Request $request) // POST /admin/roles
    {
        $request->validate(['name' => 'required|unique:roles,name']);

        $role = Role::create(['name' => $request->name]);

        return response()->json($role, 201);
    }

    public function update(Request $request, $id)
{
    $role = Role::findOrFail($id);

    $request->validate([
        'name' => 'required|unique:roles,name,' . $id,
    ]);

    $role->update(['name' => $request->name]);

    return response()->json($role);
}


public function destroy($id)
{
    // Find role (we still need the name check)
    $role = \Spatie\Permission\Models\Role::select('id', 'name')->find($id);

    if (!$role) {
        return response()->json(['message' => 'Role not found'], 404);
    }

    if ($role->name === 'admin') {
        return response()->json(['message' => 'Cannot delete the admin role'], 403);
    }

    // CHECK IF ROLE IS ASSIGNED — WITHOUT TOUCHING RELATIONSHIPS
    $assigned = \DB::table('model_has_roles')->where('role_id', $id)->exists();
    if ($assigned) {
        return response()->json([
            'message' => 'Cannot delete role. It is assigned to one or more users.'
        ], 400);
    }

    // BYPASS ELOQUENT → DELETE RAW (NO EVENTS, NO LISTENERS, NO CRASH)
    \DB::transaction(function () use ($id) {
        \DB::table('role_has_permissions')->where('role_id', $id)->delete();
        \DB::table('model_has_roles')->where('role_id', $id)->delete();
        \DB::table('roles')->where('id', $id)->delete();
    });

    return response()->json(['message' => 'Role deleted successfully']);
}
	// RoleController.php — REPLACE your destroy() with this:
	public function destroyRole($id)  // ← Accept $id, NOT Role $role
	{
	    $role = Role::find($id);

	    if (!$role) {
	        return response()->json(['message' => 'Role not found'], 404);
	    }

	    if ($role->name === 'admin') {
	        return response()->json(['message' => 'Cannot delete the admin role'], 403);
	    }

	    // Optional: Prevent deletion if assigned to users
	    if ($role->users()->exists()) {
	        return response()->json([
	            'message' => 'Cannot delete role. It is assigned to one or more users.'
	        ], 400);
	    }

	    $role->delete();

	    return response()->json(['message' => 'Role deleted successfully']);
	}

    // ─────────────────────────────────────────────────────────────
    // PERMISSION MANAGEMENT (apiResource)
    // ─────────────────────────────────────────────────────────────
    public function permissionsIndex() // GET /admin/permissions
    {
        return response()->json(Permission::select('id', 'name')->get());
    }

    public function permissionsStore(Request $request) // POST /admin/permissions
    {
        $request->validate(['name' => 'required|unique:permissions,name']);

        $perm = Permission::create(['name' => $request->name]);

        return response()->json($perm, 201);
    }

    public function permissionsUpdate(Request $request, Permission $permission)
    {
        $request->validate([
            'name' => 'required|unique:permissions,name,' . $permission->id,
        ]);

        $permission->update(['name' => $request->name]);

        return response()->json($permission);
    }

    public function permissionsDestroy(Permission $permission)
    {
        $permission->delete();

        return response()->json(['message' => 'Permission deleted successfully']);
    }


 public function rolePermissionsIndex()
    {
        $roles = Role::with('permissions')->select('id', 'name')->get();

        // Use YOUR custom Permission model that has the group() relationship
        $permissions = Permission::with('group:id,name,icon')
            ->select('id', 'name', 'permission_group_id')
            ->orderBy('name')
            ->get();

        $grouped = $permissions->groupBy(fn($p) => $p->permission_group_id ?? 'ungrouped');

        $groupedPermissions = $grouped->map(function ($perms, $groupId) {
            $first = $perms->first();

            if ($groupId === 'ungrouped') {
                $groupInfo = ['id' => null, 'name' => 'Ungrouped', 'icon' => 'fas fa-ban'];
            } else {
                $groupInfo = [
                    'id'   => $first->group?->id,
                    'name' => $first->group?->name ?? 'Unknown Group',
                    'icon' => $first->group?->icon ?? 'fas fa-folder'
                ];
            }

            return [
                'group_id'   => $groupId === 'ungrouped' ? null : (int)$groupId,
                'group_name' => $groupInfo['name'],
                'group_icon' => $groupInfo['icon'],
                'permissions' => $perms->map(fn($p) => [
                    'id'   => $p->id,
                    'name' => $p->name,
                ])->values()->all(),
            ];
        })->values();

        return response()->json([
            'roles' => $roles->map(fn($r) => [
                'id'          => $r->id,
                'name'        => $r->name,
                'permissions' => $r->permissions->pluck('name')->toArray(),
            ]),
            'grouped_permissions' => $groupedPermissions,
        ]);
    }
 
    public function rolePermissionsIndexs()
    {
        $roles = Role::with('permissions')->get(['id', 'name']);
        $permissions = Permission::all(['id', 'name']);

        return response()->json([
            'roles' => $roles->map(fn($r) => [
                'id'          => $r->id,
                'name'        => $r->name,
                'permissions' => $r->permissions->pluck('name')->toArray(),
            ]),
            'permissions' => $permissions->pluck('name', 'id'),
        ]);
    }

    public function syncRolePermissions(Request $request)
    {
        $request->validate([
            'role_id'     => 'required|exists:roles,id',
            'permissions' => 'array|nullable',
        ]);

        $role = Role::findOrFail($request->role_id);
        $role->syncPermissions($request->permissions ?? []);

        return response()->json(['message' => 'Role permissions updated successfully']);
    }
 
    public function userPermissions(User $user)
    {
        return response()->json([
            'user' => [
                'id'   => $user->id,
                'name' => $user->name,
            ],
            'direct_permissions'     => $user->getDirectPermissions()->pluck('name')->toArray(),
            'permissions_via_roles'  => $user->getPermissionsViaRoles()->pluck('name')->toArray(),
            'all_permissions'        => $user->getAllPermissions()->pluck('name')->toArray(),
            'available_permissions'  => Permission::all(['id', 'name'])->pluck('name', 'id'),
        ]);
    }

    public function syncUserPermissions(Request $request, User $user)
    {
        $request->validate(['permissions' => 'array|nullable']);

        $user->syncPermissions($request->permissions ?? []);

        return response()->json(['message' => 'User direct permissions updated']);
    }

    // REPLACE assignPermissions
public function assignPermissions(Request $request, $id)
{
    $role = Role::findOrFail($id);
    $request->validate(['permissions' => 'required|array']);
    $role->syncPermissions($request->permissions);
    return response()->json(['message' => 'Permissions updated']);
}

// REPLACE getRolePermissions
public function getRolePermissions($id)
{
    $role = Role::findOrFail($id);
    return response()->json($role->permissions->pluck('name'));
}

}