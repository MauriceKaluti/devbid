<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

// use App\Mail\NewContact;

class ContactController extends Controller
{

public function store(Request $request)
{
    // This will automatically trigger when rate limit exceeded
    // Laravel already returns 429 with "Too Many Attempts"

    $request->validate([
        'name'    => 'required|string|max:100',
        'email'   => 'required|email|max:100',
        'subject' => 'required|string|max:150',
        'message' => 'required|string|max:2000',
    ]);

    try {
        Contact::create([
            'name'       => $request->name,
            'email'      => $request->email,
            'subject'    => $request->subject,
            'message'    => $request->message,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully.'
        ], 201);

    } catch (\Exception $e) {
        \Log::error('Contact form error: ' . $e->getMessage());

        return response()->json([
            'success' => false,
            'message' => 'Something went wrong. Please try again later.'
        ], 500);
    }
}


  public function storeBck(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name'    => 'required|string|max:100',
        'email'   => 'required|email|max:100',
        'subject' => 'required|string|max:150',
        'message' => 'required|string|max:2000',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Validation failed',
            'errors'  => $validator->errors()
        ], 422);
    }

    try {
        Contact::create([
            'name'       => $request->name,
            'email'      => $request->email,
            'subject'    => $request->subject,
            'message'    => $request->message,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully.'
        ], 201);

    } catch (\Exception $e) {
        \Log::error('Contact form error: ' . $e->getMessage());

        return response()->json([
            'success' => false,
            'message' => 'Something went wrong. Please try again later.'
        ], 500);
    }
}

    /**
     * Get all messages (Admin only)
     */
    public function index()
    {
        $messages = Contact::latest()->paginate(20);
        return response()->json($messages);
    }

    /**
     * Mark message as read (Admin)
     */
    public function markAsRead($id)
    {
        $message = Contact::findOrFail($id);
        $message->update(['is_read' => true]);

        return response()->json(['success' => true]);
    }
}