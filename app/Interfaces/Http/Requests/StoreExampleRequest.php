<?php

namespace App\Interfaces\Http\Requests;

use App\Domain\Example\Enums\ExampleLanguage;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreExampleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'word_id' => 'required|exists:words,id',
            'example' => 'required|string|max:1000',
            'language' => ['required', Rule::enum(ExampleLanguage::class)],
        ];
    }
}
