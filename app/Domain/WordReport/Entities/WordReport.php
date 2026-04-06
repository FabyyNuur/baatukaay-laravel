<?php

namespace App\Domain\WordReport\Entities;

use App\Domain\WordReport\Enums\ReportStatus;
use App\Domain\Word\Entities\Word;
use App\Domain\User\Entities\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WordReport extends Model
{
    use HasFactory;

    protected $fillable = [
        'word_id',
        'reporter_id',
        'report',
        'status',
        'reviewed_by',
        'reviewed_at',
    ];

    protected $casts = [
        'status' => ReportStatus::class,
        'reviewed_at' => 'datetime',
    ];

    public function word(): BelongsTo
    {
        return $this->belongsTo(Word::class);
    }

    public function reporter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reporter_id');
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function scopePending($query)
    {
        return $query->where('status', ReportStatus::PENDING);
    }

    public function scopeReviewed($query)
    {
        return $query->where('status', ReportStatus::REVIEWED);
    }

    public function scopeResolved($query)
    {
        return $query->where('status', ReportStatus::RESOLVED);
    }

    public function isPending(): bool
    {
        return $this->status === ReportStatus::PENDING;
    }

    public function markAsReviewed(User $reviewer): void
    {
        $this->reviewed_by = $reviewer->id;
        $this->reviewed_at = now();
    }
}
