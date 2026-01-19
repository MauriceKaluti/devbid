<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    protected $fillable = [
        'site_name', 'site_tagline', 'site_logo', 'site_favicon',
        'site_description', 'admin_email', 'social_links', 'custom_fields'
    ];

    protected $casts = [
        'social_links' => 'array',
        'custom_fields' => 'array',
    ];

    // Always return the first (and only) row
    public static function getSettings()
    {
        return Cache::remember('site_settings', 3600, function () {
            return self::firstOrCreate([]);
        });
    }
    
    // In app/Models/Setting.php
public function getSiteLogoUrlAttribute()
{

    
      return $this->site_logo ? asset('images/logos/' . $this->site_logo) : null;
}

public function getSiteFaviconUrlAttribute()
{
    
    return $this->site_favicon ? asset('images/logos/' . $this->site_favicon) : null;
    
}
}