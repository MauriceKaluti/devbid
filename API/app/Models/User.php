<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, HasRoles;

    protected $guard_name = 'sanctum';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',
        'bio',
        'user_id',
          'profile_picture'
    ];

    /**
     * The attributes that should be hidden for serialization.
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
 
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
 

    // Optional: Cleaner role & permission output
    public function getRolesListAttribute(): array
    {
        return $this->getRoleNames()->toArray();
    }

    public function getPermissionsListAttribute(): array
    {
        return $this->getAllPermissions()->pluck('name')->toArray();
    }
    
      /**
     * Profile Pic Model Helper
     */
 
    public function getProfilePictureUrlAttribute()
    {
        if (!$this->profile_picture) {
            return null;
        }
    
        // Now points to public/images/profile-pictures/
        return asset('images/profile-pictures/' . $this->profile_picture);
    }

      public function jobs()
    {
        return $this->hasMany(Job::class);
    }

    public function bids()
    {
        return $this->hasMany(Bid::class);
    }

    public function contractsAsEmployer()
    {
        return $this->hasMany(Contract::class, 'employer_id');
    }

    public function contractsAsFreelancer()
    {
        return $this->hasMany(Contract::class, 'freelancer_id');
    }

    public function messagesSent()
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function messagesReceived()
    {
        return $this->hasMany(Message::class, 'receiver_id');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function reviewsGiven()
    {
        return $this->hasMany(Review::class, 'reviewer_id');
    }

    public function reviewsReceived()
    {
        return $this->hasMany(Review::class, 'reviewed_id');
    }

    public function skills()
    {
        return $this->belongsToMany(Skill::class);
    }

    /**
     * APPEND TO JSON (so frontend always gets these)
     */
    protected $appends = [
        'roles_list',
        'permissions_list',
        'profile_picture_url',
    ];
}