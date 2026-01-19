<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class SettingController extends Controller
{
    /**
     * Display the site settings (admin)
     */
    public function index()
    {
        $settings = Setting::first(); // Always one row
        

return response()->json([
    'site_name' => $settings->site_name,
    'site_tagline' => $settings->site_tagline,
    'site_description' => $settings->site_description,
    'admin_email' => $settings->admin_email,
    'social_links' => $settings->social_links,
        'site_logo_url'    => $settings->site_logo ? asset('images/logos/' . $settings->site_logo) : null,
        'site_favicon_url' => $settings->site_favicon ? asset('images/logos/' . $settings->site_favicon) : null,
]);

        // return response()->json($settings);
    }
    
    
    public function update(Request $request)
{
    $request->validate([
        'site_name'          => 'required|string|max:255',
        'site_tagline'       => 'nullable|string|max:255',
        'site_description'   => 'nullable|string',
        'admin_email'        => 'nullable|email',
        'social_links'       => 'nullable|array',
        'social_links.*'     => 'nullable|url',
        'site_logo'          => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:2048',
        'site_favicon'       => 'nullable|image|mimes:ico,png,svg|max:1024',
        'remove_logo'        => 'nullable|in:1',
        'remove_favicon'     => 'nullable|in:1',
    ]);

    $settings = Setting::first();

    $data = $request->only([
        'site_name',
        'site_tagline',
        'site_description',
        'admin_email',
        'social_links',
    ]);

    $uploadFolder = 'images/logos'; // Relative to public/storage
    $fullPath = public_path($uploadFolder);
 

    // Ensure directory exists
    if (!File::exists($fullPath)) {
        File::makeDirectory($fullPath, 0755, true);
    }

    if (!File::exists($fullPath)) {
        File::makeDirectory($fullPath, 0755, true);
    }

    // Handle Logo Removal
    if ($request->has('remove_logo') && $request->remove_logo === '1') {
        if ($settings->site_logo) {
            $oldFile = public_path($uploadFolder . '/' . $settings->site_logo);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
            $data['site_logo'] = null;
        }
    }
    // Handle New Logo Upload
    elseif ($request->hasFile('site_logo')) {
        if ($settings->site_logo) {
            $oldFile = public_path($uploadFolder . '/' . $settings->site_logo);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
        }

        $file = $request->file('site_logo');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move($fullPath, $filename);

        $data['site_logo'] = $filename;
    }

    // Handle Favicon Removal
    if ($request->has('remove_favicon') && $request->remove_favicon === '1') {
        if ($settings->site_favicon) {
            $oldFile = public_path($uploadFolder . '/' . $settings->site_favicon);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
            $data['site_favicon'] = null;
        }
    }
    // Handle New Favicon Upload
    elseif ($request->hasFile('site_favicon')) {
        if ($settings->site_favicon) {
            $oldFile = public_path($uploadFolder . '/' . $settings->site_favicon);
            if (File::exists($oldFile)) {
                File::delete($oldFile);
            }
        }

        $file = $request->file('site_favicon');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move($fullPath, $filename);

        $data['site_favicon'] = $filename;
    }

    $settings->update($data);

    Cache::forget('site_settings');

    // return response()->json([
    //     'message' => 'Settings updated successfully',
    //     'settings' => $settings->refresh(),
    // ]);
    
    return response()->json([
    'message'  => 'Settings updated successfully',
    'settings' => [
        'site_name'        => $settings->site_name,
        'site_tagline'     => $settings->site_tagline,
        'site_description' => $settings->site_description,
        'admin_email'      => $settings->admin_email,
        'social_links'     => $settings->social_links ?? [],
        'site_logo_url'    => $settings->site_logo ? asset('images/logos/' . $settings->site_logo) : null,
        'site_favicon_url' => $settings->site_favicon ? asset('images/logos/' . $settings->site_favicon) : null,
    ],
]);

}

  

    /**
     * Public: Get site settings (for frontend)
     */
    public function show()
    {
        $settings = Cache::remember('site_settings', 3600, function () {
            return Setting::first();
        });

        // Only expose safe/public fields
        return response()->json([
            'site_name'        => $settings->site_name,
            'site_tagline'     => $settings->site_tagline,
            'site_description' => $settings->site_description,
             'site_logo_url'    => $settings->site_logo ? asset('images/logos/' . $settings->site_logo) : null,
        'site_favicon_url' => $settings->site_favicon ? asset('images/logos/' . $settings->site_favicon) : null,
            'social_links'     => $settings->social_links ?? [],
        ]);
    }
}