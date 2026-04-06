<?php

namespace App\Application\WordReport\DTO;

class CreateWordReportDTO
{
    public function __construct(
        public readonly int $wordId,
        public readonly string $report,
        public readonly int $reporterId,
    ) {}

    public static function fromArray(array $data, int $reporterId): self
    {
        return new self(
            wordId: $data['word_id'],
            report: $data['report'],
            reporterId: $reporterId,
        );
    }
}
