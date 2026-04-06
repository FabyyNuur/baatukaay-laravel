<?php

namespace App\Interfaces\Http\Controllers;

use App\Domain\Theme\Repositories\ThemeRepositoryInterface;
use App\Domain\Word\Entities\Word;
use App\Support\Helpers\PriceToWords;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GameController extends Controller
{
    public function __construct(
        private readonly ThemeRepositoryInterface $themeRepository,
    ) {}

    public function themes()
    {
        $themes = $this->themeRepository->allOrdered();

        return Inertia::render('Games/Themes', compact('themes'));
    }

    public function index()
    {
        return Inertia::render('Games/Index');
    }

    public function oneImageOneWord(Request $request, ?string $theme = null)
    {
        $query = Word::query()->with(['images', 'theme', 'variants'])->approved();

        if ($theme && $theme !== 'random') {
            $themeModel = $this->themeRepository->findBySlug($theme);
            if ($themeModel) {
                $query->where('theme_id', $themeModel->id);
            }
        }

        $words = $query->whereHas('images')->inRandomOrder()->limit(20)->get();

        if ($words->isEmpty()) {
            return redirect()->route('games.themes')
                ->with('error', 'Aucun mot avec image disponible pour ce thème.');
        }

        $wordsData = $words->filter(fn($word) => $word->images->isNotEmpty())->map(fn($word) => [
            'id' => $word->id,
            'wolof' => $word->wolof,
            'image' => $word->images->first()->image_path ?? null,
            'variants' => $word->variants->pluck('variant')->toArray(),
        ])->values();

        return Inertia::render('Games/OneImageOneWord', [
            'words' => $wordsData,
            'theme' => $theme ?? 'random',
            'themeName' => $theme && $theme !== 'random'
                ? $this->themeRepository->findBySlug($theme)?->name ?? 'Aléatoire'
                : 'Aléatoire',
        ]);
    }

    public function randomImage()
    {
        $words = Word::query()->with(['images', 'variants'])->approved()
            ->whereHas('images')
            ->whereHas('variants')
            ->inRandomOrder()
            ->limit(100)
            ->get();

        if ($words->isEmpty()) {
            return redirect()->route('games.themes')
                ->with('error', 'Aucune image disponible.');
        }

        $wordsData = $words->filter(fn($word) => $word->images->isNotEmpty())->map(fn($word) => [
            'id' => $word->id,
            'wolof' => $word->wolof,
            'image' => $word->images->first()->image_path ?? null,
            'variants' => $word->variants->pluck('variant')->toArray(),
        ])->values();

        return Inertia::render('Games/RandomImage', [
            'wordsData' => $wordsData,
        ]);
    }

    public function countingMenu()
    {
        return Inertia::render('Games/CountingMenu');
    }

    public function countingLesson(string $lesson)
    {
        return Inertia::render('Games/CountingLesson', [
            'lessonId' => $lesson,
        ]);
    }

    public function count()
    {
        return Inertia::render('Games/Count');
    }

    public function getNumberInWords(Request $request)
    {
        $request->validate(['number' => 'required|integer|min:0|max:999999']);
        $number = $request->integer('number');
        $words = PriceToWords::convert($number);

        return response()->json(['number' => $number, 'words' => $words]);
    }

    public function getRandomWordWithImage(Request $request)
    {
        $word = Word::query()->with(['images'])->approved()
            ->whereHas('images')->inRandomOrder()->first();

        if (!$word) {
            return response()->json(['error' => 'Aucun mot disponible'], 404);
        }

        $allWords = Word::query()->approved()->where('id', '!=', $word->id)
            ->inRandomOrder()->limit(3)->pluck('wolof')->toArray();

        $options = array_merge([$word->wolof], $allWords);
        shuffle($options);

        return response()->json([
            'word' => [
                'id' => $word->id,
                'wolof' => $word->wolof,
                'image' => $word->images->first()?->image_path ?? null,
            ],
            'options' => $options,
            'correct_answer' => $word->wolof,
        ]);
    }
}