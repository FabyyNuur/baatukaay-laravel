<?php

namespace App\Domain\User\Entities;

use App\Domain\User\Enums\UserRole;
use App\Domain\Word\Entities\Word;
use App\Domain\Example\Entities\Example;
use App\Domain\WordReport\Entities\WordReport;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'role' => UserRole::class,
        ];
    }

    public function words(): HasMany
    {
        return $this->hasMany(Word::class, 'author_id');
    }

    public function examples(): HasMany
    {
        return $this->hasMany(Example::class, 'author_id');
    }

    public function reports(): HasMany
    {
        return $this->hasMany(WordReport::class, 'reporter_id');
    }

    public function isAdmin(): bool
    {
        return $this->role === UserRole::ADMIN;
    }

    public function isModerator(): bool
    {
        return $this->role === UserRole::MODERATOR || $this->isAdmin();
    }

    public function isUser(): bool
    {
        return $this->role === UserRole::USER;
    }
}