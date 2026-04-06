<?php

namespace App\Interfaces\Http\Controllers;

use App\Application\Auth\DTO\LoginDTO;
use App\Application\Auth\DTO\RegisterDTO;
use App\Application\Auth\UseCases\LoginUser;
use App\Application\Auth\UseCases\LogoutUser;
use App\Application\Auth\UseCases\RegisterUser;
use App\Domain\User\Entities\User;
use App\Domain\User\Enums\UserRole;
use App\Interfaces\Http\Requests\LoginRequest;
use App\Interfaces\Http\Requests\RegisterRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function __construct(
        private readonly RegisterUser $registerUser,
        private readonly LoginUser $loginUser,
        private readonly LogoutUser $logoutUser,
    ) {}

    public function register(RegisterRequest $request): JsonResponse
    {
        $dto = RegisterDTO::fromArray($request->validated());
        $result = $this->registerUser->execute($dto);

        return response()->json($result, 201);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        try {
            $dto = LoginDTO::fromArray($request->validated());
            $result = $this->loginUser->execute($dto);

            return response()->json($result, 200);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Identifiants invalides!',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    public function logout(Request $request): JsonResponse
    {
        $this->logoutUser->execute($request->user());

        return response()->json(['message' => 'Déconnexion réussie!'], 200);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role->value,
        ], 200);
    }

    public function registerWeb(RegisterRequest $request)
    {
        $dto = RegisterDTO::fromArray($request->validated());
        $result = $this->registerUser->execute($dto);

        Auth::loginUsingId($result['user']['id']);

        return redirect()->route('words.index')
            ->with('success', 'Inscription réussie! Bienvenue sur Baatukaay.');
    }

    public function loginWeb(LoginRequest $request)
    {
        $credentials = $request->validated();

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->intended(route('words.index'))
                ->with('success', 'Connexion réussie!');
        }

        return back()->withErrors([
            'email' => 'Les identifiants fournis ne correspondent pas à nos enregistrements.',
        ])->onlyInput('email');
    }

    public function logoutWeb(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('words.index')
            ->with('success', 'Déconnexion réussie!');
    }

    public function createTestAdminWeb(Request $request)
    {
        abort_unless(app()->environment(['local', 'testing']) || config('app.debug'), 404);

        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $user = User::where('email', $validated['email'])->first();

        if ($user) {
            $user->update([
                'password' => Hash::make($validated['password']),
                'role' => UserRole::ADMIN,
            ]);
        } else {
            $user = User::create([
                'name' => 'Admin Test',
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => UserRole::ADMIN,
            ]);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Compte admin de test prêt.');
    }
}