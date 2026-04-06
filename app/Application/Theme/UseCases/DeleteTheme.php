<?php

namespace App\Application\Theme\UseCases;

use App\Domain\Theme\Entities\Theme;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;

class DeleteTheme
{
    public function __construct(
        private readonly ThemeRepositoryInterface $themeRepository,
    ) {}

    public function execute(Theme $theme): bool
    {
        return $this->themeRepository->delete($theme);
    }
}
