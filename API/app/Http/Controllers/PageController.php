<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PageController extends Controller
{
    /**
     * Public: List all published pages (for sitemap or menu)
     */
    public function index()
    {
        $pages = Page::where('published', true)
            ->select('id', 'title', 'slug', 'updated_at')
            ->orderBy('title')
            ->get();

        return response()->json($pages);
    }

    /**
     * Public: Show a single page by slug
     */
    public function show($slug)
    {
        $page = Page::where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json($page);
    }

    /**
     * Admin: List all pages (with drafts)
     */
    public function adminIndex()
    {
        $pages = Page::with('author:id,name')
            ->orderByDesc('updated_at')
            ->get(['id', 'title', 'slug', 'published', 'author_id', 'updated_at']);

        return response()->json($pages);
    }

    /**
     * Admin: Show single page for editing
     */
    public function showAdmin(Page $page)
    {
        $page->load('author:id,name');
        return response()->json($page);
    }

    /**
     * Admin: Create new page
     */
    public function store(Request $request)
    {
        $validated = $this->validatePage($request);

        $page = Page::create([
            'title'          => $validated['title'],
            'slug'           => $validated['slug'],
            'layout_blocks'  => $validated['layout_blocks'] ?? null,
            'published'      => $validated['published'] ?? false,
            'author_id'      => auth()->id(),
        ]);

        return response()->json($page, 201);
    }

    /**
     * Admin: Update page
     */
    public function update(Request $request, Page $page)
    {
        $validated = $this->validatePage($request, $page);

        $page->update([
            'title'         => $validated['title'],
            'slug'          => $validated['slug'],
            'layout_blocks' => $validated['layout_blocks'] ?? null,
            
            'published'     => $validated['published'] ?? $page->published,
        ]);

        return response()->json($page);
    }

    /**
     * Admin: Delete page
     */
    public function destroy(Page $page)
    {
        $page->delete();
        return response()->json(null, 204);
    }

    /**
     * Admin: Publish page
     */
    public function publish(Page $page)
    {
        $page->update(['published' => true]);
        return response()->json($page);
    }

    /**
     * Admin: Unpublish page
     */
    public function unpublish(Page $page)
    {
        $page->update(['published' => false]);
        return response()->json($page);
    }

    /**
     * Shared validation logic
     */
    protected function validatePage(Request $request, Page $page = null)
    {
        return Validator::make($request->all(), [
            'title'         => 'required|string|max:255',
            'slug'          => [
                'required',
                'string',
                'max:255',
                'regex:/^[a-z0-9-]+$/',
                Rule::unique('pages', 'slug')->ignore($page?->id),
            ],
            'layout_blocks' => 'nullable|array',
            'published'     => 'sometimes|boolean',
        ], [
            'slug.regex' => 'The slug may only contain lowercase letters, numbers, and hyphens.',
        ])->validate();
    }
}