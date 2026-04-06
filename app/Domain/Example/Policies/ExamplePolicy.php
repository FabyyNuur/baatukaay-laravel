<?php

namespace App\Domain\Example\Policies;

use App\Domain\Example\Entities\Example;
use App\Domain\User\Entities\User;

class ExamplePolicy
{
    public function viewAny(?User $user): bool
    {
        return true;
    }

    public function view(?User $user, Example $example): bool
    {
        if ($example->isApproved()) return true;
        if ($user && $example->author_id === $user->id) return true;
        return $user && $user->isModerator();
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Example $example): bool
    {
        if ($example->author_id === $user->id && $example->isPending()) return true;
        return $user->isModerator();
    }

    public function delete(User $user, Example $example): bool
    {
        if ($example->author_id === $user->id && $example->isPending()) return true;
        return $user->isModerator();
    }

    public function approve(User $user, Example $example): bool
    {
        return $user->isModerator();
    }
}
