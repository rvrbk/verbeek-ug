<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('showdown_character_requests', function (Blueprint $table) {
            $table->id();
            $table->string('character', 60);
            $table->string('note', 300)->nullable();
            $table->string('display_name', 40)->nullable();
            $table->boolean('show_name')->default(false);
            $table->timestamp('handled_at')->nullable()->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('showdown_character_requests');
    }
};
