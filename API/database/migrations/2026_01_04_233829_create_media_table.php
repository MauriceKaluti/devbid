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
        Schema::create('media', function (Blueprint $table) {
            $table->id();
                 $table->string('file_name');                    // Original name
            $table->string('path');                         // Storage path (e.g., media/abc123.jpg)
            $table->string('url');                          // Full public URL
            $table->string('mime_type');
            $table->bigInteger('size');                     // File size in bytes
            $table->json('metadata')->nullable();           // Optional: width, height, alt, etc.
            $table->foreignId('uploaded_by')
                  ->constrained('users')
                  ->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('media');
    }
};
