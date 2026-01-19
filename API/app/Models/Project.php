<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Project extends Model
{
      use HasFactory;
      
    protected $fillable = ['name', 'description', 'start_date', 'slug', 'end_date', 'created_by'];

    public function tasks() {
        return $this->hasMany(Task::class);
    }
    public function creator() {
        return $this->belongsTo(User::class, 'created_by');
   }
}
