<?php

namespace Database\Seeders;

use App\Domain\Theme\Entities\Theme;
use App\Domain\Word\Entities\Word;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class ListUnmatchedImages extends Seeder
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

        $this->command->info('Recherche des images sans mot correspondant...');
        $this->command->newLine();
        
        $unmatchedImages = [];
        $totalImages = 0;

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
            
            // Parcourir toutes les images du dossier
            $imageFiles = File::files($themeDir);
            
            foreach ($imageFiles as $imageFile) {
                $fileName = $imageFile->getFilenameWithoutExtension();
                $extension = $imageFile->getExtension();
                
                // Ignorer les fichiers système
                if (str_starts_with($fileName, '.')) {
                    continue;
                }

                $totalImages++;
                
                // Normaliser le nom de fichier
                $normalizedFileName = str_replace(['_', '-'], '', $fileName);
                
                // Chercher le mot correspondant
                $word = Word::where('wolof', $fileName)
                    ->where('theme_id', $theme?->id)
                    ->first();

                if (!$word) {
                    $word = Word::whereRaw('REPLACE(REPLACE(wolof, "_", ""), "-", "") = ?', [$normalizedFileName])
                        ->where('theme_id', $theme?->id)
                        ->first();
                }

                if (!$word) {
                    $word = Word::where('wolof', $fileName)->first();
                }

                if (!$word) {
                    $word = Word::whereRaw('REPLACE(REPLACE(wolof, "_", ""), "-", "") = ?', [$normalizedFileName])
                        ->first();
                }

                // Si toujours pas trouvé, chercher par similarité (LIKE)
                if (!$word) {
                    $word = Word::where('wolof', 'LIKE', "%{$fileName}%")
                        ->orWhere('wolof', 'LIKE', "%{$normalizedFileName}%")
                        ->first();
                }

                if (!$word) {
                    $unmatchedImages[] = [
                        'theme' => $themeName,
                        'file' => $imageFile->getFilename(),
                        'wolof' => $fileName,
                    ];
                }
            }
        }

        // Afficher les résultats
        $this->command->info("Total d'images: {$totalImages}");
        $this->command->info("Images sans mot correspondant: " . count($unmatchedImages));
        $this->command->newLine();
        
        if (count($unmatchedImages) > 0) {
            $this->command->warn("Liste des images sans mot correspondant:");
            $this->command->newLine();
            
            // Grouper par thème
            $grouped = collect($unmatchedImages)->groupBy('theme');
            
            foreach ($grouped as $theme => $images) {
                $this->command->info("📁 Thème: {$theme} (" . count($images) . " images)");
                foreach ($images as $image) {
                    $this->command->line("   - {$image['file']} (recherche: '{$image['wolof']}')");
                }
                $this->command->newLine();
            }
            
            // Sauvegarder dans un fichier
            $outputFile = storage_path('app/unmatched_images.txt');
            $content = "Images sans mot correspondant\n";
            $content .= "============================\n\n";
            foreach ($grouped as $theme => $images) {
                $content .= "Thème: {$theme}\n";
                foreach ($images as $image) {
                    $content .= "  - {$image['file']}\n";
                }
                $content .= "\n";
            }
            File::put($outputFile, $content);
            $this->command->info("Liste sauvegardée dans: {$outputFile}");
        } else {
            $this->command->info("✅ Toutes les images ont un mot correspondant!");
        }
    }
}
