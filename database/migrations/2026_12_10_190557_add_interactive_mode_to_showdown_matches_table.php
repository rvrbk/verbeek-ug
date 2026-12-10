<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** An interactive match is played round by round, so it has no winner until the last round is resolved. */
    public function up(): void
    {
        Schema::table('showdown_matches', function (Blueprint $table) {
            $table->boolean('interactive')->default(false)->after('from_roster');
            $table->string('winner', 1)->nullable()->change();
            $table->string('winner_key', 60)->nullable()->change();
            $table->string('loser_key', 60)->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('showdown_matches', function (Blueprint $table) {
            $table->dropColumn('interactive');
        });
    }
};
