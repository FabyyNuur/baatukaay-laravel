<?php

use App\Interfaces\Http\Controllers\AuthController;
use App\Interfaces\Http\Controllers\ExampleController;
use App\Interfaces\Http\Controllers\WordController;
use App\Interfaces\Http\Controllers\WordReportController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // Words
    Route::get('/words', [WordController::class, 'index']);
    Route::post('/words', [WordController::class, 'store']);
    Route::get('/words/{word}', [WordController::class, 'show'])->can('view', 'word');
    Route::put('/words/{word}', [WordController::class, 'update'])->can('update', 'word');
    Route::delete('/words/{word}', [WordController::class, 'destroy'])->can('delete', 'word');
    Route::patch('/words/{word}/approve', [WordController::class, 'approve'])->can('approve', 'word');
    Route::patch('/words/{word}/reject', [WordController::class, 'reject'])->can('reject', 'word');

    // Examples
    Route::get('/examples', [ExampleController::class, 'index']);
    Route::post('/examples', [ExampleController::class, 'store']);
    Route::get('/examples/{example}', [ExampleController::class, 'show'])->can('view', 'example');
    Route::put('/examples/{example}', [ExampleController::class, 'update'])->can('update', 'example');
    Route::delete('/examples/{example}', [ExampleController::class, 'destroy'])->can('delete', 'example');
    Route::patch('/examples/{example}/approve', [ExampleController::class, 'approve'])->can('approve', 'example');

    // Reports
    Route::get('/reports', [WordReportController::class, 'index'])->can('viewAny', \App\Models\WordReport::class);
    Route::post('/reports', [WordReportController::class, 'store']);
    Route::get('/reports/{wordReport}', [WordReportController::class, 'show'])->can('view', 'wordReport');
    Route::delete('/reports/{wordReport}', [WordReportController::class, 'destroy'])->can('delete', 'wordReport');
    Route::patch('/reports/{wordReport}/review', [WordReportController::class, 'review'])->can('review', 'wordReport');
});