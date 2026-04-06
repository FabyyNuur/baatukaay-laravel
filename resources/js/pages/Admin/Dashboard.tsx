import { Link, router } from "@inertiajs/react";
import {
    ArrowRight,
    BookA,
    CheckCircle,
    Clock,
    Edit3,
    UsersRound,
    XCircle,
} from "lucide-react";
import AdminLayout from "@/layouts/AdminLayout";
import { type Word } from "@/types";

interface Props {
    stats: {
        total_words: number;
        approved_words: number;
        pending_words: number;
        total_users: number;
        total_themes: number;
    };
    pendingWords?: Word[];
}

function trunc(s: string, max = 25): string {
    return s.length > max ? s.slice(0, max) + "..." : s;
}

function normalizeFrench(word: Word): string {
    return (
        (word as unknown as { francais?: string }).francais ??
        (word as unknown as { french?: string }).french ??
        ""
    );
}

function normalizeEnglish(word: Word): string {
    return (
        (word as unknown as { anglais?: string }).anglais ??
        (word as unknown as { english?: string }).english ??
        ""
    );
}

function normalizeAuthorName(word: Word): string {
    return (
        (word as unknown as { author?: { name?: string } }).author?.name ??
        (word as unknown as { user?: { name?: string } }).user?.name ??
        "Inconnu"
    );
}

export default function Dashboard({ stats, pendingWords = [] }: Props) {
    const statCards = [
        {
            title: "Mots approuvés",
            value: stats.approved_words,
            icon: BookA,
            iconBg: "bg-[#EFE8E2]",
            iconColor: "text-[#4A4040]",
        },
        {
            title: "Propositions en attente",
            value: stats.pending_words,
            icon: Clock,
            iconBg: "bg-[#FBF9F8]",
            iconColor: "text-[#8A7B7B]",
        },
        {
            title: "Utilisateurs inscrits",
            value: stats.total_users,
            icon: UsersRound,
            iconBg: "bg-[#EFE8E2]",
            iconColor: "text-[#4A4040]",
        },
        {
            title: "Thèmes",
            value: stats.total_themes,
            icon: BookA,
            iconBg: "bg-[#FBF9F8]",
            iconColor: "text-[#8A7B7B]",
        },
    ];

    return (
        <AdminLayout title="Admin — Dashboard">
            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-black text-[#4A4040] mb-2 tracking-tight">
                        Vue d'ensemble
                    </h1>
                    <p className="text-[#8A7B7B] font-medium">
                        Bienvenue dans l'espace d'administration de Baatukaay.
                        Voici les dernières statistiques.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white rounded-[28px] p-6 border border-[#E7DED6] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.iconBg}`}
                                >
                                    <stat.icon
                                        size={22}
                                        className={stat.iconColor}
                                    />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[#8A7B7B] text-xs font-black uppercase tracking-[0.2em] mb-2">
                                    {stat.title}
                                </h3>
                                <p className="text-4xl font-black text-[#4A4040] leading-none">
                                    {stat.value.toLocaleString("fr-FR")}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white rounded-[32px] border border-[#E7DED6] shadow-sm overflow-hidden flex flex-col">
                        <div className="px-6 py-5 border-b border-[#E7DED6] flex items-center justify-between bg-white">
                            <div>
                                <h2 className="text-xl font-black text-[#4A4040]">
                                    Propositions récentes
                                </h2>
                                <p className="text-sm text-[#8A7B7B] font-medium mt-1">
                                    Gérez et modérez les suggestions de la
                                    communauté.
                                </p>
                            </div>
                            <Link
                                href="/admin/suggestions"
                                className="text-[#6F6464] hover:text-[#4A4040] flex items-center gap-2 text-sm font-bold transition-colors bg-[#FBF9F8] px-4 py-2 rounded-2xl border border-[#E7DED6]"
                            >
                                Voir tout <ArrowRight size={16} />
                            </Link>
                        </div>

                        <div className="flex-1 overflow-x-auto">
                            {pendingWords.length === 0 ? (
                                <div className="p-10 text-center text-[#8A7B7B] font-medium">
                                    Aucune proposition en attente.
                                </div>
                            ) : (
                                <table className="w-full text-left border-collapse min-w-max">
                                    <thead>
                                        <tr className="bg-[#FBF9F8] border-b border-[#E7DED6] text-[#8A7B7B] text-xs uppercase tracking-[0.2em] font-black">
                                            <th className="px-6 py-4">
                                                Mot (Wolof)
                                            </th>
                                            <th className="px-6 py-4">
                                                Traductions
                                            </th>
                                            <th className="px-6 py-4">
                                                Contributeur
                                            </th>
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E7DED6]">
                                        {pendingWords.map((word) => {
                                            const authorName =
                                                normalizeAuthorName(word);
                                            const french =
                                                normalizeFrench(word);
                                            const english =
                                                normalizeEnglish(word);
                                            const initial =
                                                authorName
                                                    ?.trim()
                                                    ?.charAt(0)
                                                    ?.toUpperCase() ?? "?";

                                            return (
                                                <tr
                                                    key={word.id}
                                                    className="hover:bg-[#FBF9F8]/60 transition-colors"
                                                >
                                                    <td className="px-6 py-4">
                                                        <span
                                                            className="font-black text-[#4A4040] text-base bg-[#EFE8E2] px-3 py-1.5 rounded-2xl inline-flex"
                                                            title={word.wolof}
                                                        >
                                                            {trunc(word.wolof)}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-col gap-1">
                                                            <span className="text-sm font-semibold text-[#4A4040] flex items-center gap-2">
                                                                <span className="text-[10px] font-black text-[#4A4040] bg-[#EFE8E2] px-2 py-1 rounded-lg uppercase tracking-wider">
                                                                    FR
                                                                </span>
                                                                {trunc(
                                                                    french,
                                                                ) || "—"}
                                                            </span>
                                                            <span className="text-sm font-semibold text-[#4A4040] flex items-center gap-2">
                                                                <span className="text-[10px] font-black text-[#8A7B7B] bg-white px-2 py-1 rounded-lg uppercase tracking-wider border border-[#E7DED6]">
                                                                    EN
                                                                </span>
                                                                {trunc(
                                                                    english,
                                                                ) || "—"}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-9 h-9 rounded-full bg-[#EFE8E2] flex items-center justify-center text-[#4A4040] font-black text-xs border border-[#E7DED6]">
                                                                {initial}
                                                            </div>
                                                            <div className="leading-tight">
                                                                <div
                                                                    className="text-sm text-[#4A4040] font-bold"
                                                                    title={
                                                                        authorName
                                                                    }
                                                                >
                                                                    {trunc(
                                                                        authorName,
                                                                    )}
                                                                </div>
                                                                <div className="text-xs text-[#8A7B7B] font-medium">
                                                                    {new Date(
                                                                        word.created_at,
                                                                    ).toLocaleDateString(
                                                                        "fr-FR",
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button
                                                                type="button"
                                                                className="p-2 text-[#4A4040] hover:bg-[#EFE8E2] rounded-2xl transition-colors border border-transparent hover:border-[#E7DED6]"
                                                                title="Approuver"
                                                                onClick={() =>
                                                                    router.patch(
                                                                        `/admin/suggestions/${word.id}/approve`,
                                                                    )
                                                                }
                                                            >
                                                                <CheckCircle
                                                                    size={20}
                                                                    strokeWidth={
                                                                        2.5
                                                                    }
                                                                />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="p-2 text-[#8C5D5D] hover:bg-[#FBF9F8] rounded-2xl transition-colors border border-transparent hover:border-[#E7DED6]"
                                                                title="Rejeter"
                                                                onClick={() =>
                                                                    router.patch(
                                                                        `/admin/suggestions/${word.id}/reject`,
                                                                    )
                                                                }
                                                            >
                                                                <XCircle
                                                                    size={20}
                                                                    strokeWidth={
                                                                        2.5
                                                                    }
                                                                />
                                                            </button>
                                                            <Link
                                                                href={`/admin/words?q=${encodeURIComponent(word.wolof)}`}
                                                                className="p-2 text-[#6F6464] hover:bg-[#FBF9F8] rounded-2xl transition-colors border border-transparent hover:border-[#E7DED6]"
                                                                title="Modifier"
                                                            >
                                                                <Edit3
                                                                    size={20}
                                                                    strokeWidth={
                                                                        2.5
                                                                    }
                                                                />
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-[32px] border border-[#E7DED6] shadow-sm p-6 flex flex-col justify-between">
                        <div>
                            <h2 className="text-xl font-black text-[#4A4040] mb-6">
                                Activité récente
                            </h2>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#EFE8E2] text-[#4A4040] flex items-center justify-center shrink-0 border border-[#E7DED6]">
                                        <BookA size={18} strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#4A4040]">
                                            {stats.total_words} mots au total
                                        </p>
                                        <p className="text-xs text-[#8A7B7B] font-medium mt-1">
                                            Statistique globale
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#FBF9F8] text-[#8A7B7B] flex items-center justify-center shrink-0 border border-[#E7DED6]">
                                        <Clock size={18} strokeWidth={2.5} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#4A4040]">
                                            {stats.pending_words} propositions à
                                            vérifier
                                        </p>
                                        <p className="text-xs text-[#8A7B7B] font-medium mt-1">
                                            En attente de modération
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#EFE8E2] text-[#4A4040] flex items-center justify-center shrink-0 border border-[#E7DED6]">
                                        <UsersRound
                                            size={18}
                                            strokeWidth={2.5}
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[#4A4040]">
                                            {stats.total_users} utilisateurs
                                        </p>
                                        <p className="text-xs text-[#8A7B7B] font-medium mt-1">
                                            Total inscrits
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/admin/suggestions"
                            className="mt-8 w-full bg-[#EFE8E2] hover:bg-[#FBF9F8] text-[#4A4040] font-black py-3 rounded-2xl transition-colors shadow-sm border border-[#E7DED6] text-center"
                        >
                            Ouvrir les propositions
                        </Link>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
