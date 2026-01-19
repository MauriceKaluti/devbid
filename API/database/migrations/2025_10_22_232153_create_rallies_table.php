<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rallies', function (Blueprint $table) {
            $table->id();
            
            // Foreign keys
            $table->foreignId('campaign_id')
                  ->constrained('campaigns')
                  ->onDelete('cascade'); // when campaign is deleted, rallies are too
 
  $table->foreignId('owner_id')->nullable()->constrained('users')->onDelete('set null');


            // Rally details
            $table->string('title');
            $table->string('location');           // e.g. "Uhuru Park, Nairobi"
            $table->date('date');                 // date of the rally
            $table->time('time')->nullable();     // optional: exact time (e.g. 14:00:00)

            // Optional: combine date + time into one datetime (recommended)
            $table->dateTime('scheduled_at')->nullable(); // e.g. 2025-06-15 14:00:00

            // Extra useful columns (highly recommended)
            $table->text('description')->nullable();
            $table->string('status')->default('scheduled'); // scheduled, ongoing, completed, cancelled
            $table->integer('expected_attendance')->nullable();
            $table->string('banner_image')->nullable();     // path or URL
            $table->json('coordinates')->nullable();        // e.g. {"lat": -1.2921, "lng": 36.8219}

            // Indexes for performance
            $table->index('date');
            $table->index('scheduled_at');
            $table->index('status');

            $table->timestamps();         // created_at & updated_at
            $table->softDeletes();        // deleted_at (for soft delete)
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rallies');
    }
};