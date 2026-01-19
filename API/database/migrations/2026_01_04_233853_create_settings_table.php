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
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
                $table->string('site_name')->default('My Website');
            $table->string('site_tagline')->nullable();
            $table->string('site_logo')->nullable();         // URL or path to logo
            $table->string('site_favicon')->nullable();
            $table->text('site_description')->nullable();
            $table->string('admin_email')->nullable();
            $table->json('social_links')->nullable();        // e.g., {"facebook": "...", "twitter": "..."}
            $table->json('custom_fields')->nullable();       // For future extensions
            $table->timestamps();
        });

          // Insert default row
        \DB::table('settings')->insert([
            'site_name' => 'My Dynamic Site',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
