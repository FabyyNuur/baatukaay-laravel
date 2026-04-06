<?php

namespace App\Application\WordReport\UseCases;

use App\Domain\User\Entities\User;
use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordReport\Enums\ReportStatus;
use App\Domain\WordReport\Repositories\WordReportRepositoryInterface;

class ReviewWordReport
{
    public function __construct(
        private readonly WordReportRepositoryInterface $reportRepository,
    ) {}

    public function execute(WordReport $report, User $reviewer, string $status): WordReport
    {
        $report->markAsReviewed($reviewer);
        $report->status = ReportStatus::from($status);
        $report->save();

        return $report;
    }
}
