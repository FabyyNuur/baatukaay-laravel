<?php

namespace App\Interfaces\Http\Controllers;

use App\Application\Theme\DTO\CreateThemeDTO;
use App\Application\Theme\UseCases\CreateTheme;
use App\Application\Theme\UseCases\DeleteTheme;
use App\Application\Theme\UseCases\UpdateTheme;
use App\Application\Word\UseCases\ApproveWord;
use App\Application\Word\UseCases\RejectWord;
use App\Domain\Theme\Entities\Theme;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;
use App\Domain\User\Entities\User;
use App\Domain\User\Enums\UserRole;
use App\Domain\User\Repositories\UserRepositoryInterface;
use App\Domain\Word\Entities\Word;
use App\Domain\Word\Enums\WordStatus;
use App\Domain\Word\Repositories\WordRepositoryInterface;
use App\Domain\WordImage\Entities\WordImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function __construct(
        private readonly WordRepositoryInterface $wordRepository,
        private readonly ThemeRepositoryInterface $themeRepository,
        private readonly UserRepositoryInterface $userRepository,
        private readonly CreateTheme $createTheme,
        private readonly UpdateTheme $updateTheme,
        private readonly DeleteTheme $deleteTheme,
        private readonly ApproveWord $approveWord,
        private readonly RejectWord $rejectWord,
    ) {
        $this->middleware('auth');
        $this->middleware(function ($request, $next) {
            if (!$request->user() || !$request->user()->isAdmin()) {
                abort(403, 'Accès non autorisé');
            }
            return $next($request);
        });
    }

    public function dashboard()
    {
        $stats = [
            'total_words' => Word::count(),
            'pending_words' => Word::where('status', WordStatus::PENDING)->count(),
            'approved_words' => Word::where('status', WordStatus::APPROVED)->count(),
            'total_users' => User::count(),
            'total_themes' => Theme::count(),
        ];

        $pendingWords = Word::query()
            ->with(['author'])
            ->pending()
            ->orderByDesc('created_at')
            ->limit(4)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'pendingWords' => $pendingWords,
        ]);
    }

    public function themesIndex()
    {
        $themes = $this->themeRepository->paginate(20);

        return Inertia::render('Admin/Themes/Index', compact('themes'));
    }

    public function themesCreate()
    {
        return Inertia::render('Admin/Themes/Create');
    }

    public function themesStore(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:themes,name',
            'image' => 'nullable|image|max:5120',
            'order' => 'nullable|integer|min:0',
        ]);

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('themes', 'public');
        }
        unset($validated['image']);

        $dto = CreateThemeDTO::fromArray($validated);
        $this->createTheme->execute($dto);

        return redirect()->route('admin.themes.index')
            ->with('success', 'Thème créé avec succès!');
    }

    public function themesEdit(Theme $theme)
    {
        return Inertia::render('Admin/Themes/Edit', compact('theme'));
    }

    public function themesUpdate(Request $request, Theme $theme)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('themes')->ignore($theme->id)],
            'image' => 'nullable|image|max:5120',
            'order' => 'nullable|integer|min:0',
        ]);

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')->store('themes', 'public');
        } elseif ($request->boolean('remove_image')) {
            $validated['image_path'] = null;
        }
        unset($validated['image'], $validated['remove_image']);

        $this->updateTheme->execute($theme, $validated);

        return redirect()->route('admin.themes.index')
            ->with('success', 'Thème mis à jour avec succès!');
    }

    public function themesDestroy(Theme $theme)
    {
        $this->deleteTheme->execute($theme);

        return redirect()->route('admin.themes.index')
            ->with('success', 'Thème supprimé avec succès!');
    }

    public function wordsIndex(Request $request)
    {
        $filters = $request->only(['q', 'searchField', 'status', 'theme_id', 'orderBy', 'orderDir']);
        $filters['orderBy'] = $filters['orderBy'] ?? 'wolof';
        $filters['orderDir'] = $filters['orderDir'] ?? 'asc';

        // Remember current filters so we can restore them after create/update
        session(['words_filters' => array_filter($filters, fn($v) => $v !== null && $v !== '')]);

        $words = $this->wordRepository->paginate($filters, 20);
        $themes = $this->themeRepository->allOrdered();

        return Inertia::render('Admin/Words/Index', compact('words', 'themes'));
    }

    public function wordsCreate()
    {
        $themes = $this->themeRepository->allOrdered();

        return Inertia::render('Admin/Words/Create', compact('themes'));
    }

    public function wordsStore(Request $request)
    {
        $validated = $request->validate([
            'wolof' => 'required|string|max:255',
            'francais' => 'required|string|max:255',
            'anglais' => 'required|string|max:255',
            'variants' => 'nullable|array|max:3',
            'variants.*' => 'nullable|string|max:255|distinct',
            'theme_id' => 'nullable|exists:themes,id',
            'status' => ['nullable', Rule::enum(WordStatus::class)],
            'images' => 'nullable|array|max:10',
            'images.*' => 'file|mimes:jpeg,jpg,png,gif,webp,avif,svg|max:2048',
        ]);

        $validated['author_id'] = $request->user()->id;
        if (empty($validated['status'])) {
            $validated['status'] = WordStatus::APPROVED->value;
        }

        $variants = collect($validated['variants'] ?? [])
            ->filter(fn($v) => is_string($v) && trim($v) !== '')
            ->map(fn($v) => trim($v))
            ->unique()
            ->take(3)
            ->values()
            ->all();

        unset($validated['images'], $validated['variants']);
        $word = Word::create($validated);

        foreach ($variants as $variant) {
            if ($variant !== $word->wolof) {
                $word->variants()->create(['variant' => $variant]);
            }
        }

        // Determine storage folder based on theme
        $folder = 'images';
        if (!empty($validated['theme_id'])) {
            $theme = Theme::find($validated['theme_id']);
            if ($theme) {
                $folder = 'images/' . $theme->slug;
            }
        }

        // Store uploaded images in theme folder (auto-created by Laravel)
        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $file) {
                $path = $file->store($folder, 'public');
                WordImage::create([
                    'word_id' => $word->id,
                    'image_path' => $path,
                ]);
            }
        }

        return redirect()->route('admin.words.index', session('words_filters', []))
            ->with('success', 'Mot créé avec succès!');
    }

    public function wordsUpdate(Request $request, Word $word)
    {
        $word->load('images');
        $validated = $request->validate([
            'wolof' => 'required|string|max:255',
            'francais' => 'required|string|max:255',
            'anglais' => 'required|string|max:255',
            'variants' => 'nullable|array|max:3',
            'variants.*' => 'nullable|string|max:255|distinct',
            'theme_id' => 'nullable|exists:themes,id',
            'status' => ['nullable', Rule::enum(WordStatus::class)],
            'images' => 'nullable|array',
            'images.*' => 'file|mimes:jpeg,jpg,png,gif,webp,avif,svg|max:2048',
            'delete_images' => 'nullable|array',
            'delete_images.*' => 'integer|exists:word_images,id',
        ]);

        $cleanedVariants = null;
        if (array_key_exists('variants', $validated)) {
            $cleanedVariants = collect($validated['variants'] ?? [])
                ->filter(fn($v) => is_string($v) && trim($v) !== '')
                ->map(fn($v) => trim($v))
                ->unique()
                ->take(3)
                ->values()
                ->all();
        }

        // Delete marked images
        if ($request->has('delete_images')) {
            foreach ($request->input('delete_images') as $imgId) {
                $img = WordImage::where('id', $imgId)->where('word_id', $word->id)->first();
                if ($img) {
                    Storage::disk('public')->delete($img->image_path);
                    $img->delete();
                }
            }
        }

        // Remove images/delete_images/variants before updating word attributes
        $wordData = collect($validated)->except(['images', 'delete_images', 'variants'])->all();
        $this->wordRepository->update($word, $wordData);

        if ($cleanedVariants !== null) {
            $word->variants()->delete();
            foreach ($cleanedVariants as $variant) {
                if ($variant !== $word->wolof) {
                    $word->variants()->create(['variant' => $variant]);
                }
            }
        }

        // Determine target folder
        $themeId = $validated['theme_id'] ?? null;
        $folder = 'images';
        if ($themeId) {
            $theme = Theme::find($themeId);
            if ($theme) {
                $folder = 'images/' . $theme->slug;
            }
        }

        // If theme changed, move existing images to the new theme folder
        $oldThemeId = $word->getOriginal('theme_id');
        if ($themeId != $oldThemeId) {
            Storage::disk('public')->makeDirectory($folder);
            $word->refresh();
            foreach ($word->images as $img) {
                $oldPath = $img->image_path;
                $filename = basename($oldPath);
                $newPath = $folder . '/' . $filename;
                if (Storage::disk('public')->exists($oldPath) && $oldPath !== $newPath) {
                    Storage::disk('public')->move($oldPath, $newPath);
                    $img->update(['image_path' => $newPath]);
                }
            }
        }

        // Store new uploaded images
        if ($request->hasFile('images')) {
            Storage::disk('public')->makeDirectory($folder);
            foreach ($request->file('images') as $file) {
                $path = $file->store($folder, 'public');
                WordImage::create([
                    'word_id' => $word->id,
                    'image_path' => $path,
                ]);
            }
        }

        return redirect()->route('admin.words.index', session('words_filters', []))
            ->with('success', 'Mot mis à jour avec succès!');
    }

    public function wordsApprove(Word $word)
    {
        $this->approveWord->execute($word);

        return redirect()->back()->with('success', 'Mot approuvé avec succès!');
    }

    public function wordsReject(Word $word)
    {
        $this->rejectWord->execute($word);

        return redirect()->back()->with('success', 'Mot rejeté!');
    }

    public function wordsDestroy(Word $word)
    {
        $word->delete();

        return redirect()->back()->with('success', 'Mot supprimé avec succès!');
    }

    public function usersIndex(Request $request)
    {
        $filters = $request->only(['q', 'role', 'orderBy', 'orderDir']);
        $users = $this->userRepository->paginate($filters, 20);

        return Inertia::render('Admin/Users/Index', compact('users'));
    }

    public function usersCreate()
    {
        return Inertia::render('Admin/Users/Create');
    }

    public function usersStore(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'role' => ['required', Rule::enum(UserRole::class)],
            'password' => 'required|string|min:8|confirmed',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $this->userRepository->create($validated);

        return redirect()->route('admin.users.index')
            ->with('success', 'Utilisateur créé avec succès!');
    }

    public function usersEdit(User $user)
    {
        return Inertia::render('Admin/Users/Edit', compact('user'));
    }

    public function usersUpdate(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'role' => ['required', Rule::enum(UserRole::class)],
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        if (empty($validated['password'])) {
            unset($validated['password']);
        } else {
            $validated['password'] = Hash::make($validated['password']);
        }

        $this->userRepository->update($user, $validated);

        return redirect()->route('admin.users.index')
            ->with('success', 'Utilisateur mis à jour avec succès!');
    }

    public function usersDestroy(Request $request, User $user)
    {
        $currentUser = $request->user();

        if ($user->id === $currentUser->id) {
            return redirect()->back()
                ->with('error', 'Vous ne pouvez pas supprimer votre propre compte!');
        }

        $user->delete();

        return redirect()->route('admin.users.index')
            ->with('success', 'Utilisateur supprimé avec succès!');
    }

    public function suggestionsIndex(Request $request)
    {
        $filters = array_merge(
            $request->only(['q', 'theme_id', 'orderBy', 'orderDir']),
            ['status' => WordStatus::PENDING->value]
        );

        $words = $this->wordRepository->paginate($filters, 20);
        $themes = $this->themeRepository->allOrdered();

        return Inertia::render('Admin/Suggestions/Index', compact('words', 'themes'));
    }

    public function suggestionsApprove(Word $word)
    {
        $this->approveWord->execute($word);

        return redirect()->back()->with('success', 'Suggestion approuvée avec succès!');
    }

    public function suggestionsReject(Word $word)
    {
        $this->rejectWord->execute($word);

        return redirect()->back()->with('success', 'Suggestion rejetée!');
    }
}