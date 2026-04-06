import { Link, router } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type Word, type Theme, type PaginatedData } from "@/types";
import { CheckCircle, XCircle, Edit3, Clock } from "lucide-react";

interface Props {
    words: PaginatedData<Word> | Word[];
    themes: (Theme & { name?: string })[];
}

function trunc(s: string, max = 25): string {
    return s.length > max ? s.slice(0, max) + "..." : s;
}

function fr(w: any): string {
    return w.francais ?? w.french ?? "";
}
function en(w: any): string {
    return w.anglais ?? w.english ?? "";
}
function authorName(w: any): string {
    return w.author?.name ?? w.user?.name ?? "Inconnu";
}

export default function Index({ words }: Props) {
    const list: Word[] = Array.isArray(words) ? words : (words?.data ?? []);
    const pag = !Array.isArray(words) ? words : null;

    return (
        <AdminLayout title="Admin — Suggestions">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                        Propositions en attente
                    </h1>
                    <p className="text-[#8A7B7B] font-medium mt-1">
                        {pag?.meta?.total ?? list.length} mots à valider
                    </p>
                </div>

                {list.length === 0 ? (
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#EFE8E2] rounded-full mb-4">
                            <CheckCircle size={28} className="text-[#4A4040]" />
                        </div>
                        <p className="text-[#8A7B7B] font-bold text-lg">
                            Aucune proposition en attente
                        </p>
                        <p className="text-[#8A7B7B] text-sm mt-1">
                            Toutes les suggestions ont été traitées !
                        </p>
                    </div>
                ) : (
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[700px]">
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
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E7DED6]">
                                    {list.map((word: any) => (
                                        <tr
                                            key={word.id}
                                            className="hover:bg-[#FBF9F8]/60 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <span
                                                    className="font-black text-[#4A4040] bg-[#EFE8E2] px-3 py-1.5 rounded-2xl inline-flex text-base"
                                                    title={word.wolof}
                                                >
                                                    {trunc(word.wolof)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-sm font-semibold text-[#4A4040] flex items-center gap-2">
                                                        <span className="text-[10px] font-black bg-[#EFE8E2] px-2 py-0.5 rounded-lg uppercase tracking-wider">
                                                            FR
                                                        </span>
                                                        {trunc(fr(word)) || "—"}
                                                    </span>
                                                    <span className="text-sm font-semibold text-[#4A4040] flex items-center gap-2">
                                                        <span className="text-[10px] font-black text-[#8A7B7B] bg-white px-2 py-0.5 rounded-lg uppercase tracking-wider border border-[#E7DED6]">
                                                            EN
                                                        </span>
                                                        {trunc(en(word)) || "—"}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className="text-sm font-semibold text-[#6F6464]"
                                                    title={authorName(word)}
                                                >
                                                    {trunc(authorName(word))}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-[#8A7B7B] inline-flex items-center gap-1">
                                                    <Clock size={13} />
                                                    {new Date(
                                                        word.created_at,
                                                    ).toLocaleDateString(
                                                        "fr-FR",
                                                    )}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-1">
                                                    <button
                                                        onClick={() =>
                                                            router.patch(
                                                                `/admin/suggestions/${word.id}/approve`,
                                                            )
                                                        }
                                                        className="p-2 text-[#4A4040] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                        title="Approuver"
                                                    >
                                                        <CheckCircle
                                                            size={18}
                                                        />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            router.patch(
                                                                `/admin/suggestions/${word.id}/reject`,
                                                            )
                                                        }
                                                        className="p-2 text-[#8C5D5D] hover:bg-[#FBF9F8] rounded-xl transition-colors"
                                                        title="Rejeter"
                                                    >
                                                        <XCircle size={18} />
                                                    </button>
                                                    <Link
                                                        href={`/admin/words?q=${encodeURIComponent(word.wolof)}`}
                                                        className="p-2 text-[#6F6464] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                        title="Modifier"
                                                    >
                                                        <Edit3 size={18} />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {pag?.meta && pag.meta.last_page > 1 && (
                            <div className="px-6 py-4 border-t border-[#E7DED6] flex items-center justify-between bg-[#FBF9F8]">
                                <span className="text-sm text-[#8A7B7B] font-medium">
                                    {pag.meta.from} à {pag.meta.to} sur{" "}
                                    {pag.meta.total}
                                </span>
                                <div className="flex gap-2">
                                    {pag.links?.prev && (
                                        <Link
                                            href={pag.links.prev}
                                            className="px-4 py-2 bg-white border border-[#E7DED6] rounded-xl text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                        >
                                            Précédent
                                        </Link>
                                    )}
                                    {pag.links?.next && (
                                        <Link
                                            href={pag.links.next}
                                            className="px-4 py-2 bg-white border border-[#E7DED6] rounded-xl text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                        >
                                            Suivant
                                        </Link>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
