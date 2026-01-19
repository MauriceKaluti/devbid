<?php

// app/Http/Controllers/PaymentController.php (M-PESA Integration Example using Daraja API)
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Milestone;
use App\Models\Payment;

class PaymentController extends Controller
{
    // Initiate STK Push
    public function initiateMpesa(Request $request)
    {
        $request->validate([
            'milestone_id' => 'required|exists:milestones,id',
            'phone_number' => 'required|regex:/^254[0-9]{9}$/',
        ]);

        $milestone = Milestone::findOrFail($request->milestone_id);
        $amount = $milestone->amount;

        // Daraja API credentials from .env
        $consumerKey = env('MPESA_CONSUMER_KEY');
        $consumerSecret = env('MPESA_CONSUMER_SECRET');
        $shortcode = env('MPESA_SHORTCODE');
        $passkey = env('MPESA_PASSKEY');
        $callbackUrl = env('MPESA_CALLBACK_URL'); // e.g., https://yourdomain.com/api/payments/mpesa/callback

        // Get OAuth token
        $tokenUrl = 'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';
        $credentials = base64_encode($consumerKey . ':' . $consumerSecret);
        $tokenResponse = \Http::withHeaders(['Authorization' => 'Basic ' . $credentials])->get($tokenUrl);
        $accessToken = $tokenResponse->json()['access_token'];

        // STK Push
        $stkUrl = 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';
        $timestamp = now()->format('YmdHis');
        $password = base64_encode($shortcode . $passkey . $timestamp);

        $response = \Http::withHeaders(['Authorization' => 'Bearer ' . $accessToken])->post($stkUrl, [
            'BusinessShortCode' => $shortcode,
            'Password' => $password,
            'Timestamp' => $timestamp,
            'TransactionType' => 'CustomerPayBillOnline',
            'Amount' => $amount,
            'PartyA' => $request->phone_number,
            'PartyB' => $shortcode,
            'PhoneNumber' => $request->phone_number,
            'CallBackURL' => $callbackUrl,
            'AccountReference' => 'Milestone-' . $milestone->id,
            'TransactionDesc' => 'Payment for milestone ' . $milestone->id,
        ]);

        $result = $response->json();

        if ($result['ResponseCode'] === '0') {
            // Save initial payment record
            $payment = Payment::create([
                'milestone_id' => $milestone->id,
                'amount' => $amount,
                'status' => 'pending',
                'checkout_request_id' => $result['CheckoutRequestID'],
            ]);

            return response()->json([
                'success' => true,
                'checkout_request_id' => $result['CheckoutRequestID'],
            ]);
        }

        return response()->json(['success' => false, 'message' => $result['errorMessage'] ?? 'Failed'], 400);
    }

    // Status check endpoint (for polling)
    public function checkStatus($checkoutRequestId)
    {
        $payment = Payment::where('checkout_request_id', $checkoutRequestId)->firstOrFail();
        return response()->json(['status' => $payment->status]);
    }

    // Webhook callback from Safaricom
    public function mpesaCallback(Request $request)
    {
        $data = $request->all();

        // Log for debugging
        \Log::info('M-PESA Callback:', $data);

        if (isset($data['Body']['stkCallback']['ResultCode'])) {
            $resultCode = $data['Body']['stkCallback']['ResultCode'];
            $checkoutRequestId = $data['Body']['stkCallback']['CheckoutRequestID'];

            $payment = Payment::where('checkout_request_id', $checkoutRequestId)->first();

            if ($payment) {
                if ($resultCode == 0) {
                    $payment->update([
                        'status' => 'completed',
                        'transaction_id' => $data['Body']['stkCallback']['CallbackMetadata']['Item'][0]['Value'] ?? null,
                    ]);

                    // Update milestone
                    $payment->milestone->update(['status' => 'paid']);
                } else {
                    $payment->update(['status' => 'failed']);
                }
            }
        }

        return response()->json(['status' => 'received']);
    }
}
