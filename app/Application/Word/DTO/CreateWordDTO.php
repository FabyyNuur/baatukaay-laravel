<?php

namespace App\Application\Word\DTO;

class CreateWordDTO
{
    public function __construct(
        public readonly string $wolof,
        public readonly string $francais,
        public readonly string $anglais,
        public readonly int $authorId,
        public readonly ?int $themeId = null,
        public readonly array $variants = [],
    ) {}

    public static function fromArray(array $data, int $authorId): self
    {
        return new self(
            wolof: $data['wolof'],
            francais: $data['francais'],
            anglais: $data['anglais'],
            authorId: $authorId,
            themeId: $data['theme_id'] ?? null,
            variants: array_filter($data['variants'] ?? []),
        );
    }
}
