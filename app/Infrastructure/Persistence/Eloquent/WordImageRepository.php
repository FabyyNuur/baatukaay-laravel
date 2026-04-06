<?php

namespace App\Infrastructure\Persistence\Eloquent;

use App\Domain\WordImage\Entities\WordImage;
use App\Domain\WordImage\Repositories\WordImageRepositoryInterface;

class WordImageRepository implements WordImageRepositoryInterface
{
    public function findById(int $id): ?WordImage
    {
        return WordImage::find($id);
    }

    public function create(array $data): WordImage
    {
        return WordImage::create($data);
    }

    public function delete(WordImage $wordImage): bool
    {
        return $wordImage->delete();
    }
}
