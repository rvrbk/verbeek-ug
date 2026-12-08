<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('showdown_matches', function (Blueprint $table) {
            $table->id();
            $table->string('code', 20)->unique();
            $table->string('mode', 10);
            $table->string('topic', 120)->nullable();
            $table->string('language', 5)->default('en');
            $table->json('fighters');
            $table->json('script');
            $table->json('story')->nullable();
            $table->string('winner', 1);
            $table->string('winner_key', 60);
            $table->string('loser_key', 60);
            $table->boolean('from_roster')->default(false);
            $table->timestamp('told_at')->nullable()->index();
            $table->timestamp('published_at')->nullable()->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('showdown_matches');
    }
};
