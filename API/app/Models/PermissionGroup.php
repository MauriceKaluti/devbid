<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Permission\Models\Permission; // ← ADD THIS IMPORT

class PermissionGroup extends Model
{
    protected $fillable = ['user_id', 'name', 'icon', 'slug', 'status'];

    // Correct relationship — use Spatie's model
    public function permissions()
    {
        return $this->hasMany(Permission::class, 'permission_group_id');
        //                     ↑ Spatie model          ↑ your column name
    }
}
