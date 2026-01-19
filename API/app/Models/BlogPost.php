<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class BlogPost extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'featured_image',
        'published',
        'published_at',
        'created_by',
          'meta_title',
    'meta_description',
    ];

    protected $casts = [
        'published' => 'boolean',
        'published_at' => 'datetime',
    ];

    // Add these relationships
public function category()
{
    return $this->belongsTo(BlogCategory::class);
}
 


public function tags()
{
    return $this->belongsToMany(BlogTag::class, 'blog_post_tag');
  
}

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($post) {
            if (empty($post->slug)) {
                $post->slug = Str::slug($post->title);
            }
            $post->slug = static::generateUniqueSlug($post->slug);
        });

        static::updating(function ($post) {
            if ($post->isDirty('title') || empty($post->slug)) {
                $post->slug = Str::slug($post->title);
                $post->slug = static::generateUniqueSlug($post->slug, $post->id);
            }
        });
    }

    protected static function generateUniqueSlug(string $slug, $excludeId = null): string
    {
        $originalSlug = $slug;
        $count = 1;

        while (static::where('slug', $slug)
            ->when($excludeId, fn($q) => $q->where('id', '!=', $excludeId))
            ->exists()) {
            $slug = $originalSlug . '-' . $count;
            $count++;
        }

        return $slug;
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
    
    public function comments()
{
    return $this->hasMany(BlogComment::class);
}

    public function scopePublished($query)
    {
        return $query->where('published', true)
                     ->whereNotNull('published_at')
                     ->where('published_at', '<=', now());
    }
}