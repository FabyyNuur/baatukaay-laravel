<?php

namespace App\Domain\Word\Enums;

enum WordStatus: string
{
    case PENDING = 'pending';
    case APPROVED = 'approved';
    case REJECTED = 'rejected';
}
