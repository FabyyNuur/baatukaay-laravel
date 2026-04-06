<?php

namespace Database\Seeders;

use App\Domain\Word\Enums\WordStatus;
use App\Domain\Example\Entities\Example;
use App\Domain\Theme\Entities\Theme;
use App\Domain\User\Entities\User;
use App\Domain\Word\Entities\Word;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class WordSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $jsonPath = base_path('database/seeders/mots_v1.json');
        
        if (!file_exists($jsonPath)) {
            $this->command->warn('Fichier mots_v1.json non trouvé. Copiez-le dans database/seeders/');
            return;
        }

        $wordsData = json_decode(file_get_contents($jsonPath), true);

        if (!$wordsData) {
            $this->command->error('Erreur lors du décodage du JSON');
            return;
        }

        // Créer un utilisateur par défaut si nécessaire
        $defaultUser = User::firstOrCreate(
            ['email' => 'admin@baatukaay.com'],
            [
                'name' => 'Admin Baatukaay',
                'password' => bcrypt('password'),
                'role' => \App\Domain\User\Enums\UserRole::ADMIN,
            ]
        );

        $this->command->info('Importation de ' . count($wordsData) . ' mots...');
        $bar = $this->command->getOutput()->createProgressBar(count($wordsData));
        $bar->start();

        $imported = 0;
        $skipped = 0;

        foreach ($wordsData as $wordData) {
            try {
                // Vérifier si le mot existe déjà
                $existingWord = Word::where('wolof', $wordData['wolof'] ?? '')
                    ->where('francais', $wordData['francais'] ?? '')
                    ->first();

                if ($existingWord) {
                    $skipped++;
                    $bar->advance();
                    continue;
                }

                // Créer le mot
                $word = Word::create([
                    'author_id' => $defaultUser->id,
                    'wolof' => $wordData['wolof'] ?? '',
                    'francais' => $wordData['francais'] ?? '',
                    'anglais' => $wordData['anglais'] ?? '',
                    'slug' => Str::slug($wordData['wolof'] ?? '') . '-' . Str::random(6),
                    'status' => ($wordData['is_approved'] ?? '0') === '1' 
                        ? WordStatus::APPROVED 
                        : WordStatus::PENDING,
                ]);

                // Importer les exemples si disponibles
                if (!empty($wordData['exemples'])) {
                    $exemples = json_decode($wordData['exemples'], true);
                    if (is_array($exemples)) {
                        foreach ($exemples as $exempleData) {
                            if (!empty($exempleData['example'])) {
                                Example::create([
                                    'word_id' => $word->id,
                                    'author_id' => $defaultUser->id,
                                    'example' => $exempleData['example'],
                                    'language' => \App\Domain\Example\Enums\ExampleLanguage::WOLOF,
                                    'status' => WordStatus::APPROVED,
                                ]);
                            }
                        }
                    }
                }

                $imported++;
            } catch (\Exception $e) {
                $this->command->error("\nErreur pour le mot: " . ($wordData['wolof'] ?? 'inconnu') . " - " . $e->getMessage());
                $skipped++;
            }

            $bar->advance();
        }

        $bar->finish();
        $this->command->newLine();
        $this->command->info("Importation terminée: {$imported} mots importés, {$skipped} ignorés.");
    }
}