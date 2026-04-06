<?php

namespace App\Domain\Word\Entities;

use App\Domain\Word\Enums\WordStatus;
use App\Domain\User\Entities\User;
use App\Domain\Theme\Entities\Theme;
use App\Domain\Example\Entities\Example;
use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordImage\Entities\WordImage;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class Word extends Model
{
    use HasFactory;

    protected $fillable = [
        'author_id',
        'theme_id',
        'wolof',
        'francais',
        'anglais',
        'distractors',
        'slug',
        'status',
    ];

    protected $casts = [
        'status' => WordStatus::class,
        'distractors' => 'array',
    ];

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    public function theme(): BelongsTo
    {
        return $this->belongsTo(Theme::class);
    }

    public function examples(): HasMany
    {
        return $this->hasMany(Example::class);
    }

    public function reports(): HasMany
    {
        return $this->hasMany(WordReport::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(WordImage::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(WordVariant::class);
    }

    public function scopeApproved($query)
    {
        return $query->where('status', WordStatus::APPROVED);
    }

    public function scopePending($query)
    {
        return $query->where('status', WordStatus::PENDING);
    }

    public function scopeRejected($query)
    {
        return $query->where('status', WordStatus::REJECTED);
    }

    public function scopeSearch($query, string $term, string $field = 'all')
    {
        $normalizedTerm = (string) Str::of($term)->lower()->ascii();
        $like = "%{$normalizedTerm}%";

        $accentMap = [
            'à' => 'a',
            'á' => 'a',
            'â' => 'a',
            'ä' => 'a',
            'ã' => 'a',
            'å' => 'a',
            'æ' => 'ae',
            'ç' => 'c',
            'è' => 'e',
            'é' => 'e',
            'ê' => 'e',
            'ë' => 'e',
            'ì' => 'i',
            'í' => 'i',
            'î' => 'i',
            'ï' => 'i',
            'ñ' => 'n',
            'ò' => 'o',
            'ó' => 'o',
            'ô' => 'o',
            'ö' => 'o',
            'õ' => 'o',
            'œ' => 'oe',
            'ù' => 'u',
            'ú' => 'u',
            'û' => 'u',
            'ü' => 'u',
            'ý' => 'y',
            'ÿ' => 'y',
        ];

        $normalizedSql = function (string $column) use ($accentMap): string {
            $expr = "lower(coalesce({$column}, ''))";

            foreach ($accentMap as $from => $to) {
                $expr = "replace({$expr}, '{$from}', '{$to}')";
            }

            return $expr;
        };

        $columns = match ($field) {
            'wolof' => ['wolof'],
            'francais' => ['francais', 'wolof'],
            'anglais' => ['anglais', 'wolof'],
            default => ['wolof', 'francais', 'anglais'],
        };

        return $query->where(function ($q) use ($like, $normalizedSql, $columns) {
            foreach ($columns as $index => $column) {
                $method = $index === 0 ? 'whereRaw' : 'orWhereRaw';
                $q->{$method}($normalizedSql($column) . ' like ?', [$like]);
            }
        });
    }

    public function isApproved(): bool
    {
        return $this->status === WordStatus::APPROVED;
    }

    public function isPending(): bool
    {
        return $this->status === WordStatus::PENDING;
    }

    public function isRejected(): bool
    {
        return $this->status === WordStatus::REJECTED;
    }

    protected static function booted(): void
    {
        static::creating(function ($word) {
            if (empty($word->slug)) {
                $word->slug = Str::slug($word->wolof) . '-' . Str::random(6);
            }
        });
    }

    public function resolveRouteBinding($value, $field = null)
    {
        $query = $this->newQuery();

        if ($field !== null) {
            return $query->where($field, $value)->firstOrFail();
        }

        if (is_numeric($value)) {
            $word = $query->whereKey($value)->first();
            if ($word) {
                return $word;
            }
        }

        $word = $this->newQuery()->where('slug', $value)->first();
        if ($word) {
            return $word;
        }

        throw (new ModelNotFoundException())->setModel(static::class, [$value]);
    }
}
