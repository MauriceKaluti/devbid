<?php

// app/Models/Payment.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'milestone_id', 'amount', 'status', 'transaction_id',
    ];

    public function milestone()
    {
        return $this->belongsTo(Milestone::class);
    }
}
