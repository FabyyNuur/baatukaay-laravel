<?php

namespace Database\Seeders;

use App\Domain\Word\Entities\Word;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class WordVariantSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Exécute le seeder - charge les variants du fichier 1-image-1-mot.ts
     */
    public function run(): void
    {
        // Charger les données depuis le fichier JSON converti
        $variantsData = $this->getVariantsFromFile();

        $successCount = 0;
        $failCount = 0;
        $totalVariants = 0;

        foreach ($variantsData as $wolof => $variants) {
            // Chercher le mot dans la base de données
            $word = Word::where('wolof', $wolof)->first();

            if (!$word) {
                echo "  ✗ Mot non trouvé: $wolof\n";
                $failCount++;
                continue;
            }

            // Supprimer les variants existants pour ce mot
            $word->variants()->delete();

            // Insérer les nouveaux variants
            foreach ($variants as $variant) {
                $trimmed = trim($variant);
                
                // Éviter les doublons et les variantes identiques au mot principal
                if (empty($trimmed) || $trimmed === $wolof) {
                    continue;
                }

                try {
                    $word->variants()->create([
                        'variant' => $trimmed,
                    ]);
                    $totalVariants++;
                } catch (\Exception $e) {
                    // Ignorer les doublons silencieusement
                    if (str_contains($e->getMessage(), 'UNIQUE constraint')) {
                        continue;
                    }
                    // Rethrow other exceptions
                    echo "  ✗ Erreur pour variant '$trimmed' du mot '$wolof': " . $e->getMessage() . "\n";
                }
            }

            $successCount++;
        }

        echo "\n✓ Seeder WordVariant terminé!\n";
        echo "  - Mots traités: $successCount\n";
        echo "  - Variants ajoutés: $totalVariants\n";
        echo "  - Mots non trouvés: $failCount\n";
    }

    /**
     * Récupère les variants depuis le fichier TypeScript converti
     */
    private function getVariantsFromFile(): array
    {
        // Lire et parser le fichier TypeScript
        $filePath = base_path('resources/js/utils/1-image-1-mot.ts');
        
        if (!file_exists($filePath)) {
            throw new \Exception("Fichier non trouvé: $filePath");
        }

        $content = file_get_contents($filePath);
        
        // Parser regex pour chaque mot et ses variants
        $wordPattern = '/{\s*wolof:\s*"([^"]+)"[\s\S]*?variants:\s*\[([\s\S]*?)\]/';
        $variantPattern = '/"([^"]+)"/';
        
        $variants = [];
        
        if (preg_match_all($wordPattern, $content, $matches, PREG_SET_ORDER)) {
            foreach ($matches as $match) {
                $wolof = $match[1];
                $variantStr = $match[2];
                
                // Extraire les variantes de cette chaîne
                $wordVariants = [];
                if (preg_match_all($variantPattern, $variantStr, $varMatches)) {
                    $wordVariants = $varMatches[1];
                }
                
                if (!empty($wordVariants)) {
                    $variants[$wolof] = $wordVariants;
                }
            }
        }
        
        return $variants;
    }
}

