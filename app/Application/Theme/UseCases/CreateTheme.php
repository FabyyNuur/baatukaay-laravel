<?php

namespace App\Application\Theme\UseCases;

use App\Application\Theme\DTO\CreateThemeDTO;
use App\Domain\Theme\Entities\Theme;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;

class CreateTheme
{
    public function __construct(
        private readonly ThemeRepositoryInterface $themeRepository,
    ) {}

    public function execute(CreateThemeDTO $dto): Theme
    {
        return $this->themeRepository->create($dto->toArray());
    }
}
