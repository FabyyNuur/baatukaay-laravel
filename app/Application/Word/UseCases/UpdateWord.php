<?php

namespace App\Application\Word\UseCases;

use App\Application\Word\DTO\UpdateWordDTO;
use App\Domain\Word\Entities\Word;
use App\Domain\Word\Repositories\WordRepositoryInterface;

class UpdateWord
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
    ) {}

    public function execute(Word $word, UpdateWordDTO $dto): Word
    {
        $word = $this->wordRepository->update($word, $dto->toArray());

        // Mettre à jour les variantes si le champ est explicitement fourni
        if ($dto->variants !== null) {
            // Supprimer les anciennes variantes (autorise la remise à zéro)
            $word->variants()->delete();

            // Créer les nouvelles variantes
            foreach ($dto->variants as $variant) {
                $trimmed = trim($variant);
                if (!empty($trimmed) && $trimmed !== $word->wolof) {
                    $word->variants()->create([
                        'variant' => $trimmed,
                    ]);
                }
            }
        }

        return $word;
    }
}
