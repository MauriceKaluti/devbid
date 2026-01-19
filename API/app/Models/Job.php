<?php

// app/Models/Job.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Job extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'title', 'description', 'budget', 'deadline', 'category_id', 'status', 'image'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function bids()
    {
        return $this->hasMany(Bid::class);
    }

    public function contract()
    {
        return $this->hasOne(Contract::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }
    
    public function skills()
{
    return $this->belongsToMany(Skill::class, 'job_skill'); // pivot table
}


 // Optional: accessor for full image URL
    public function getImageUrlAttribute()
    {
        return $this->image ? asset('images/jobs/' . $this->image) : null;
        
        

    }
    
    protected $appends = ['image_url'];
}
