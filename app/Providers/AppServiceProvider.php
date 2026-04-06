<?php

namespace App\Providers;

use App\Domain\Example\Entities\Example;
use App\Domain\Example\Policies\ExamplePolicy;
use App\Domain\Word\Entities\Word;
use App\Domain\Word\Policies\WordPolicy;
use App\Domain\WordReport\Entities\WordReport;
use App\Domain\WordReport\Policies\WordReportPolicy;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * The policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        Word::class => WordPolicy::class,
        Example::class => ExamplePolicy::class,
        WordReport::class => WordReportPolicy::class,
    ];

    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        \Illuminate\Pagination\Paginator::defaultView('vendor.pagination.custom');
    }
}