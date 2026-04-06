<?php

namespace App\Domain\WordImage\Entities;

use App\Domain\Word\Entities\Word;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WordImage extends Model
{
    use HasFactory;

    protected $fillable = [
        'word_id',
        'image_path',
    ];

    public function word(): BelongsTo
    {
        return $this->belongsTo(Word::class);
    }
}
