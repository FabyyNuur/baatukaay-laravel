<?php

namespace App\Domain\Theme\Repositories;

use App\Domain\Theme\Entities\Theme;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

interface ThemeRepositoryInterface
{
    public function findById(int $id): ?Theme;

    public function findBySlug(string $slug): ?Theme;

    public function all(): Collection;

    public function allOrdered(): Collection;

    public function create(array $data): Theme;

    public function update(Theme $theme, array $data): Theme;

    public function delete(Theme $theme): bool;

    public function paginate(int $perPage = 20): LengthAwarePaginator;
}
