<?php

namespace App\Interfaces\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateWordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'wolof' => 'sometimes|string|max:255',
            'francais' => 'sometimes|string|max:255',
            'anglais' => 'sometimes|string|max:255',
            'variants' => 'nullable|array|max:3',
            'variants.*' => 'string|max:255|distinct',
            'theme_id' => 'nullable|integer|exists:themes,id',
            'status' => 'sometimes|in:pending,approved,rejected',
        ];
    }
}
