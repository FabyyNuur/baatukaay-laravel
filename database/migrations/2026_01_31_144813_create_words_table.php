<?php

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
        Schema::create('words', function (Blueprint $table) {
            $table->id();
            $table->foreignId('author_id')->constrained('users')->cascadeOnDelete();
            $table->string('wolof');
            $table->string('francais');
            $table->string('anglais');
            $table->string('slug')->unique();
            $table->enum('status', array_column(WordStatus::cases(), 'value'))->default(WordStatus::PENDING->value)->index();
            $table->timestamps();
            
            $table->index(['wolof', 'status']);
            $table->index(['francais', 'status']);
            $table->index(['anglais', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('words');
    }
};