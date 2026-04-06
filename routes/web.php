<?php

use App\Interfaces\Http\Controllers\AdminController;
use App\Interfaces\Http\Controllers\AuthController;
use App\Interfaces\Http\Controllers\ExampleController;
use App\Interfaces\Http\Controllers\GameController;
use App\Interfaces\Http\Controllers\WordController;
use App\Interfaces\Http\Controllers\WordReportController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [WordController::class, 'home'])->name('home');

// Routes publiques pour les mots approuvés
Route::get('/words', [WordController::class, 'index'])->name('words.index');
Route::get('/words/create', [WordController::class, 'create'])->name('words.create');
Route::post('/words', [WordController::class, 'store'])->name('words.store');
Route::get('/words/{word}', [WordController::class, 'show'])->name('words.show');

// Routes d'authentification
Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login')->middleware('guest');

Route::post('/login', [AuthController::class, 'loginWeb'])->name('login.post')->middleware('guest');

// Utilitaire dev: créer et connecter un compte admin de test
Route::post('/admin/test-admin', [AuthController::class, 'createTestAdminWeb'])
    ->name('admin.test-admin')
    ->middleware('guest');

Route::get('/register', function () {
    return Inertia::render('Auth/Register');
})->name('register')->middleware('guest');

Route::post('/register', [AuthController::class, 'registerWeb'])->name('register.post')->middleware('guest');

// Routes nécessitant une authentification
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logoutWeb'])->name('logout')->middleware('auth');

    Route::get('/words/{word}/edit', [WordController::class, 'edit'])->name('words.edit');
    Route::put('/words/{word}', [WordController::class, 'update'])->name('words.update');
    Route::delete('/words/{word}', [WordController::class, 'destroy'])->name('words.destroy');
    
    // Actions de modération (modérateurs uniquement)
    Route::patch('/words/{word}/approve', [WordController::class, 'approve'])->name('words.approve');
    Route::patch('/words/{word}/reject', [WordController::class, 'reject'])->name('words.reject');
    
    // Examples
    Route::post('/words/{word}/examples', [ExampleController::class, 'store'])->name('examples.store');
    
    // Reports
    Route::post('/words/{word}/reports', [WordReportController::class, 'store'])->name('reports.store');
});

// Routes des jeux (publiques)
Route::prefix('games')->name('games.')->group(function () {
    Route::get('/', [GameController::class, 'index'])->name('index');
    Route::get('/themes', [GameController::class, 'themes'])->name('themes');
    Route::get('/random-word', fn() => redirect()->route('games.one-image-one-word', ['theme' => 'random']))->name('random-word');
    Route::get('/counting', [GameController::class, 'countingMenu'])->name('counting');
        Route::get('/counting/{lesson}', [GameController::class, 'countingLesson'])
            ->whereNumber('lesson')
            ->name('counting.lesson');
    Route::get('/counting/play', [GameController::class, 'count'])->name('counting.play');
    Route::get('/one-image-one-word/{theme?}', [GameController::class, 'oneImageOneWord'])->name('one-image-one-word');
    Route::get('/random-image', [GameController::class, 'randomImage'])->name('random-image');
    Route::get('/count', [GameController::class, 'count'])->name('count');
    
    // APIs pour les jeux
    Route::get('/api/number-to-words', [GameController::class, 'getNumberInWords'])->name('api.number-to-words');
    Route::get('/api/random-word-image', [GameController::class, 'getRandomWordWithImage'])->name('api.random-word-image');
});

// Routes admin (protégées par AdminController)
Route::prefix('admin')->name('admin.')->middleware('auth')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Thèmes
    Route::get('/themes', [AdminController::class, 'themesIndex'])->name('themes.index');
    Route::get('/themes/create', [AdminController::class, 'themesCreate'])->name('themes.create');
    Route::post('/themes', [AdminController::class, 'themesStore'])->name('themes.store');
    Route::get('/themes/{theme}/edit', [AdminController::class, 'themesEdit'])->name('themes.edit');
    Route::put('/themes/{theme}', [AdminController::class, 'themesUpdate'])->name('themes.update');
    Route::delete('/themes/{theme}', [AdminController::class, 'themesDestroy'])->name('themes.destroy');
    
    // Mots
    Route::get('/words', [AdminController::class, 'wordsIndex'])->name('words.index');
    Route::get('/words/create', [AdminController::class, 'wordsCreate'])->name('words.create');
    Route::post('/words', [AdminController::class, 'wordsStore'])->name('words.store');
    Route::put('/words/{word}', [AdminController::class, 'wordsUpdate'])->name('words.update');
    Route::patch('/words/{word}/approve', [AdminController::class, 'wordsApprove'])->name('words.approve');
    Route::patch('/words/{word}/reject', [AdminController::class, 'wordsReject'])->name('words.reject');
    Route::delete('/words/{word}', [AdminController::class, 'wordsDestroy'])->name('words.destroy');
    
    // Utilisateurs
    Route::get('/users', [AdminController::class, 'usersIndex'])->name('users.index');
    Route::get('/users/create', [AdminController::class, 'usersCreate'])->name('users.create');
    Route::post('/users', [AdminController::class, 'usersStore'])->name('users.store');
    Route::get('/users/{user}/edit', [AdminController::class, 'usersEdit'])->name('users.edit');
    Route::put('/users/{user}', [AdminController::class, 'usersUpdate'])->name('users.update');
    Route::delete('/users/{user}', [AdminController::class, 'usersDestroy'])->name('users.destroy');
    
    // Suggestions
    Route::get('/suggestions', [AdminController::class, 'suggestionsIndex'])->name('suggestions.index');
    Route::patch('/suggestions/{word}/approve', [AdminController::class, 'suggestionsApprove'])->name('suggestions.approve');
    Route::patch('/suggestions/{word}/reject', [AdminController::class, 'suggestionsReject'])->name('suggestions.reject');
});