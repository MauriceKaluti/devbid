<?php
 
namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;


class RallyNotification extends Notification
{

    use Queueable;

    protected $rally;

    public function __construct($rally)
    {
        $this->rally = $rally;
    }

    public function via(object $notifiable): array
    // public function via($notifiable)
    {
        return ['mail']; // Add 'sms' for Twilio
    }

    public function toMail(object $notifiable): MailMessage
    // public function toMail($notifiable)
    {
        return (new MailMessage)
            ->subject('Upcoming Rally: ' . $this->rally->title)
            ->line('You are invited to a rally!')
            ->line('Location: ' . $this->rally->location)
            ->line('Date: ' . $this->rally->date)
            ->line('Time: ' . $this->rally->time);
    }

        /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }

}
