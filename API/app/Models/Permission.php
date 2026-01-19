<?php
// app/Models/Permission.php

namespace App\Models;

use Spatie\Permission\Models\Permission as SpatiePermission;

class Permission extends SpatiePermission
{
    protected $fillable = ['name', 'guard_name', 'permission_group_id'];

    public function group()
    {
        return $this->belongsTo(\App\Models\PermissionGroup::class, 'permission_group_id');
    }
}