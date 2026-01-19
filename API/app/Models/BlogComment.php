<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BlogComment extends Model
{
    use HasFactory;

    protected $fillable = [
        'blog_post_id',
        'parent_id',
        'user_id',
        'content',
        'approved',
        'guest_name',   // ← new
        'guest_email',  // ← new (optional)
    ];

    protected $casts = [
        'approved' => 'boolean',
        'user_id' => 'integer',
    ];

    public function post()
    {
        return $this->belongsTo(BlogPost::class, 'blog_post_id');
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function replies()
    {
        return $this->hasMany(BlogComment::class, 'parent_id')->orderBy('created_at');
    }

    public function parent()
    {
        return $this->belongsTo(BlogComment::class, 'parent_id');
    }

    // Helper to get display name
    public function getDisplayNameAttribute()
    {
        return $this->author?->name ?? $this->guest_name ?? 'Anonymous';
    }
}