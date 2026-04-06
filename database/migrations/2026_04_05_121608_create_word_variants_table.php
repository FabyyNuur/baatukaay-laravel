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
        Schema::create('word_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('word_id')
                ->constrained('words')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
            $table->text('variant');
            $table->timestamps();
            
            // Index unique pour éviter les doublons
            $table->unique(['word_id', 'variant']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('word_variants');
    }
};
