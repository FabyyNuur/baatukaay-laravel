<?php

namespace App\Application\Word\UseCases;

use App\Domain\Word\Entities\Word;
use App\Domain\Word\Enums\WordStatus;
use App\Domain\Word\Repositories\WordRepositoryInterface;

class ApproveWord
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
    ) {}

    public function execute(Word $word): Word
    {
        return $this->wordRepository->update($word, [
            'status' => WordStatus::APPROVED,
        ]);
    }
}
