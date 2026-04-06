import { useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { type Word, type Theme } from "@/types";
import { type FormEvent } from "react";

interface Props {
    word: Word;
    themes: Theme[];
}

export default function Edit({ word, themes }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        wolof: word.wolof,
        french: word.french,
        english: word.english,
        theme_id: word.theme_id?.toString() ?? "",
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        put(`/words/${word.id}`);
    }

    return (
        <AppLayout title={`Modifier — ${word.wolof}`}>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
                Modifier : {word.wolof}
            </h1>

            <div className="bg-white shadow-sm rounded-lg p-6">
                <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
                    <div>
                        <label
                            htmlFor="wolof"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Wolof (latin) *
                        </label>
                        <input
                            id="wolof"
                            type="text"
                            value={data.wolof}
                            onChange={(e) => setData("wolof", e.target.value)}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            required
                        />
                        {errors.wolof && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.wolof}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="french"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Français *
                        </label>
                        <input
                            id="french"
                            type="text"
                            value={data.french}
                            onChange={(e) => setData("french", e.target.value)}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            required
                        />
                        {errors.french && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.french}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="english"
                            className="block text-sm font-medium text-gray-700"
                        >
                            English *
                        </label>
                        <input
                            id="english"
                            type="text"
                            value={data.english}
                            onChange={(e) => setData("english", e.target.value)}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            required
                        />
                        {errors.english && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.english}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="theme_id"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Thème
                        </label>
                        <select
                            id="theme_id"
                            value={data.theme_id}
                            onChange={(e) =>
                                setData("theme_id", e.target.value)
                            }
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        >
                            <option value="">— Aucun thème —</option>
                            {themes.map((theme) => (
                                <option key={theme.id} value={theme.id}>
                                    {theme.name_french}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm disabled:opacity-50"
                        >
                            {processing ? "Enregistrement..." : "Enregistrer"}
                        </button>
                        <a
                            href={`/words/${word.slug ?? word.id}`}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                        >
                            Annuler
                        </a>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
