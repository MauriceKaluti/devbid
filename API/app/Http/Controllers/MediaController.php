<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;

class MediaController extends Controller

{
    public function index(Request $request)
    {
        $query = Media::query();

        if ($request->has('search')) {
            $query->where('file_name', 'like', '%' . $request->search . '%');
        }

        $media = $query->orderByDesc('created_at')->paginate(24);

        return response()->json($media);
    }

public function store(Request $request)
{
    $request->validate([
        'file' => 'required|file|mimes:jpeg,png,gif,webp,svg,pdf,mp4|max:20480',
    ]);

    $file = $request->file('file');

    // Get info BEFORE moving
    $originalName = $file->getClientOriginalName();
    $mimeType = $file->getMimeType();
    $size = $file->getSize();

    // Generate filename
    $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();

    // Define path
    $uploadFolder = 'images/media';
    $fullPath = public_path($uploadFolder);

    if (!File::exists($fullPath)) {
        File::makeDirectory($fullPath, 0755, true);
    }

    // Move file
    $file->move($fullPath, $filename);

    // Build URL
    $url = asset($uploadFolder . '/' . $filename);

    // Save to DB
    $media = Media::create([
        'file_name'   => $originalName,
        'path'        => $uploadFolder . '/' . $filename,
        'url'         => $url,
        'mime_type'   => $mimeType,
        'size'        => $size,
        'uploaded_by' => auth()->id(),
    ]);

    return response()->json($media, 201);
}

    public function storeBck(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:jpeg,png,gif,webp,svg,pdf,mp4|max:20480', // 20MB
        ]);

        $file = $request->file('file');
        $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('media', $filename, 'public');

        $media = Media::create([
            'file_name' => $file->getClientOriginalName(),
            'path' => $path,
            'url' => Storage::url($path),
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'uploaded_by' => auth()->id(),
        ]);

        return response()->json($media, 201);
    }
    
    public function publicIndex(Request $request)
{
    $query = Media::query();

    // Optional: Only show certain types or add a 'public' flag later
    // $query->where('mime_type', 'like', 'image/%'); // Example: images only

    if ($request->filled('search')) {
        $query->where('file_name', 'like', '%' . $request->search . '%');
    }

    // You can add filters later like: featured, category, etc.

    $perPage = $request->get('per_page', 24);

    $media = $query->orderByDesc('created_at')->paginate($perPage);

    // Transform to ensure URL is always correct
    $media->getCollection()->transform(function ($item) {
        $item->url = asset($item->url); // Ensure full URL
        return $item;
    });

    return response()->json($media);
}

    public function destroy(Media $media)
    {
        Storage::disk('public')->delete($media->path);
        $media->delete();

        return response()->json(null, 204);
    }

    // Optional: Public index for frontend usage
    public function publicIndexold()
    {
        return $this->index(request());
    }
}
