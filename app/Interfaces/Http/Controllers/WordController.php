<?php

namespace App\Interfaces\Http\Controllers;

use App\Application\Word\DTO\CreateWordDTO;
use App\Application\Word\DTO\UpdateWordDTO;
use App\Application\Word\UseCases\ApproveWord;
use App\Application\Word\UseCases\CreateWord;
use App\Application\Word\UseCases\DeleteWord;
use App\Application\Word\UseCases\ListWords;
use App\Application\Word\UseCases\RejectWord;
use App\Application\Word\UseCases\UpdateWord;
use App\Domain\Word\Entities\Word;
use App\Domain\User\Entities\User;
use App\Domain\User\Enums\UserRole;
use App\Interfaces\Http\Requests\StoreWordRequest;
use App\Interfaces\Http\Requests\UpdateWordRequest;
use App\Interfaces\Http\Resources\WordResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;

class WordController extends Controller
{
    public function __construct(
        private readonly CreateWord $createWord,
        private readonly UpdateWord $updateWord,
        private readonly DeleteWord $deleteWord,
        private readonly ApproveWord $approveWord,
        private readonly RejectWord $rejectWord,
        private readonly ListWords $listWords,
    ) {}

    public function index(Request $request)
    {
        $onlyApproved = !$request->user() || !$request->user()->isModerator();

        $filters = $request->only(['q', 'searchField', 'status', 'author_id', 'orderBy', 'orderDir']);
        $words = $this->listWords->execute($filters, 24, $onlyApproved);

        if ($request->wantsJson()) {
            return WordResource::collection($words);
        }

        return Inertia::render('Words/Index', [
            'words' => WordResource::collection($words),
            'filters' => $filters,
        ]);
    }

    public function home()
    {
        $words = $this->listWords->execute([], 12, true);
        $wordCount = Word::approved()->count();
        $contributors = User::whereHas('words', fn($q) => $q->approved())->count();

        return Inertia::render('Home', [
            'words' => WordResource::collection($words),
            'stats' => [
                'words' => $wordCount,
                'contributors' => $contributors,
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('Words/Create');
    }

    public function show(Request $request, Word $word)
    {
        $this->authorize('view', $word);
        $word->load(['author', 'examples' => fn($q) => $q->approved()]);

        if ($request->wantsJson()) {
            return WordResource::make($word);
        }

        return Inertia::render('Words/Show', [
            'word' => WordResource::make($word),
        ]);
    }

    public function edit(Word $word)
    {
        $this->authorize('update', $word);

        return Inertia::render('Words/Edit', [
            'word' => WordResource::make($word),
        ]);
    }

    public function store(StoreWordRequest $request)
    {
        $this->authorize('create', Word::class);

        $isGuestContribution = $request->user() === null;

        $authorId = $request->user()?->id;

        if ($authorId === null) {
            $guestContributor = User::firstOrCreate(
                ['email' => 'contributeur.invite@baatukaay.local'],
                [
                    'name' => 'Contributeur invite',
                    'password' => Hash::make(Str::random(40)),
                    'role' => UserRole::USER,
                ],
            );

            $authorId = $guestContributor->id;
        }

        $dto = CreateWordDTO::fromArray($request->validated(), $authorId);
        $word = $this->createWord->execute($dto);

        if ($request->wantsJson()) {
            return response()->json([
                'message' => 'Mot créé avec succès!',
                'word' => WordResource::make($word->load('author')),
            ], 201);
        }

        // Un invité ne peut pas voir un mot non approuvé sur la page détail.
        // On évite donc une redirection vers /words/{id} qui provoquerait un 403.
        if ($isGuestContribution) {
            return redirect()->route('words.create')
                ->with('success', 'Mot créé avec succès! Il sera examiné par un modérateur.');
        }

        return redirect()->route('words.show', $word)
            ->with('success', 'Mot créé avec succès! Il sera examiné par un modérateur.');
    }

    public function update(UpdateWordRequest $request, Word $word)
    {
        $this->authorize('update', $word);

        $dto = UpdateWordDTO::fromArray($request->validated());
        $word = $this->updateWord->execute($word, $dto);

        if ($request->wantsJson()) {
            return response()->json([
                'message' => 'Mot mis à jour avec succès!',
                'word' => WordResource::make($word->load('author')),
            ], 200);
        }

        return redirect()->route('words.show', $word)
            ->with('success', 'Mot mis à jour avec succès!');
    }

    public function destroy(Request $request, Word $word)
    {
        $this->authorize('delete', $word);
        $this->deleteWord->execute($word);

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Mot supprimé avec succès!'], 200);
        }

        return redirect()->route('words.index')
            ->with('success', 'Mot supprimé avec succès!');
    }

    public function approve(Request $request, Word $word)
    {
        $this->authorize('approve', $word);
        $word = $this->approveWord->execute($word);

        if ($request->wantsJson()) {
            return response()->json([
                'message' => 'Mot approuvé avec succès!',
                'word' => WordResource::make($word->load('author')),
            ], 200);
        }

        return redirect()->route('words.show', $word)
            ->with('success', 'Mot approuvé avec succès!');
    }

    public function reject(Request $request, Word $word)
    {
        $this->authorize('reject', $word);
        $word = $this->rejectWord->execute($word);

        if ($request->wantsJson()) {
            return response()->json([
                'message' => 'Mot rejeté!',
                'word' => WordResource::make($word->load('author')),
            ], 200);
        }

        return redirect()->route('words.show', $word)
            ->with('success', 'Mot rejeté!');
    }
}