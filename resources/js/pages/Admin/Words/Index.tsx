import { Link, router } from "@inertiajs/react";
import {
    Plus,
    Search,
    Edit3,
    Trash2,
    CheckCircle,
    XCircle,
    Eye,
    ImageIcon,
    X as XIcon,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import { type Word, type Theme, type PaginatedData } from "@/types";

interface Props {
    words: PaginatedData<Word> | Word[];
    themes: Theme[];
}

function trunc(s: string, max = 25): string {
    return s.length > max ? s.slice(0, max) + "..." : s;
}

function fr(word: Word): string {
    return (
        (word as unknown as { francais?: string }).francais ??
        (word as unknown as { french?: string }).french ??
        ""
    );
}
function en(word: Word): string {
    return (
        (word as unknown as { anglais?: string }).anglais ??
        (word as unknown as { english?: string }).english ??
        ""
    );
}
function authorName(word: Word): string {
    return (
        (word as unknown as { author?: { name?: string } }).author?.name ??
        (word as unknown as { user?: { name?: string } }).user?.name ??
        "—"
    );
}

function themeName(theme: Theme): string {
    return (
        (theme as unknown as { name?: string }).name ??
        theme.name_french ??
        theme.slug
    );
}

const statusLabel: Record<string, { label: string; bg: string; text: string }> =
    {
        approved: {
            label: "Approuvé",
            bg: "bg-[#EFE8E2]",
            text: "text-[#4A4040]",
        },
        pending: {
            label: "En attente",
            bg: "bg-[#FBF9F8]",
            text: "text-[#8A7B7B]",
        },
        rejected: {
            label: "Rejeté",
            bg: "bg-[#F7F2EE]",
            text: "text-[#8C5D5D]",
        },
    };

export default function Index({ words, themes }: Props) {
    const MAX_VARIANTS = 3;
    const [search, setSearch] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get("q") ?? "";
    });
    const [searchField, setSearchField] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get("searchField") ?? "all";
    });
    const [filterOpen, setFilterOpen] = useState(false);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const firstRender = useRef(true);
    const filterMenuRef = useRef<HTMLDivElement | null>(null);
    const [editingWord, setEditingWord] = useState<Word | null>(null);
    const [editData, setEditData] = useState({
        wolof: "",
        francais: "",
        anglais: "",
        theme_id: "",
        status: "pending" as Word["status"],
        variants: [] as string[],
    });
    const [newVariant, setNewVariant] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);

    useEffect(() => {
        function onDocumentClick(event: MouseEvent) {
            if (
                filterMenuRef.current &&
                !filterMenuRef.current.contains(event.target as Node)
            ) {
                setFilterOpen(false);
            }
        }

        function onEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setFilterOpen(false);
            }
        }

        document.addEventListener("mousedown", onDocumentClick);
        document.addEventListener("keydown", onEscape);

        return () => {
            document.removeEventListener("mousedown", onDocumentClick);
            document.removeEventListener("keydown", onEscape);
        };
    }, []);

    useEffect(() => {
        // Skip the initial render so we don't fire a request on mount
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            const q = search.trim();
            const params: Record<string, string> = {};

            if (q) {
                params.q = q;
            }

            if (searchField !== "all") {
                params.searchField = searchField;
            }

            router.get("/admin/words", params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 350);
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, [search, searchField]);

    function handleDelete(word: Word) {
        if (confirm(`Supprimer le mot "${word.wolof}" ?`)) {
            router.delete(`/admin/words/${word.id}`);
        }
    }

    function addVariant() {
        const trimmed = newVariant.trim();
        if (
            !trimmed ||
            editData.variants.includes(trimmed) ||
            editData.variants.length >= MAX_VARIANTS
        ) {
            return;
        }
        setEditData((prev) => ({
            ...prev,
            variants: [...prev.variants, trimmed],
        }));
        setNewVariant("");
    }

    function removeVariant(index: number) {
        setEditData((prev) => ({
            ...prev,
            variants: prev.variants.filter((_, i) => i !== index),
        }));
    }

    function openEditModal(word: Word) {
        const existingVariants = (
            (word as any).variants?.map((v: any) => v.variant) ?? []
        ).slice(0, MAX_VARIANTS);

        setEditingWord(word);
        setEditData({
            wolof: word.wolof ?? "",
            francais: fr(word),
            anglais: en(word),
            theme_id: word.theme_id ? String(word.theme_id) : "",
            status: word.status,
            variants: existingVariants,
        });
        setNewVariant("");
    }

    function closeEditModal() {
        if (savingEdit) return;
        setEditingWord(null);
    }

    function submitEdit() {
        if (!editingWord || savingEdit) return;

        setSavingEdit(true);
        router.put(
            `/admin/words/${editingWord.id}`,
            {
                wolof: editData.wolof,
                francais: editData.francais,
                anglais: editData.anglais,
                theme_id: editData.theme_id || null,
                status: editData.status,
                variants: editData.variants,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setSavingEdit(false),
                onSuccess: () => setEditingWord(null),
            },
        );
    }

    // Handle both Laravel paginator flat format and API resource format
    const raw = words as any;
    const list: Word[] = Array.isArray(words) ? words : (raw?.data ?? []);
    const total: number = raw?.meta?.total ?? raw?.total ?? list.length;
    const from: number | null = raw?.meta?.from ?? raw?.from ?? null;
    const to: number | null = raw?.meta?.to ?? raw?.to ?? null;
    const lastPage: number = raw?.meta?.last_page ?? raw?.last_page ?? 1;
    const currentPage: number =
        raw?.meta?.current_page ?? raw?.current_page ?? 1;
    const prevUrl: string | null =
        raw?.links?.prev ?? raw?.prev_page_url ?? null;
    const nextUrl: string | null =
        raw?.links?.next ?? raw?.next_page_url ?? null;

    return (
        <AdminLayout title="Admin — Mots">
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Gestion des mots
                        </h1>
                        <p className="text-[#8A7B7B] font-medium mt-1">
                            {total} mots au total
                        </p>
                    </div>
                    <Link
                        href="/admin/words/create"
                        className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-5 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm"
                    >
                        <Plus size={18} /> Ajouter un mot
                    </Link>
                </div>

                {/* Search */}
                <div ref={filterMenuRef} className="relative max-w-md w-full">
                    <div className="relative w-full">
                        <Search
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A7B7B]"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Rechercher un mot..."
                            className="w-full bg-white rounded-2xl py-3 pl-11 pr-12 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] placeholder:text-[#8A7B7B]"
                        />

                        <button
                            type="button"
                            onClick={() => setFilterOpen((open) => !open)}
                            className={`absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                                searchField === "all"
                                    ? "text-[#8A7B7B] hover:bg-[#FBF9F8]"
                                    : "text-[#4A4040] bg-[#EFE8E2]"
                            }`}
                            aria-label="Choisir le champ de recherche"
                            aria-haspopup="menu"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="w-4.5 h-4.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
                            </svg>
                        </button>
                    </div>

                    {filterOpen && (
                        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-20 w-full rounded-2xl border border-[#E7DED6] bg-white shadow-xl overflow-hidden">
                            {[
                                { value: "all", label: "Tous les champs" },
                                { value: "wolof", label: "Wolof" },
                                { value: "francais", label: "Français" },
                                { value: "anglais", label: "Anglais" },
                            ].map((item) => {
                                const active = searchField === item.value;

                                return (
                                    <button
                                        key={item.value}
                                        type="button"
                                        onClick={() => {
                                            setSearchField(item.value);
                                            setFilterOpen(false);
                                        }}
                                        className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors ${
                                            active
                                                ? "bg-[#EFE8E2] text-[#4A4040] font-bold"
                                                : "bg-white text-[#4A4040] hover:bg-[#FBF9F8]"
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        {active && (
                                            <span className="text-xs font-black uppercase tracking-[0.15em] text-[#8A7B7B]">
                                                Actif
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-200">
                            <thead>
                                <tr className="bg-[#FBF9F8] border-b border-[#E7DED6] text-[#8A7B7B] text-xs uppercase tracking-[0.2em] font-black">
                                    <th className="px-6 py-4">Image</th>
                                    <th className="px-6 py-4">Mot (Wolof)</th>
                                    <th className="px-6 py-4">Traductions</th>
                                    <th className="px-6 py-4">Thème</th>
                                    <th className="px-6 py-4">Contributeur</th>
                                    <th className="px-6 py-4">Statut</th>
                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E7DED6]">
                                {list.map((word) => {
                                    const status =
                                        statusLabel[word.status] ??
                                        statusLabel.pending;
                                    return (
                                        <tr
                                            key={word.id}
                                            className="hover:bg-[#FBF9F8]/60 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                {(() => {
                                                    const imgs =
                                                        (word as any).images ??
                                                        [];
                                                    const first = imgs[0];
                                                    if (first?.image_path) {
                                                        const src =
                                                            first.image_path.startsWith(
                                                                "http",
                                                            )
                                                                ? first.image_path
                                                                : `/storage/${first.image_path}`;
                                                        return (
                                                            <img
                                                                src={src}
                                                                alt={word.wolof}
                                                                className="w-10 h-10 rounded-xl object-cover border border-[#E7DED6]"
                                                            />
                                                        );
                                                    }
                                                    return (
                                                        <div className="w-10 h-10 rounded-xl bg-[#EFE8E2] flex items-center justify-center">
                                                            <ImageIcon
                                                                size={16}
                                                                className="text-[#8A7B7B]"
                                                            />
                                                        </div>
                                                    );
                                                })()}
                                            </td>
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
                                                    title={
                                                        (
                                                            word as unknown as {
                                                                theme?: {
                                                                    name?: string;
                                                                };
                                                            }
                                                        ).theme?.name ??
                                                        word.theme
                                                            ?.name_french ??
                                                        "—"
                                                    }
                                                >
                                                    {trunc(
                                                        (
                                                            word as unknown as {
                                                                theme?: {
                                                                    name?: string;
                                                                };
                                                            }
                                                        ).theme?.name ??
                                                            word.theme
                                                                ?.name_french ??
                                                            "—",
                                                    )}
                                                </span>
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
                                                <span
                                                    className={`text-xs font-black px-3 py-1 rounded-full ${status.bg} ${status.text}`}
                                                >
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-1">
                                                    <Link
                                                        href={`/words/${word.slug ?? word.id}`}
                                                        className="p-2 text-[#8A7B7B] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                        title="Voir"
                                                    >
                                                        <Eye size={18} />
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(word)
                                                        }
                                                        className="p-2 text-[#6F6464] hover:bg-[#EFE8E2] rounded-xl transition-colors"
                                                        title="Modifier"
                                                    >
                                                        <Edit3 size={18} />
                                                    </button>
                                                    {word.status ===
                                                        "pending" && (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    router.patch(
                                                                        `/admin/words/${word.id}/approve`,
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
                                                                        `/admin/words/${word.id}/reject`,
                                                                    )
                                                                }
                                                                className="p-2 text-[#8C5D5D] hover:bg-[#FBF9F8] rounded-xl transition-colors"
                                                                title="Rejeter"
                                                            >
                                                                <XCircle
                                                                    size={18}
                                                                />
                                                            </button>
                                                        </>
                                                    )}
                                                    <button
                                                        onClick={() =>
                                                            handleDelete(word)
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
                                            colSpan={7}
                                            className="px-6 py-12 text-center text-[#8A7B7B] font-medium"
                                        >
                                            Aucun mot trouvé.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {lastPage > 1 && (
                        <div className="px-6 py-4 border-t border-[#E7DED6] flex items-center justify-between bg-[#FBF9F8]">
                            <span className="text-sm text-[#8A7B7B] font-medium">
                                Page {currentPage} sur {lastPage} — {from} à{" "}
                                {to} sur {total} résultats
                            </span>
                            <div className="flex gap-2">
                                {prevUrl && (
                                    <Link
                                        href={prevUrl}
                                        className="px-4 py-2 bg-white border border-[#E7DED6] rounded-xl text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                    >
                                        Précédent
                                    </Link>
                                )}
                                {nextUrl && (
                                    <Link
                                        href={nextUrl}
                                        className="px-4 py-2 bg-white border border-[#E7DED6] rounded-xl text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                    >
                                        Suivant
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {editingWord && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        role="dialog"
                        aria-modal="true"
                    >
                        <button
                            type="button"
                            className="absolute inset-0 bg-[#2A2020]/45"
                            onClick={closeEditModal}
                            aria-label="Fermer"
                        />

                        <div className="relative w-full max-w-2xl rounded-[28px] border border-[#E7DED6] bg-white shadow-2xl">
                            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7DED6]">
                                <div>
                                    <h2 className="text-xl font-black text-[#4A4040]">
                                        Modifier le mot
                                    </h2>
                                    <p className="text-sm text-[#8A7B7B]">
                                        {editingWord.wolof}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    className="p-2 rounded-xl text-[#6F6464] hover:bg-[#EFE8E2]"
                                    title="Fermer"
                                >
                                    <XIcon size={18} />
                                </button>
                            </div>

                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Wolof
                                    </label>
                                    <input
                                        type="text"
                                        value={editData.wolof}
                                        onChange={(e) =>
                                            setEditData((prev) => ({
                                                ...prev,
                                                wolof: e.target.value,
                                            }))
                                        }
                                        className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Français
                                    </label>
                                    <input
                                        type="text"
                                        value={editData.francais}
                                        onChange={(e) =>
                                            setEditData((prev) => ({
                                                ...prev,
                                                francais: e.target.value,
                                            }))
                                        }
                                        className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Anglais
                                    </label>
                                    <input
                                        type="text"
                                        value={editData.anglais}
                                        onChange={(e) =>
                                            setEditData((prev) => ({
                                                ...prev,
                                                anglais: e.target.value,
                                            }))
                                        }
                                        className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Thème
                                    </label>
                                    <select
                                        value={editData.theme_id}
                                        onChange={(e) =>
                                            setEditData((prev) => ({
                                                ...prev,
                                                theme_id: e.target.value,
                                            }))
                                        }
                                        className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                    >
                                        <option value="">— Aucun —</option>
                                        {themes.map((theme) => (
                                            <option
                                                key={theme.id}
                                                value={theme.id}
                                            >
                                                {themeName(theme)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Statut
                                    </label>
                                    <select
                                        value={editData.status}
                                        onChange={(e) =>
                                            setEditData((prev) => ({
                                                ...prev,
                                                status: e.target
                                                    .value as Word["status"],
                                            }))
                                        }
                                        className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                    >
                                        <option value="pending">
                                            En attente
                                        </option>
                                        <option value="approved">
                                            Approuvé
                                        </option>
                                        <option value="rejected">Rejeté</option>
                                    </select>
                                </div>

                                {/* Variantes orthographiques */}
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2">
                                        Variantes orthographiques
                                    </label>
                                    <p className="text-xs text-[#8A7B7B] mb-3">
                                        Ajoutez les variantes (avec/sans
                                        accents, orthographes alternatives)
                                    </p>

                                    {editData.variants.length > 0 && (
                                        <div className="space-y-2 mb-3">
                                            {editData.variants.map(
                                                (variant, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-2 bg-[#EFE8E2] px-4 py-2 rounded-2xl"
                                                    >
                                                        <span className="flex-1 font-medium text-[#4A4040]">
                                                            {variant}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                removeVariant(i)
                                                            }
                                                            className="p-1 text-[#8C5D5D] hover:bg-white rounded transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newVariant}
                                            onChange={(e) =>
                                                setNewVariant(e.target.value)
                                            }
                                            onKeyPress={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    addVariant();
                                                }
                                            }}
                                            placeholder="Ex: kaway, kaawaar"
                                            className="w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3]"
                                        />
                                        <button
                                            type="button"
                                            onClick={addVariant}
                                            className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-4 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shrink-0"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-4 border-t border-[#E7DED6] flex items-center justify-end gap-3 bg-[#FBF9F8] rounded-b-[28px]">
                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    className="px-4 py-2 rounded-xl border border-[#E7DED6] bg-white text-[#4A4040] font-bold hover:bg-[#EFE8E2]"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="button"
                                    onClick={submitEdit}
                                    disabled={savingEdit}
                                    className="px-4 py-2 rounded-xl bg-[#4A4040] text-white font-bold hover:bg-[#2A2020] disabled:opacity-60"
                                >
                                    {savingEdit
                                        ? "Enregistrement..."
                                        : "Enregistrer"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
