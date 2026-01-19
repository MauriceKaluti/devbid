<?php

// app/Http/Controllers/MessageController.php
namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MessageController extends Controller
{
    public function index($jobId = null)
    {
        $query = Message::where(function ($q) {
            $q->where('sender_id', Auth::id())->orWhere('receiver_id', Auth::id());
        });
        if ($jobId) $query->where('job_id', $jobId);
        return $query->with(['sender', 'receiver'])->latest()->paginate(20);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'job_id' => 'nullable|exists:jobs,id',
            'content' => 'required|string',
            'attachment' => 'nullable|file',
        ]);

        if ($request->hasFile('attachment')) {
            $validated['attachment'] = $request->file('attachment')->store('attachments');
        }

        $message = Auth::user()->messagesSent()->create($validated);
        // Broadcast for real-time (Pusher)
        // broadcast(new NewMessage($message))->toOthers();

        // Notify receiver
        $message->receiver->notify(new \App\Notifications\NewMessage($message));

        return $message;
    }
}
