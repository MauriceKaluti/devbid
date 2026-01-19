<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    /**
     * Get all users belonging to the authenticated user's company.
     * Super admins can see all (optional override).
     */
    public function index(Request $request)
    {
        $authUser = $request->user();

        // Super admin sees everyone
        if ($authUser->hasRole('superadmin')) {
            $users = User::with('roles')->select('id', 'name', 'email', 'owner_id', 'created_at')->get();
        } else {
            // Normal users only see their company
            $ownerId = $authUser->owner_id ?? $authUser->id;

            $users = User::with('roles')
                ->where('owner_id', $ownerId)
                ->orWhere('id', $authUser->id) // Always include self
                ->select('id', 'name', 'email', 'owner_id', 'created_at')
                ->orderByDesc('created_at')
                ->get();
        }

        return response()->json([
            'success' => true,
            'data' => $users->map(fn($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'roles' => $u->getRoleNames()->toArray(),
                'is_owner' => ($u->owner_id ?? $u->id) == $u->id,
                'created_at' => $u->created_at->format('M d, Y'),
            ])
        ]);
    }

    /**
     * Create a new sub-user under the authenticated user's company.
     */
    public function store(Request $request)
    {
        $owner = $request->user();

        // Only company owners or superadmins can create users
        $canCreate = $owner->hasRole('superadmin') || ($owner->owner_id ?? $owner->id) == $owner->id;
        if (!$canCreate) {
            return response()->json(['message' => 'You do not have permission to create users'], 403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|string|exists:roles,name',
        ]);

        $ownerId = $owner->owner_id ?? $owner->id;

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'owner_id' => $ownerId, // ← This links the user to the company
        ]);

        $user->assignRole($request->role);

        return response()->json([
            'success' => true,
            'message' => 'Team member created successfully',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->getRoleNames()->toArray(),
            ]
        ], 201);
    }

    /**
     * Update a user (only within same company).
     */
    public function update(Request $request, User $user)
    {
        $owner = $request->user();

        // Prevent updating users outside company
        $ownerId = $owner->owner_id ?? $owner->id;
        if ($user->owner_id != $ownerId && !$owner->hasRole('superadmin')) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Prevent changing own role via this endpoint
        if ($user->id === $owner->id) {
            return response()->json(['message' => 'Use profile settings to update your account'], 403);
        }

        $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => ['sometimes', 'required', 'email', Rule::unique('users')->ignore($user->id)],
            'password' => 'nullable|string|min:8|confirmed',
            'role' => 'sometimes|required|string|exists:roles,name',
        ]);

        $user->update([
            'name' => $request->filled('name') ? $request->name : $user->name,
            'email' => $request->filled('email') ? $request->email : $user->email,
            'password' => $request->filled('password') ? Hash::make($request->password) : $user->password,
        ]);

        if ($request->has('role')) {
            $user->syncRoles([$request->role]);
        }

        return response()->json([
            'success' => true,
            'message' => 'User updated successfully',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->getRoleNames()->toArray(),
            ]
        ]);
    }

    /**
     * Delete a user (only sub-users, not self).
     */
    public function destroy(User $user, Request $request)
    {
        $owner = $request->user();

        if ($user->id === $owner->id) {
            return response()->json(['message' => 'You cannot delete your own account'], 403);
        }

        $ownerId = $owner->owner_id ?? $owner->id;
        if ($user->owner_id != $ownerId && !$owner->hasRole('superadmin')) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'User deleted successfully'
        ]);
    }

    /**
     * Show single user (scoped to company).
     */
    public function show(User $user, Request $request)
    {
        $owner = $request->user();
        $ownerId = $owner->owner_id ?? $owner->id;

        if ($user->owner_id != $ownerId && !$owner->hasRole('superadmin')) {
            return response()->json(['message' => 'User not found'], 404);
        }

        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'roles' => $user->getRoleNames()->toArray(),
                'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
                'created_at' => $user->created_at->format('M d, Y'),
            ]
        ]);
    }
}