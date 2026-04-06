<?php

namespace App\Interfaces\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreWordReportRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'word_id' => 'required|exists:words,id',
            'report' => 'required|string|min:10|max:1000',
        ];
    }

    public function messages(): array
    {
        return [
            'report.required' => 'Le rapport est requis.',
            'report.min' => 'Le rapport doit contenir au moins 10 caractères.',
            'report.max' => 'Le rapport ne peut pas dépasser 1000 caractères.',
        ];
    }
}
