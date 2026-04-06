<?php

namespace App\Application\Word\DTO;

class UpdateWordDTO
{
    public function __construct(
        public readonly ?string $wolof = null,
        public readonly ?string $francais = null,
        public readonly ?string $anglais = null,
        public readonly ?int $themeId = null,
        public readonly ?string $status = null,
        public readonly ?array $variants = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            wolof: $data['wolof'] ?? null,
            francais: $data['francais'] ?? null,
            anglais: $data['anglais'] ?? null,
            themeId: $data['theme_id'] ?? null,
            status: $data['status'] ?? null,
            variants: array_key_exists('variants', $data)
                ? array_values(array_filter($data['variants'] ?? [], fn($v) => is_string($v) && trim($v) !== ''))
                : null,
        );
    }

    public function toArray(): array
    {
        return array_filter([
            'wolof' => $this->wolof,
            'francais' => $this->francais,
            'anglais' => $this->anglais,
            'theme_id' => $this->themeId,
            'status' => $this->status,
        ], fn($value) => $value !== null);
    }
}
