<?php

namespace App\Application\Word\UseCases;

use App\Domain\Word\Entities\Word;
use App\Domain\Word\Repositories\WordRepositoryInterface;

class DeleteWord
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
    ) {}

    public function execute(Word $word): bool
    {
        return $this->wordRepository->delete($word);
    }
}
