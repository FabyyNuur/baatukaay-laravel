<?php

namespace App\Interfaces\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class WordReportResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'word_id' => $this->word_id,
            'report' => $this->report,
            'status' => $this->status->value,
            'word' => $this->whenLoaded('word', fn() => [
                'id' => $this->word->id,
                'wolof' => $this->word->wolof,
                'francais' => $this->word->francais,
                'slug' => $this->word->slug,
            ]),
            'reporter' => $this->whenLoaded('reporter', fn() => [
                'id' => $this->reporter->id,
                'name' => $this->reporter->name,
                'email' => $this->reporter->email,
            ]),
            'reviewer' => $this->whenLoaded('reviewer', fn() => [
                'id' => $this->reviewer->id,
                'name' => $this->reviewer->name,
            ]),
            'reviewed_at' => $this->reviewed_at,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
