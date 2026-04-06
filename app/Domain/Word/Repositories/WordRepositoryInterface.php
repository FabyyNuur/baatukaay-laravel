<?php

namespace App\Domain\Word\Repositories;

use App\Domain\Word\Entities\Word;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface WordRepositoryInterface
{
    public function findById(int $id): ?Word;

    public function findBySlug(string $slug): ?Word;

    public function create(array $data): Word;

    public function update(Word $word, array $data): Word;

    public function delete(Word $word): bool;

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function paginateApproved(array $filters = [], int $perPage = 15): LengthAwarePaginator;

    public function paginatePending(array $filters = [], int $perPage = 15): LengthAwarePaginator;
}
