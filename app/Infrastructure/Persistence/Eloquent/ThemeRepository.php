<?php

namespace App\Infrastructure\Persistence\Eloquent;

use App\Domain\Theme\Entities\Theme;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ThemeRepository implements ThemeRepositoryInterface
{
    public function findById(int $id): ?Theme
    {
        return Theme::find($id);
    }

    public function findBySlug(string $slug): ?Theme
    {
        return Theme::where('slug', $slug)->first();
    }

    public function all(): Collection
    {
        return Theme::all();
    }

    public function allOrdered(): Collection
    {
        return Theme::ordered()->get();
    }

    public function create(array $data): Theme
    {
        return Theme::create($data);
    }

    public function update(Theme $theme, array $data): Theme
    {
        $theme->update($data);
        return $theme->fresh();
    }

    public function delete(Theme $theme): bool
    {
        return $theme->delete();
    }

    public function paginate(int $perPage = 20): LengthAwarePaginator
    {
        return Theme::ordered()->withCount('words')->paginate($perPage);
    }
}
