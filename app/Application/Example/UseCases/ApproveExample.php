<?php

namespace App\Application\Example\UseCases;

use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;
use App\Domain\Word\Enums\WordStatus;

class ApproveExample
{
    public function __construct(
        private readonly ExampleRepositoryInterface $exampleRepository,
    ) {}

    public function execute(Example $example): Example
    {
        return $this->exampleRepository->update($example, [
            'status' => WordStatus::APPROVED,
        ]);
    }
}
