<?php

namespace App\Domain\Example\Repositories;

use App\Domain\Example\Entities\Example;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface ExampleRepositoryInterface
{
    public function findById(int $id): ?Example;

    public function create(array $data): Example;

    public function update(Example $example, array $data): Example;

    public function delete(Example $example): bool;

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator;
}
