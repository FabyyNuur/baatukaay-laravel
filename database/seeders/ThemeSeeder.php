<?php

namespace Database\Seeders;

use App\Domain\Theme\Entities\Theme;
use Illuminate\Database\Seeder;

class ThemeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $themes = [
            ['name' => 'Aléatoire', 'slug' => 'random', 'order' => 0],
            ['name' => 'Corps', 'slug' => 'body', 'order' => 1],
            ['name' => 'Ville', 'slug' => 'city', 'order' => 2],
            ['name' => 'Climat', 'slug' => 'climate', 'order' => 3],
            ['name' => 'Vêtements', 'slug' => 'clothes', 'order' => 4],
            ['name' => 'Couleur', 'slug' => 'color', 'order' => 5],
            ['name' => 'Jour', 'slug' => 'day', 'order' => 6],
            ['name' => 'Fruit', 'slug' => 'fruit', 'order' => 7],
            ['name' => 'Santé', 'slug' => 'health', 'order' => 8],
            ['name' => 'Maison', 'slug' => 'house', 'order' => 9],
            ['name' => 'Insecte', 'slug' => 'insect', 'order' => 10],
            ['name' => 'Nature', 'slug' => 'nature', 'order' => 11],
            ['name' => 'Sport', 'slug' => 'sport', 'order' => 12],
            ['name' => 'Transport', 'slug' => 'transport', 'order' => 13],
            ['name' => 'Légume', 'slug' => 'vegetables', 'order' => 14],
            ['name' => 'Animal Sauvage', 'slug' => 'wild_animal', 'order' => 15],
            ['name' => 'Animal', 'slug' => 'animal', 'order' => 16],
            ['name' => 'Oiseau', 'slug' => 'bird', 'order' => 17],
            ['name' => 'Poisson', 'slug' => 'fish', 'order' => 18],
        ];

        foreach ($themes as $theme) {
            Theme::firstOrCreate(
                ['slug' => $theme['slug']],
                $theme
            );
        }
    }
}