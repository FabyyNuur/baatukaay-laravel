<?php

namespace App\Application\Example\UseCases;

use App\Application\Example\DTO\CreateExampleDTO;
use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;
use App\Domain\Word\Enums\WordStatus;

class CreateExample
{
    public function __construct(
        private readonly ExampleRepositoryInterface $exampleRepository,
    ) {}

    public function execute(CreateExampleDTO $dto): Example
    {
        return $this->exampleRepository->create([
            'word_id' => $dto->wordId,
            'example' => $dto->example,
            'language' => $dto->language,
            'author_id' => $dto->authorId,
            'status' => WordStatus::PENDING,
        ]);
    }
}
