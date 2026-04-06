<?php

namespace App\Application\WordReport\UseCases;

use App\Application\WordReport\DTO\CreateWordReportDTO;
use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordReport\Enums\ReportStatus;
use App\Domain\WordReport\Repositories\WordReportRepositoryInterface;

class CreateWordReport
{
    public function __construct(
        private readonly WordReportRepositoryInterface $reportRepository,
    ) {}

    public function execute(CreateWordReportDTO $dto): WordReport
    {
        return $this->reportRepository->create([
            'word_id' => $dto->wordId,
            'report' => $dto->report,
            'reporter_id' => $dto->reporterId,
            'status' => ReportStatus::PENDING,
        ]);
    }
}
