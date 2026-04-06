<?php

namespace App\Application\Example\UseCases;

use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;

class DeleteExample
{
    public function __construct(
        private readonly ExampleRepositoryInterface $exampleRepository,
    ) {}

    public function execute(Example $example): bool
    {
        return $this->exampleRepository->delete($example);
    }
}
