<?php

namespace Database\Seeders;

use App\Domain\Theme\Entities\Theme;
use App\Domain\Word\Entities\Word;
use App\Domain\WordImage\Entities\WordImage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class WordImageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $imagesPath = storage_path('app/public/images');
        
        if (!File::exists($imagesPath)) {
            $this->command->error("Le dossier images n'existe pas : {$imagesPath}");
            return;
        }

        $this->command->info('Importation des images...');
        
        $imported = 0;
        $skipped = 0;
        $notFound = 0;

        // Parcourir tous les dossiers de thèmes
        $themeDirs = File::directories($imagesPath);
        
        foreach ($themeDirs as $themeDir) {
            $themeName = basename($themeDir);
            
            // Trouver le thème correspondant
            $theme = Theme::where('slug', Str::slug($themeName))->first();
            
            // Si pas trouvé, essayer avec des variations (wild_animal -> animal)
            if (!$theme && $themeName === 'wild_animal') {
                $theme = Theme::where('slug', 'animal')->first();
            }
            
            if (!$theme) {
                $this->command->warn("Thème non trouvé : {$themeName}");
                continue;
            }

            $this->command->info("Traitement du thème : {$themeName}");

            // Parcourir toutes les images du dossier
            $imageFiles = File::files($themeDir);
            
            foreach ($imageFiles as $imageFile) {
                $fileName = $imageFile->getFilenameWithoutExtension();
                $extension = $imageFile->getExtension();
                
                // Ignorer les fichiers système
                if (str_starts_with($fileName, '.')) {
                    continue;
                }

                // Normaliser le nom de fichier (enlever underscores, tirets, etc.)
                $normalizedFileName = str_replace(['_', '-'], '', $fileName);
                
                // Chercher le mot correspondant par nom wolof (exact)
                $word = Word::where('wolof', $fileName)
                    ->where('theme_id', $theme->id)
                    ->first();

                // Si pas trouvé, chercher avec le nom normalisé
                if (!$word) {
                    $word = Word::whereRaw('REPLACE(REPLACE(wolof, "_", ""), "-", "") = ?', [$normalizedFileName])
                        ->where('theme_id', $theme->id)
                        ->first();
                }

                // Si pas trouvé avec le thème, chercher sans le thème (exact)
                if (!$word) {
                    $word = Word::where('wolof', $fileName)->first();
                }

                // Si pas trouvé, chercher sans le thème (normalisé)
                if (!$word) {
                    $word = Word::whereRaw('REPLACE(REPLACE(wolof, "_", ""), "-", "") = ?', [$normalizedFileName])
                        ->first();
                }

                if (!$word) {
                    $notFound++;
                    $this->command->warn("  Mot non trouvé pour l'image : {$fileName}.{$extension}");
                    continue;
                }

                // Vérifier si l'image existe déjà
                $existingImage = WordImage::where('word_id', $word->id)
                    ->where('image_path', "images/{$themeName}/{$imageFile->getFilename()}")
                    ->first();

                if ($existingImage) {
                    $skipped++;
                    continue;
                }

                // Créer l'entrée dans word_images
                WordImage::create([
                    'word_id' => $word->id,
                    'image_path' => "images/{$themeName}/{$imageFile->getFilename()}",
                    'variants' => null, // Peut être rempli plus tard si nécessaire
                ]);

                $imported++;
            }
        }

        $this->command->newLine();
        $this->command->info("Importation terminée:");
        $this->command->info("  - {$imported} images importées");
        $this->command->info("  - {$skipped} images déjà existantes (ignorées)");
        $this->command->warn("  - {$notFound} images sans mot correspondant");
    }
}