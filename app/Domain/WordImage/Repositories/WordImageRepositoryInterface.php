<?php

namespace App\Domain\WordImage\Repositories;

use App\Domain\WordImage\Entities\WordImage;

interface WordImageRepositoryInterface
{
    public function findById(int $id): ?WordImage;

    public function create(array $data): WordImage;

    public function delete(WordImage $wordImage): bool;
}
