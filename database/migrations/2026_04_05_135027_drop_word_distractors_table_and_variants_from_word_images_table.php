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
        if (Schema::hasTable('word_distractors')) {
            Schema::drop('word_distractors');
        }

        if (Schema::hasTable('word_images') && Schema::hasColumn('word_images', 'variants')) {
            Schema::table('word_images', function (Blueprint $table) {
                $table->dropColumn('variants');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (!Schema::hasTable('word_distractors')) {
            Schema::create('word_distractors', function (Blueprint $table) {
                $table->id();
                $table->timestamps();
            });
        }

        if (Schema::hasTable('word_images') && !Schema::hasColumn('word_images', 'variants')) {
            Schema::table('word_images', function (Blueprint $table) {
                $table->text('variants')->nullable();
            });
        }
    }
};
