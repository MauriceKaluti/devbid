<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;
use Log;
use Illuminate\Validation\Rule;
 
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;


class AuthController extends Controller
{
    
    public function updateProfile(Request $request)
{
    $user = $request->user();

    $validated = $request->validate([
        'name'             => 'required|string|max:255',
        'email'            => ['required', 'email', Rule::unique('users')->ignore($user->id)],
        'phone'            => 'nullable|string|max:20',
        'bio'              => 'nullable|string|max:500',
        'password'         => 'nullable|string|min:8|confirmed',
        'profile_picture'  => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:3072',
        'remove_picture'   => 'nullable|in:1',
    ]);

    $data = [
        'name'  => $validated['name'],
        'email' => $validated['email'],
        'phone' => $validated['phone'] ?? null,
        'bio'   => $validated['bio'] ?? null,
    ];

    if (!empty($validated['password'])) {
        $data['password'] = Hash::make($validated['password']);
    }

    $uploadFolder = 'images/profile-pictures';           // Relative to public/
    $fullPath = public_path($uploadFolder);              // Full server path

    // Ensure directory exists
    if (!File::exists($fullPath)) {
        File::makeDirectory($fullPath, 0755, true);
    }

    // Handle removal
    if ($request->has('remove_picture') && $request->remove_picture === '1') {
        if ($user->profile_picture) {
            $oldFile = public_path($uploadFolder . '/' . $user->profile_picture);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
            $data['profile_picture'] = null;
        }
    }
    // Handle new upload
    elseif ($request->hasFile('profile_picture')) {
        // Delete old file if exists
        if ($user->profile_picture) {
            $oldFile = public_path($uploadFolder . '/' . $user->profile_picture);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
        }

        $file = $request->file('profile_picture');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move($fullPath, $filename);

        $data['profile_picture'] = $filename; // Store only filename in DB
    }

    $user->update($data);

    // Response — use the model accessor (clean!)
    $userData = $user->only(['id', 'name', 'email', 'phone', 'bio', 'created_at']);
    $userData['profile_picture_url'] = $user->profile_picture_url;

    return response()->json([
        'message' => 'Profile updated successfully',
        'user'    => $userData
    ]);
}

public function register(Request $request)
{
    $validated = $request->validate([
        'name'                  => 'required|string|max:255',
        'email'                 => 'required|string|email|max:255|unique:users',
        'password'              => 'required|string|min:8|confirmed',
        'role'                  => 'required|in:customer,employer', // ← enforce allowed values
    ]);

    $user = User::create([
        'name'     => $validated['name'],
        'email'    => $validated['email'],
        'password' => Hash::make($validated['password']),
    ]);

    // Optional: self-owned company logic (if still needed)
    if (!$user->user_id) {
        $user->user_id = $user->id;
        $user->save();
    }

    // Assign role based on selection
    $roleName = $validated['role']; // 'customer' or 'employer'

    $role = Role::firstOrCreate(
        ['name' => $roleName],
        ['guard_name' => 'sanctum'] // or 'web' depending on your setup
    );

    $user->assignRole($role);

    // Optional: you can assign a default permission too
    // $user->givePermissionTo('apply-to-jobs'); // example

    $token = $user->createToken('api-token')->plainTextToken;

    return response()->json([
        'user' => [
            'id'    => $user->id,
            'name'  => $user->name,
            'email' => $user->email,
            'user_id' => $user->user_id,
            'roles' => $user->getRoleNames()->toArray(),
            'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
        ],
        'token' => $token,
    ], 201);
}

 
public function registerBck(Request $request)
{
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:8',
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
    ]);

    // Assign user_id: if none exists, this user becomes the company owner
    if (!$user->user_id) {
        $user->user_id = $user->id;
        $user->save();
    }

    // Sync/Assign the role with name "Company" (case-sensitive)
    $userRole = Role::firstOrCreate(['name' => 'employer'], [
        'guard_name' => 'sanctum', // or 'api' if you're using sanctum + spatie in API context
    ]);

    // Assign the role (only if not already assigned)
    if (!$user->hasRole('employer')) {
        $user->assignRole($userRole);
    }

    $token = $user->createToken('api-token')->plainTextToken;

    return response()->json([
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'phone' => $user->phone,
            'bio' => $user->bio,
            'email' => $user->email,
            'user_id' => $user->user_id,
            'roles' => $user->getRoleNames()->toArray(),
            'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
        ],
        'token' => $token,
    ], 201);
}
 

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = Auth::user();
        $token = $user->createToken('api-token')->plainTextToken;

        Log::info($token);

        // return response()->json([
        //     'user' => $user,
        //     'token' => $token,
        // ]);

     
        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                 'phone' => $user->phone,
                'bio' => $user->bio,
                'email' => $user->email,
              'profile_picture_url' => $user->profile_picture_url,
          'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
                 'roles'      => $user->getRoleNames()->toArray(),
            ],
            'token' => $token,
        ]);

    }
 

    public function dashboard(Request $request)
    {
        $user = $request->user();
        return response()->json([
            'message' => 'Welcome to the dashboard!',
              'user' => [
                'id' => $user->id,
                'name' => $user->name,
                 'phone' => $user->phone,
                'bio' => $user->bio,
                'profile_picture_url' => $user->profile_picture_url,
                'email' => $user->email,
                'permissions' => $user->getAllPermissions()->pluck('name')->toArray(),
                 'roles' => $user->getRoleNames()->toArray(),
            ],
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }
 
}
