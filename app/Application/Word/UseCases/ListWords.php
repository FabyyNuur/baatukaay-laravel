<?php

namespace App\Application\Word\UseCases;

use App\Domain\Word\Repositories\WordRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ListWords
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
    ) {}

    public function execute(array $filters = [], int $perPage = 15, bool $onlyApproved = true): LengthAwarePaginator
    {
        if ($onlyApproved) {
            return $this->wordRepository->paginateApproved($filters, $perPage);
        }

        return $this->wordRepository->paginate($filters, $perPage);
    }
}
