<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'layout_blocks',
        'meta_title',
        'meta_description',
        'published',
        'author_id',
    ];

    protected $casts = [
        'layout_blocks' => 'array',
        'published' => 'boolean',
    ];

    public function author()
    {
        return $this->belongsTo(User::class, 'author_id');
    }
}