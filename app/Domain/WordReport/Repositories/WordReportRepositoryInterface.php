<?php

namespace App\Domain\WordReport\Repositories;

use App\Domain\WordReport\Entities\WordReport;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface WordReportRepositoryInterface
{
    public function findById(int $id): ?WordReport;

    public function create(array $data): WordReport;

    public function update(WordReport $report, array $data): WordReport;

    public function delete(WordReport $report): bool;

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator;
}
