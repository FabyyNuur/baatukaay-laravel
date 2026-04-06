# Baatukaay

Dictionnaire Wolof - Français - Anglais avec contribution communautaire, modération et mini-jeux pédagogiques.

## 1) Résumé rapide

- Objectif: préserver et diffuser le lexique Wolof.
- Public: consultation, recherche et apprentissage.
- Communauté: proposition de mots/exemples + système de modération.
- Admin: gestion des thèmes, mots, utilisateurs, signalements.
- Cette version est une amélioration du site existant, avec ajout de certaines fonctionnalités issues de l'app mobile.
- Projet existant en production: https://www.baatukaay.com/
- Versions mobiles disponibles: Baatukaay sur App Store et Play Store.

## 2) Stack technique

- Backend: Laravel 12
- Frontend: React 19 + Inertia.js + TypeScript + Tailwind CSS
- Base de données: SQLite (par défaut)
- Build frontend: Vite

## 3) Architecture du code

Le projet suit une séparation en couches:

- `app/Domain`: entités métier, enums, règles métier
- `app/Application`: DTO et cas d'usage
- `app/Infrastructure`: implémentations techniques (repositories Eloquent)
- `app/Interfaces`: controllers HTTP, requests, ressources API

## 4) Fonctionnalités principales

### Dictionnaire

- Recherche Wolof, Français, Anglais
- Affichage des mots approuvés
- Contribution de nouveaux mots

### Jeux

- Une Image, Un Mot
- Image Aléatoire
- Compter en Wolof

### Administration

- Mots: création, édition, validation/rejet, suppression
- Utilisateurs: création, édition, suppression
- Thèmes et signalements: gestion complète

## 5) Installation (5 minutes)

> Note: le fichier SQLite est déjà fourni dans le projet: `database/database.sqlite`.

### Prérequis

- PHP 8.2+
- Composer
- Node.js + npm
- SQLite

### Étapes

1. Cloner et installer les dépendances

```bash
git clone <url-du-repo>
cd baatukaay
composer install
npm install
```

2. Configurer l'environnement

```bash
cp .env.example .env
php artisan key:generate
```

3. Configurer la base de données SQLite

Par défaut, `.env` utilise SQLite.

- Option A (rapide): utiliser la base fournie `database/database.sqlite`
- Option B (recréer la base): exécuter les migrations + seeders

```bash
# Option B uniquement
php artisan migrate
php artisan db:seed --class=ThemeSeeder
php artisan db:seed --class=WordVariantSeeder
```

4. Créer le lien de stockage

```bash
php artisan storage:link
```

5. Lancer l'application

```bash
# Terminal 1
php artisan serve

# Terminal 2
npm run dev
```

## 6) Commandes utiles

```bash
# Build frontend (production)
npm run build

# Vérification tests backend
php artisan test

# Rejouer toutes les migrations (attention: reset des données)
php artisan migrate:fresh --seed
```

## 7) Routes (exemples)

- Web public: pages dictionnaire + jeux
- Admin: `/admin/*`
- API: `/api/*`

Exemples API:

- `GET /api/words`
- `POST /api/words`
- `PATCH /api/words/{id}/approve`

## 8) État du projet pour rendu

- Architecture en couches en place
- Données variantes consolidées sur `word_variants`
- CRUD admin utilisateurs disponible (création incluse)
- Frontend buildable (`npm run build`)

## 9) Auteur / Contexte

Projet académique Laravel (dictionnaire trilingue + apprentissage interactif).
