<?php

namespace App\Application\Example\UseCases;

use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;

class UpdateExample
{
    public function __construct(
        private readonly ExampleRepositoryInterface $exampleRepository,
    ) {}

    public function execute(Example $example, array $data): Example
    {
        return $this->exampleRepository->update($example, $data);
    }
}
