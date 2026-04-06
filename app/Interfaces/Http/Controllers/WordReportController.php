<?php

namespace App\Interfaces\Http\Controllers;

use App\Application\WordReport\DTO\CreateWordReportDTO;
use App\Application\WordReport\UseCases\CreateWordReport;
use App\Application\WordReport\UseCases\ReviewWordReport;
use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordReport\Repositories\WordReportRepositoryInterface;
use App\Interfaces\Http\Requests\StoreWordReportRequest;
use App\Interfaces\Http\Resources\WordReportResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WordReportController extends Controller
{
    public function __construct(
        private readonly CreateWordReport $createWordReport,
        private readonly ReviewWordReport $reviewWordReport,
        private readonly WordReportRepositoryInterface $reportRepository,
    ) {}

    public function index(Request $request)
    {
        $this->authorize('viewAny', WordReport::class);

        $filters = $request->only(['word_id', 'status', 'orderBy', 'orderDir']);
        if ($request->boolean('pending')) {
            $filters['pending'] = true;
        }

        $reports = $this->reportRepository->paginate($filters, $request->integer('perPage', 15));

        return WordReportResource::collection($reports);
    }

    public function store(StoreWordReportRequest $request): JsonResponse
    {
        $this->authorize('create', WordReport::class);

        $dto = CreateWordReportDTO::fromArray($request->validated(), $request->user()->id);
        $report = $this->createWordReport->execute($dto);

        return response()->json([
            'message' => 'Rapport créé avec succès!',
            'report' => WordReportResource::make($report->load(['word', 'reporter'])),
        ], 201);
    }

    public function show(WordReport $wordReport)
    {
        $this->authorize('view', $wordReport);

        return WordReportResource::make($wordReport->load(['word', 'reporter', 'reviewer']));
    }

    public function destroy(WordReport $wordReport): JsonResponse
    {
        $this->authorize('delete', $wordReport);
        $wordReport->delete();

        return response()->json(['message' => 'Rapport supprimé avec succès!'], 200);
    }

    public function review(Request $request, WordReport $wordReport): JsonResponse
    {
        $this->authorize('review', $wordReport);
        $request->validate(['status' => 'required|in:reviewed,resolved,dismissed']);

        $report = $this->reviewWordReport->execute(
            $wordReport,
            $request->user(),
            $request->string('status')
        );

        return response()->json([
            'message' => 'Rapport traité avec succès!',
            'report' => WordReportResource::make($report->load(['word', 'reporter', 'reviewer'])),
        ], 200);
    }
}
