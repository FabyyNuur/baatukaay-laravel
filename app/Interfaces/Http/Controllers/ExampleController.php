<?php

namespace App\Interfaces\Http\Controllers;

use App\Application\Example\DTO\CreateExampleDTO;
use App\Application\Example\UseCases\ApproveExample;
use App\Application\Example\UseCases\CreateExample;
use App\Application\Example\UseCases\DeleteExample;
use App\Application\Example\UseCases\UpdateExample;
use App\Domain\Example\Entities\Example;
use App\Domain\Example\Repositories\ExampleRepositoryInterface;
use App\Interfaces\Http\Requests\StoreExampleRequest;
use App\Interfaces\Http\Resources\ExampleResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExampleController extends Controller
{
    public function __construct(
        private readonly CreateExample $createExample,
        private readonly UpdateExample $updateExample,
        private readonly DeleteExample $deleteExample,
        private readonly ApproveExample $approveExample,
        private readonly ExampleRepositoryInterface $exampleRepository,
    ) {}

    public function index(Request $request)
    {
        $filters = $request->only(['word_id', 'status', 'orderBy', 'orderDir']);

        if (!$request->user() || !$request->user()->isModerator()) {
            $filters['approved'] = true;
        }

        $examples = $this->exampleRepository->paginate($filters, $request->integer('perPage', 15));

        return ExampleResource::collection($examples);
    }

    public function store(StoreExampleRequest $request): JsonResponse
    {
        $this->authorize('create', Example::class);

        $dto = CreateExampleDTO::fromArray($request->validated(), $request->user()->id);
        $example = $this->createExample->execute($dto);

        return response()->json([
            'message' => 'Exemple créé avec succès!',
            'example' => ExampleResource::make($example->load(['word', 'author'])),
        ], 201);
    }

    public function show(Example $example)
    {
        $this->authorize('view', $example);

        return ExampleResource::make($example->load(['word', 'author']));
    }

    public function update(Request $request, Example $example): JsonResponse
    {
        $this->authorize('update', $example);

        $request->validate([
            'example' => 'sometimes|string|max:1000',
            'language' => 'sometimes|string',
        ]);

        $example = $this->updateExample->execute($example, $request->only(['example', 'language']));

        return response()->json([
            'message' => 'Exemple mis à jour avec succès!',
            'example' => ExampleResource::make($example->load(['word', 'author'])),
        ], 200);
    }

    public function destroy(Example $example): JsonResponse
    {
        $this->authorize('delete', $example);
        $this->deleteExample->execute($example);

        return response()->json(['message' => 'Exemple supprimé avec succès!'], 200);
    }

    public function approve(Request $request, Example $example): JsonResponse
    {
        $this->authorize('approve', $example);
        $example = $this->approveExample->execute($example);

        return response()->json([
            'message' => 'Exemple approuvé avec succès!',
            'example' => ExampleResource::make($example->load(['word', 'author'])),
        ], 200);
    }
}
