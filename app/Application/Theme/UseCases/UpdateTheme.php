<?php

namespace App\Application\Theme\UseCases;

use App\Domain\Theme\Entities\Theme;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;

class UpdateTheme
{
    public function __construct(
        private readonly ThemeRepositoryInterface $themeRepository,
    ) {}

    public function execute(Theme $theme, array $data): Theme
    {
        return $this->themeRepository->update($theme, $data);
    }
}
