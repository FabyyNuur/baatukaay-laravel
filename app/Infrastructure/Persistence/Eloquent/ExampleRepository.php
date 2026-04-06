<?php

namespace App\Infrastructure\Persistence\Eloquent;

use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ExampleRepository implements ExampleRepositoryInterface
{
    public function findById(int $id): ?Example
    {
        return Example::find($id);
    }

    public function create(array $data): Example
    {
        return Example::create($data);
    }

    public function update(Example $example, array $data): Example
    {
        $example->update($data);
        return $example->fresh();
    }

    public function delete(Example $example): bool
    {
        return $example->delete();
    }

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = Example::query()->with(['word', 'author']);

        if (!empty($filters['word_id'])) {
            $query->where('word_id', $filters['word_id']);
        }

        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['approved'])) {
            $query->approved();
        }

        $orderBy = $filters['orderBy'] ?? 'created_at';
        $orderDir = $filters['orderDir'] ?? 'desc';

        return $query->orderBy($orderBy, $orderDir)->paginate($perPage);
    }
}
