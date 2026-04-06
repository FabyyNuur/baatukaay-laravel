<?php

namespace App\Application\Word\UseCases;

use App\Application\Word\DTO\CreateWordDTO;
use App\Domain\Word\Entities\Word;
use App\Domain\Word\Enums\WordStatus;
use App\Domain\Word\Repositories\WordRepositoryInterface;

class CreateWord
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
    ) {}

    public function execute(CreateWordDTO $dto): Word
    {
        $word = $this->wordRepository->create([
            'wolof' => $dto->wolof,
            'francais' => $dto->francais,
            'anglais' => $dto->anglais,
            'author_id' => $dto->authorId,
            'theme_id' => $dto->themeId,
            'status' => WordStatus::PENDING,
        ]);

        // Créer les variantes si fournies
        if (!empty($dto->variants)) {
            foreach ($dto->variants as $variant) {
                $trimmed = trim($variant);
                if (!empty($trimmed) && $trimmed !== $dto->wolof) {
                    $word->variants()->create([
                        'variant' => $trimmed,
                    ]);
                }
            }
        }

        return $word;
    }
}
