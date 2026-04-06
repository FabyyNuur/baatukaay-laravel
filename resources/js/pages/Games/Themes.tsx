import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { type Theme } from "@/types";

interface Props {
    themes: Theme[];
}

export default function Themes({ themes }: Props) {
    return (
        <AppLayout title="Jeux — Thèmes">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Jeux éducatifs
            </h1>
            <p className="text-gray-600 mb-8">
                Choisissez un thème pour commencer à jouer
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {themes.map((theme) => (
                    <Link
                        key={theme.id}
                        href={`/games/one-image-one-word/${theme.slug}`}
                        className="block bg-white shadow-sm rounded-lg p-6 hover:shadow-md transition"
                    >
                        <h3 className="text-lg font-semibold text-indigo-600">
                            {theme.name_french}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            {theme.name_wolof}
                        </p>
                        {theme.words_count !== undefined && (
                            <p className="text-xs text-gray-400 mt-2">
                                {theme.words_count} mot
                                {theme.words_count > 1 ? "s" : ""}
                            </p>
                        )}
                    </Link>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                    href="/games/random-image"
                    className="block bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg p-6 hover:opacity-90 transition"
                >
                    <h3 className="text-xl font-bold">Image aléatoire</h3>
                    <p className="text-sm mt-2 text-white/80">
                        Devinez le mot à partir d'une image aléatoire
                    </p>
                </Link>
                <Link
                    href="/games/counting"
                    className="block bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg p-6 hover:opacity-90 transition"
                >
                    <h3 className="text-xl font-bold">Compter en Wolof</h3>
                    <p className="text-sm mt-2 text-white/80">
                        Apprenez à compter en Wolof
                    </p>
                </Link>
            </div>
        </AppLayout>
    );
}
