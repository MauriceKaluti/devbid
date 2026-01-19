<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use App\Models\Bid;

class NewBid extends Notification
{
    use Queueable;

    public $bidData; // ← only store plain data, not the model

    public function __construct(Bid $bid)
    {
        // Extract only what we need — never pass full model
        $this->bidData = [
            'bid_id'     => $bid->id,
            'job_id'     => $bid->job_id,
            'job_title'  => $bid->job?->title ?? 'Job #' . $bid->job_id,
            'amount'     => $bid->amount,
            'proposal'   => substr($bid->proposal, 0, 150) . '...', // truncate long text
            'bidder_id'  => $bid->user_id,
            'bidder_name'=> $bid->user?->name ?? 'Freelancer',
            'created_at' => $bid->created_at->toDateTimeString(),
        ];
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toArray($notifiable)
    {
        return [
            'message' => "A new bid of KES {$this->bidData['amount']} has been placed on your job: {$this->bidData['job_title']}",
            'bid_id'  => $this->bidData['bid_id'],
            'job_id'  => $this->bidData['job_id'],
            'url'     => "/jobs/{$this->bidData['job_id']}",
            'data'    => $this->bidData, // safe plain array
        ];
    }
}