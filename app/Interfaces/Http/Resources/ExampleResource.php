<?php

namespace App\Interfaces\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ExampleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'word_id' => $this->word_id,
            'example' => $this->example,
            'language' => $this->language->value,
            'status' => $this->status->value,
            'word' => $this->whenLoaded('word', fn() => [
                'id' => $this->word->id,
                'wolof' => $this->word->wolof,
                'slug' => $this->word->slug,
            ]),
            'author' => $this->whenLoaded('author', fn() => [
                'id' => $this->author->id,
                'name' => $this->author->name,
            ]),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
