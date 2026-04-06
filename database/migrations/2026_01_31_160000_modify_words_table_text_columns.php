<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (Schema::getConnection()->getDriverName() === 'sqlite') {
            DB::statement('DROP INDEX IF EXISTS words_wolof_status_index');
            DB::statement('DROP INDEX IF EXISTS words_francais_status_index');
            DB::statement('DROP INDEX IF EXISTS words_anglais_status_index');
        } else {
            Schema::table('words', function (Blueprint $table) {
                // Supprimer les index qui utilisent ces colonnes
                $table->dropIndex(['wolof', 'status']);
                $table->dropIndex(['francais', 'status']);
                $table->dropIndex(['anglais', 'status']);
            });
        }
        
        Schema::table('words', function (Blueprint $table) {
            // Changer les colonnes string en text pour supporter des textes plus longs
            $table->text('wolof')->change();
            $table->text('francais')->change();
            $table->text('anglais')->change();
        });
        
        Schema::table('words', function (Blueprint $table) {
            // Recréer les index avec une longueur de clé pour les colonnes TEXT
            if (Schema::getConnection()->getDriverName() === 'sqlite') {
                $table->index(['wolof', 'status'], 'words_wolof_status_index');
                $table->index(['francais', 'status'], 'words_francais_status_index');
                $table->index(['anglais', 'status'], 'words_anglais_status_index');
            } else {
                $table->index([DB::raw('wolof(255)'), 'status'], 'words_wolof_status_index');
                $table->index([DB::raw('francais(255)'), 'status'], 'words_francais_status_index');
                $table->index([DB::raw('anglais(255)'), 'status'], 'words_anglais_status_index');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('words', function (Blueprint $table) {
            // Revenir aux string (VARCHAR) si nécessaire
            $table->string('wolof')->change();
            $table->string('francais')->change();
            $table->string('anglais')->change();
        });
    }
};