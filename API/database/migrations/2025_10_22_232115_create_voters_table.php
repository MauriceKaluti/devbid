<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('voters', function (Blueprint $table) {
            $table->id();
            
            $table->foreignId('owner_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('name');
            $table->string('email')->unique()->nullable();
            $table->string('phone')->unique()->nullable();
            $table->text('address')->nullable();

            $table->string('country_id')->nullable();
            $table->string('county_id')->nullable();
            $table->string('constituency_id')->nullable();
            $table->string('ward_id')->nullable();

            $table->string('postal_code', 20)->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('gender')->nullable();

            $table->string('id_number')->unique()->nullable();
            $table->string('passport_number')->unique()->nullable();

            $table->foreignId('campaign_id')->nullable()->constrained('campaigns')->onDelete('set null')->default('unknown');
            $table->boolean('is_verified')->default(false);

            $table->softDeletes();
            $table->timestamps();

            $table->index('campaign_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('voters');
    }
};