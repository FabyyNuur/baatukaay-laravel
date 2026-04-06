<?php

namespace App\Interfaces\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class WordResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'wolof' => $this->wolof,
            'francais' => $this->francais,
            'anglais' => $this->anglais,
            'slug' => $this->slug,
            'status' => $this->status->value,
            'author' => $this->whenLoaded('author', fn() => [
                'id' => $this->author->id,
                'name' => $this->author->name,
                'email' => $this->author->email,
            ]),
            'theme' => $this->whenLoaded('theme', fn() => [
                'id' => $this->theme->id,
                'name' => $this->theme->name,
                'slug' => $this->theme->slug,
            ]),
            'examples' => $this->whenLoaded('examples', fn() =>
                ExampleResource::collection($this->examples)
            ),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
