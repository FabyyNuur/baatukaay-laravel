<?php

namespace App\Infrastructure\Providers;

use App\Domain\Example\Repositories\ExampleRepositoryInterface;
use App\Domain\Theme\Repositories\ThemeRepositoryInterface;
use App\Domain\User\Repositories\UserRepositoryInterface;
use App\Domain\Word\Repositories\WordRepositoryInterface;
use App\Domain\WordImage\Repositories\WordImageRepositoryInterface;
use App\Domain\WordReport\Repositories\WordReportRepositoryInterface;
use App\Infrastructure\Persistence\Eloquent\ExampleRepository;
use App\Infrastructure\Persistence\Eloquent\ThemeRepository;
use App\Infrastructure\Persistence\Eloquent\UserRepository;
use App\Infrastructure\Persistence\Eloquent\WordImageRepository;
use App\Infrastructure\Persistence\Eloquent\WordReportRepository;
use App\Infrastructure\Persistence\Eloquent\WordRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * All repository bindings.
     */
    public array $bindings = [
        UserRepositoryInterface::class => UserRepository::class,
        WordRepositoryInterface::class => WordRepository::class,
        ExampleRepositoryInterface::class => ExampleRepository::class,
        ThemeRepositoryInterface::class => ThemeRepository::class,
        WordImageRepositoryInterface::class => WordImageRepository::class,
        WordReportRepositoryInterface::class => WordReportRepository::class,
    ];

    public function register(): void
    {
        foreach ($this->bindings as $abstract => $concrete) {
            $this->app->bind($abstract, $concrete);
        }
    }

    public function boot(): void
    {
        //
    }
}
