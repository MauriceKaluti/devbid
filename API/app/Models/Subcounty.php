<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Subcounty extends Model
{
    use SoftDeletes;

       public function constituencies()
    {
        return $this->hasMany(Constituency::class);
    }

           public function wards()
    {
        return $this->hasMany(Ward::class);
    }

}