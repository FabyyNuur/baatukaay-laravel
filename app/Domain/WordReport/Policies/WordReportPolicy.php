<?php

namespace App\Domain\WordReport\Policies;

use App\Domain\User\Entities\User;
use App\Domain\WordReport\Entities\WordReport;

class WordReportPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isModerator();
    }

    public function view(User $user, WordReport $wordReport): bool
    {
        if ($wordReport->reporter_id === $user->id) return true;
        return $user->isModerator();
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, WordReport $wordReport): bool
    {
        return $user->isModerator();
    }

    public function delete(User $user, WordReport $wordReport): bool
    {
        if ($wordReport->reporter_id === $user->id && $wordReport->isPending()) return true;
        return $user->isModerator();
    }

    public function review(User $user, WordReport $wordReport): bool
    {
        return $user->isModerator();
    }
}
