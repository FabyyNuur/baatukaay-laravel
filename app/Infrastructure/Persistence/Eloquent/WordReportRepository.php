<?php

namespace App\Infrastructure\Persistence\Eloquent;

use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordReport\Repositories\WordReportRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class WordReportRepository implements WordReportRepositoryInterface
{
    public function findById(int $id): ?WordReport
    {
        return WordReport::find($id);
    }

    public function create(array $data): WordReport
    {
        return WordReport::create($data);
    }

    public function update(WordReport $report, array $data): WordReport
    {
        $report->update($data);
        return $report->fresh();
    }

    public function delete(WordReport $report): bool
    {
        return $report->delete();
    }

    public function paginate(array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        $query = WordReport::query()->with(['word', 'reporter', 'reviewer']);

        if (!empty($filters['word_id'])) {
            $query->where('word_id', $filters['word_id']);
        }

        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['pending'])) {
            $query->pending();
        }

        $orderBy = $filters['orderBy'] ?? 'created_at';
        $orderDir = $filters['orderDir'] ?? 'desc';

        return $query->orderBy($orderBy, $orderDir)->paginate($perPage);
    }
}
