import { Link, router } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type Theme } from "@/types";
import { Plus, Edit3, Trash2, ImageIcon } from "lucide-react";

interface Props {
    themes: ((Theme & { name?: string }) | any)[];
}

function trunc(s: string, max = 25): string {
    return s.length > max ? s.slice(0, max) + "..." : s;
}

function tName(t: any): string {
    return t.name ?? t.name_french ?? "—";
}

export default function Index({ themes }: Props) {
    function handleDelete(theme: any) {
        if (confirm(`Supprimer le thème "${tName(theme)}" ?`)) {
            router.delete(`/admin/themes/${theme.id}`);
        }
    }

    const list = Array.isArray(themes) ? themes : ((themes as any)?.data ?? []);

    return (
        <AdminLayout title="Admin — Thèmes">
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Gestion des thèmes
                        </h1>
                        <p className="text-[#8A7B7B] font-medium mt-1">
                            {list.length} thèmes
                        </p>
                    </div>
                    <Link
                        href="/admin/themes/create"
                        className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-5 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm"
                    >
                        <Plus size={18} /> Nouveau thème
                    </Link>
                </div>

                <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#FBF9F8] border-b border-[#E7DED6] text-[#8A7B7B] text-xs uppercase tracking-[0.2em] font-black">
                                    <th className="px-6 py-4">Image</th>
                                    <th className="px-6 py-4">Nom</th>
                                    <th className="px-6 py-4">Slug</th>
                                    <th className="px-6 py-4">Mots</th>
                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E7DED6]">
                                {list.map((theme: any) => (
                                    <tr
                                        key={theme.id}
                                        className="hover:bg-[#FBF9F8]/60 transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            {theme.image_path ? (
                                                <img
                                                    src={
                                                        theme.image_path.startsWith(
                                                            "http",
                                                        )
                                                            ? theme.image_path
                                                            : `/storage/${theme.image_path}`
                                                    }
                                                    alt={tName(theme)}
                                                    className="w-10 h-10 rounded-xl object-cover border border-[#E7DED6]"
                                                />
                                            ) : (
                                                <div className="w-10 h-10 rounded-xl bg-[#EFE8E2] flex items-center justify-center">
                                                    <ImageIcon
                                                        size={16}
                                                        className="text-[#8A7B7B]"
                                                    />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className="font-black text-[#4A4040] text-base"
                                                title={tName(theme)}
                                            >
                                                {trunc(tName(theme))}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className="text-sm font-medium text-[#8A7B7B] bg-[#FBF9F8] px-2 py-1 rounded-lg"
                                                title={theme.slug ?? "—"}
                                            >
                                                {trunc(theme.slug ?? "—")}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-bold text-[#4A4040] bg-[#EFE8E2] px-3 py-1 rounded-full">
                                                {theme.words_count ?? "—"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-1">
                                                <Link
                                                    href={`/admin/themes/${theme.id}/edit`}
                                                    className="p-2 text-[#6F6464] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                    title="Modifier"
                                                >
                                                    <Edit3 size={18} />
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        handleDelete(theme)
                                                    }
                                                    className="p-2 text-[#8C5D5D] hover:bg-[#FBF9F8] rounded-xl transition-colors"
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {list.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-6 py-12 text-center text-[#8A7B7B] font-medium"
                                        >
                                            Aucun thème trouvé.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
