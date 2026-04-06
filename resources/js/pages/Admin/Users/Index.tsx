import { Link, router } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type User, type PaginatedData } from "@/types";
import { Edit3, Trash2, Shield, UserCheck, Users, Plus } from "lucide-react";

interface Props {
    users: PaginatedData<User> | User[];
}

const roleBadge: Record<
    string,
    { label: string; bg: string; text: string; icon: typeof Shield }
> = {
    admin: {
        label: "Admin",
        bg: "bg-[#F7F2EE]",
        text: "text-[#8C5D5D]",
        icon: Shield,
    },
    moderator: {
        label: "Modérateur",
        bg: "bg-[#EFE8E2]",
        text: "text-[#6F6464]",
        icon: UserCheck,
    },
    contributor: {
        label: "Contributeur",
        bg: "bg-[#FBF9F8]",
        text: "text-[#8A7B7B]",
        icon: Users,
    },
};

function trunc(s: string, max = 25): string {
    return s.length > max ? s.slice(0, max) + "..." : s;
}

export default function Index({ users }: Props) {
    function handleDelete(user: User) {
        if (confirm(`Supprimer l'utilisateur "${user.name}" ?`)) {
            router.delete(`/admin/users/${user.id}`);
        }
    }

    const list: User[] = Array.isArray(users) ? users : (users?.data ?? []);
    const pag = !Array.isArray(users) ? users : null;

    return (
        <AdminLayout title="Admin — Utilisateurs">
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Gestion des utilisateurs
                        </h1>
                        <p className="text-[#8A7B7B] font-medium mt-1">
                            {pag?.meta?.total ?? list.length} utilisateurs
                        </p>
                    </div>
                    <Link
                        href="/admin/users/create"
                        className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-5 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm"
                    >
                        <Plus size={18} /> Ajouter un utilisateur
                    </Link>
                </div>

                <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-175">
                            <thead>
                                <tr className="bg-[#FBF9F8] border-b border-[#E7DED6] text-[#8A7B7B] text-xs uppercase tracking-[0.2em] font-black">
                                    <th className="px-6 py-4">Nom</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Rôle</th>
                                    <th className="px-6 py-4">Inscrit le</th>
                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E7DED6]">
                                {list.map((user) => {
                                    const badge =
                                        roleBadge[user.role] ??
                                        roleBadge.contributor;
                                    const BadgeIcon = badge.icon;
                                    return (
                                        <tr
                                            key={user.id}
                                            className="hover:bg-[#FBF9F8]/60 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-[#EFE8E2] flex items-center justify-center text-sm font-black text-[#4A4040]">
                                                        {user.name
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>
                                                    <span
                                                        className="font-bold text-[#4A4040]"
                                                        title={user.name}
                                                    >
                                                        {trunc(user.name)}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className="text-sm font-medium text-[#6F6464]"
                                                    title={user.email}
                                                >
                                                    {trunc(user.email)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full ${badge.bg} ${badge.text}`}
                                                >
                                                    <BadgeIcon size={12} />{" "}
                                                    {badge.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-[#8A7B7B]">
                                                    {new Date(
                                                        user.created_at,
                                                    ).toLocaleDateString(
                                                        "fr-FR",
                                                    )}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link
                                                        href={`/admin/users/${user.id}/edit`}
                                                        className="p-2 text-[#6F6464] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                        title="Modifier"
                                                    >
                                                        <Edit3 size={18} />
                                                    </Link>
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(user)
                                                        }
                                                        className="p-2 text-[#8C5D5D] hover:bg-[#FBF9F8] rounded-xl transition-colors"
                                                        title="Supprimer"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {list.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-6 py-12 text-center text-[#8A7B7B] font-medium"
                                        >
                                            Aucun utilisateur trouvé.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {pag?.meta && pag.meta.last_page > 1 && (
                        <div className="px-6 py-4 border-t border-[#E7DED6] flex items-center justify-between bg-[#FBF9F8]">
                            <span className="text-sm text-[#8A7B7B] font-medium">
                                Affichage de {pag.meta.from} à {pag.meta.to} sur{" "}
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
            </div>
        </AdminLayout>
    );
}
