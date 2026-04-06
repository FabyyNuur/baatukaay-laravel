<?php

namespace App\Interfaces\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreWordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'wolof' => 'required|string|max:255',
            'francais' => 'required|string|max:255',
            'anglais' => 'required|string|max:255',
            'variants' => 'nullable|array|max:3',
            'variants.*' => 'string|max:255|distinct',
            'theme_id' => 'nullable|integer|exists:themes,id',
            'status' => 'sometimes|in:pending,approved,rejected',
        ];
    }

    public function messages(): array
    {
        return [
            'wolof.required' => 'Le mot en wolof est requis.',
            'francais.required' => 'La traduction française est requise.',
            'anglais.required' => 'La traduction anglaise est requise.',
        ];
    }
}
