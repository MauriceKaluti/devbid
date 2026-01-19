<?php

// app/Models/Milestone.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Milestone extends Model
{
    use HasFactory;

    protected $fillable = [
        'contract_id', 'description', 'amount', 'status', 'due_date',
    ];

    public function contract()
    {
        return $this->belongsTo(Contract::class);
    }

    public function payment()
    {
        return $this->hasOne(Payment::class);
    }
}
