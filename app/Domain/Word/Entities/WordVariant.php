<?php

namespace App\Domain\Word\Entities;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WordVariant extends Model
{
    use HasFactory;

    protected $fillable = [
        'word_id',
        'variant',
    ];

    protected $table = 'word_variants';

    public function word(): BelongsTo
    {
        return $this->belongsTo(Word::class);
    }
}
