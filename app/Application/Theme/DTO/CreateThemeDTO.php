<?php

namespace App\Application\Theme\DTO;

class CreateThemeDTO
{
    public function __construct(
        public readonly string $name,
        public readonly ?string $imagePath = null,
        public readonly ?int $order = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            name: $data['name'],
            imagePath: $data['image_path'] ?? null,
            order: $data['order'] ?? null,
        );
    }

    public function toArray(): array
    {
        return array_filter([
            'name' => $this->name,
            'image_path' => $this->imagePath,
            'order' => $this->order,
        ], fn($value) => $value !== null);
    }
}
