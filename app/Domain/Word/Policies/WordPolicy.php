<?php

namespace App\Domain\Word\Policies;

use App\Domain\User\Entities\User;
use App\Domain\Word\Entities\Word;

class WordPolicy
{
    public function viewAny(?User $user): bool
    {
        return true;
    }

    public function view(?User $user, Word $word): bool
    {
        if ($word->isApproved()) return true;
        if ($user && $word->author_id === $user->id) return true;
        return $user && $user->isModerator();
    }

    public function create(?User $user): bool
    {
        return true;
    }

    public function update(User $user, Word $word): bool
    {
        if ($word->author_id === $user->id && $word->isPending()) return true;
        return $user->isModerator();
    }

    public function delete(User $user, Word $word): bool
    {
        if ($word->author_id === $user->id && $word->isPending()) return true;
        return $user->isModerator();
    }

    public function approve(User $user, Word $word): bool
    {
        return $user->isModerator();
    }

    public function reject(User $user, Word $word): bool
    {
        return $user->isModerator();
    }
}
