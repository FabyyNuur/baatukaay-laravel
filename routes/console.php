<?php

use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;

Artisan::command('db:migrate-mysql-to-sqlite
	{--source=mysql : Nom de la connexion source}
	{--target=sqlite : Nom de la connexion cible}
	{--chunk=500 : Taille des paquets d\'insertion}
	{--skip= : Tables a ignorer, separees par des virgules}
	{--force : Ne pas demander de confirmation avant ecrasement}', function () {
	$source = (string) $this->option('source');
	$target = (string) $this->option('target');
	$sourceDriver = (string) config("database.connections.{$source}.driver");
	$sourceDatabase = (string) config("database.connections.{$source}.database");
	$chunkSize = max((int) $this->option('chunk'), 1);
	$skipTables = collect(explode(',', (string) $this->option('skip')))
		->map(fn (string $table) => trim($table))
		->map(fn (string $table) => str_contains($table, '.') ? (string) str($table)->afterLast('.') : $table)
		->filter()
		->values();

	if (!array_key_exists($source, config('database.connections', []))) {
		$this->error("Connexion source inconnue: {$source}");
		return self::FAILURE;
	}

	if (!array_key_exists($target, config('database.connections', []))) {
		$this->error("Connexion cible inconnue: {$target}");
		return self::FAILURE;
	}

	if ($source === $target) {
		$this->error('Les connexions source et cible doivent etre differentes.');
		return self::FAILURE;
	}

	$targetDriver = (string) config("database.connections.{$target}.driver");
	$targetDatabase = (string) config("database.connections.{$target}.database");

	if ($targetDriver === 'sqlite' && $targetDatabase !== ':memory:' && $targetDatabase !== '') {
		if (!File::exists($targetDatabase)) {
			File::ensureDirectoryExists(dirname($targetDatabase));
			File::put($targetDatabase, '');
			$this->info("Base SQLite creee: {$targetDatabase}");
		}
	}

	try {
		if (in_array($sourceDriver, ['mysql', 'mariadb'], true)) {
			$sourceTables = collect(DB::connection($source)->select(
				'SELECT TABLE_NAME AS table_name FROM information_schema.tables WHERE table_schema = ? AND table_type = ? ORDER BY TABLE_NAME',
				[$sourceDatabase, 'BASE TABLE']
			))->pluck('table_name');
		} else {
			$sourceTables = collect(Schema::connection($source)->getTableListing())
				->map(fn (string $table) => str_contains($table, '.') ? (string) str($table)->afterLast('.') : $table);
		}

		$sourceTables = $sourceTables
			->reject(fn (string $table) => $table === 'migrations')
			->reject(fn (string $table) => $skipTables->contains($table))
			->values();
	} catch (\Throwable $e) {
		$this->error('Impossible de lister les tables de la source: ' . $e->getMessage());
		return self::FAILURE;
	}

	if ($sourceTables->isEmpty()) {
		$this->warn('Aucune table a copier.');
		return self::SUCCESS;
	}

	if (!$this->option('force')) {
		$confirmed = $this->confirm(
			"Cette operation va supprimer les donnees existantes sur '{$target}' avant recopie. Continuer ?",
			false
		);

		if (!$confirmed) {
			$this->warn('Operation annulee.');
			return self::SUCCESS;
		}
	}

	$this->info("Migration des donnees: {$source} -> {$target}");
	$this->line('Tables detectees: ' . $sourceTables->implode(', '));

	try {
		DB::connection($source)->getPdo();
		DB::connection($target)->getPdo();
	} catch (\Throwable $e) {
		$this->error('Echec de connexion a la base: ' . $e->getMessage());
		return self::FAILURE;
	}

	if ($targetDriver === 'sqlite') {
		DB::connection($target)->statement('PRAGMA foreign_keys = OFF');
	}

	if (in_array($sourceDriver, ['mysql', 'mariadb'], true)) {
		DB::connection($source)->statement('SET FOREIGN_KEY_CHECKS = 0');
	}

	$copiedTables = 0;
	$copiedRows = 0;

	try {
		foreach ($sourceTables as $table) {
			if (!Schema::connection($target)->hasTable($table)) {
				$this->warn("Table absente sur la cible, ignoree: {$table}");
				continue;
			}

			$targetColumns = Schema::connection($target)->getColumnListing($table);

			$tableRows = DB::connection($source)->table($table)->count();
			$this->line("- {$table}: {$tableRows} ligne(s)");

			DB::connection($target)->table($table)->delete();

			if ($targetDriver === 'sqlite') {
				DB::connection($target)->statement('DELETE FROM sqlite_sequence WHERE name = ?', [$table]);
			}

			for ($offset = 0; $offset < $tableRows; $offset += $chunkSize) {
				$rows = DB::connection($source)
					->table($table)
					->offset($offset)
					->limit($chunkSize)
					->get();

				$payload = collect($rows)
					->map(fn ($row) => Arr::only((array) $row, $targetColumns))
					->filter(fn (array $row) => !empty($row))
					->values()
					->all();

				if ($payload === []) {
					continue;
				}

				DB::connection($target)->table($table)->insert($payload);
				$copiedRows += count($payload);
			}

			$copiedTables++;
		}
	} catch (\Throwable $e) {
		$this->error('Erreur pendant la migration: ' . $e->getMessage());
		return self::FAILURE;
	} finally {
		if ($targetDriver === 'sqlite') {
			DB::connection($target)->statement('PRAGMA foreign_keys = ON');
		}

		if (in_array($sourceDriver, ['mysql', 'mariadb'], true)) {
			DB::connection($source)->statement('SET FOREIGN_KEY_CHECKS = 1');
		}
	}

	$this->info("Migration terminee. Tables migrees: {$copiedTables}, lignes copiees: {$copiedRows}");
	return self::SUCCESS;
})->purpose('Copie toutes les donnees de MySQL vers SQLite sans passer par les modeles Eloquent');
