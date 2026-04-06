<?php

namespace App\Infrastructure\Persistence\Eloquent;

use App\Domain\Word\Entities\Word;
use App\Domain\Word\Repositories\WordRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class WordRepository implements WordRepositoryInterface
{
    public function findById(int $id): ?Word
    {
        return Word::find($id);
    }

    public function findBySlug(string $slug): ?Word
    {
        return Word::where('slug', $slug)->first();
    }

    public function create(array $data): Word
    {
        return Word::create($data);
    }

    public function update(Word $word, array $data): Word
    {
        $word->update($data);
        return $word->fresh();
    }

    public function delete(Word $word): bool
    {
        return $word->delete();
    }

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->buildQuery($filters)->paginate($perPage)->withQueryString();
    }

    public function paginateApproved(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->buildQuery($filters)->approved()->paginate($perPage)->withQueryString();
    }

    public function paginatePending(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->buildQuery($filters)->pending()->paginate($perPage)->withQueryString();
    }

    private function buildQuery(array $filters = [])
    {
        $query = Word::query()->with(['author', 'theme', 'images', 'variants', 'examples' => fn($q) => $q->approved()]);

        if (!empty($filters['q'])) {
            $query->search($filters['q'], $filters['searchField'] ?? 'all');
        }

        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['theme_id'])) {
            $query->where('theme_id', $filters['theme_id']);
        }

        if (!empty($filters['author_id'])) {
            $query->where('author_id', $filters['author_id']);
        }

        $orderBy = $filters['orderBy'] ?? 'created_at';
        $orderDir = $filters['orderDir'] ?? 'desc';

        return $query->orderBy($orderBy, $orderDir);
    }
}