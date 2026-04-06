<?php

use App\Domain\Example\Enums\ExampleLanguage;
use App\Domain\Word\Enums\WordStatus;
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
        Schema::create('examples', function (Blueprint $table) {
            $table->id();
            $table->foreignId('word_id')->constrained()->cascadeOnDelete();
            $table->foreignId('author_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('example');
            $table->enum('language', array_column(ExampleLanguage::cases(), 'value'))->default(ExampleLanguage::WOLOF->value)->index();
            $table->enum('status', array_column(WordStatus::cases(), 'value'))->default(WordStatus::PENDING->value)->index();
            $table->timestamps();
            
            $table->index(['word_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('examples');
    }
};