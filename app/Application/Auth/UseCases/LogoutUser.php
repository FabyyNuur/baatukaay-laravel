<?php

namespace App\Application\Auth\UseCases;

use App\Domain\User\Entities\User;

class LogoutUser
{
    public function execute(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}
