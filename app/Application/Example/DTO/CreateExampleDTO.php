<?php

namespace App\Application\Example\DTO;

class CreateExampleDTO
{
    public function __construct(
        public readonly int $wordId,
        public readonly string $example,
        public readonly string $language,
        public readonly int $authorId,
    ) {}

    public static function fromArray(array $data, int $authorId): self
    {
        return new self(
            wordId: $data['word_id'],
            example: $data['example'],
            language: $data['language'],
            authorId: $authorId,
        );
    }
}
