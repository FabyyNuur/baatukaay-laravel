<?php

namespace App\Domain\Example\Entities;

use App\Domain\Example\Enums\ExampleLanguage;
use App\Domain\Word\Enums\WordStatus;
use App\Domain\Word\Entities\Word;
use App\Domain\User\Entities\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Example extends Model
{
    use HasFactory;

    protected $fillable = [
        'word_id',
        'author_id',
        'example',
        'language',
        'status',
    ];

    protected $casts = [
        'language' => ExampleLanguage::class,
        'status' => WordStatus::class,
    ];

    public function word(): BelongsTo
    {
        return $this->belongsTo(Word::class);
    }

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function scopeApproved($query)
    {
        return $query->where('status', WordStatus::APPROVED);
    }

    public function scopePending($query)
    {
        return $query->where('status', WordStatus::PENDING);
    }

    public function scopeByLanguage($query, ExampleLanguage $language)
    {
        return $query->where('language', $language);
    }

    public function isApproved(): bool
    {
        return $this->status === WordStatus::APPROVED;
    }

    public function isPending(): bool
    {
        return $this->status === WordStatus::PENDING;
    }
}
