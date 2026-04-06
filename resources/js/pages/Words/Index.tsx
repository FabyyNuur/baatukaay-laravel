import { Link, router } from "@inertiajs/react";
import { useEffect, useMemo, useRef, useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { type Word, type PaginatedData } from "@/types";

interface Props {
    words: PaginatedData<Word>;
    filters?: {
        q?: string;
        searchField?: string;
    };
}

type DictionaryWord = {
    id: number;
    wolof: string;
    french: string;
    english: string;
    slug: string | null;
};

function truncateText(text: string, maxLength = 30): string {
    const normalized = text.trim();
    if (normalized.length <= maxLength) {
        return normalized;
    }

    return `${normalized.slice(0, maxLength)}...`;
}

export default function Index({ words, filters }: Props) {
    const [searchQuery, setSearchQuery] = useState(filters?.q ?? "");
    const [searchField, setSearchField] = useState(
        filters?.searchField ?? "all",
    );
    const [filterOpen, setFilterOpen] = useState(false);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const filterMenuRef = useRef<HTMLDivElement | null>(null);
    const firstRender = useRef(true);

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
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            const q = searchQuery.trim();
            const params: Record<string, string> = {};

            if (q) {
                params.q = q;
            }

            if (searchField !== "all") {
                params.searchField = searchField;
            }

            router.get("/words", params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 300);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [searchQuery, searchField]);

    const normalizedWords = useMemo<DictionaryWord[]>(
        () =>
            words.data.map((word) => ({
                id: word.id,
                wolof: word.wolof,
                french:
                    (word as unknown as { francais?: string }).francais ??
                    (word as unknown as { french?: string }).french ??
                    "",
                english:
                    (word as unknown as { anglais?: string }).anglais ??
                    (word as unknown as { english?: string }).english ??
                    "",
                slug: word.slug,
            })),
        [words.data],
    );

    const groupedWords = useMemo(() => {
        return normalizedWords.reduce<Record<string, DictionaryWord[]>>(
            (accumulator, word) => {
                let letter = word.wolof.charAt(0).toUpperCase();
                if (!/^[A-Z]$/.test(letter)) {
                    letter = "-";
                }

                if (!accumulator[letter]) {
                    accumulator[letter] = [];
                }

                accumulator[letter].push(word);
                return accumulator;
            },
            {},
        );
    }, [normalizedWords]);

    const sortedLetters = useMemo(() => {
        return Object.keys(groupedWords).sort((a, b) => {
            if (a === "-") return -1;
            if (b === "-") return 1;
            return a.localeCompare(b);
        });
    }, [groupedWords]);

    const raw = words as any;
    const total: number = raw?.meta?.total ?? words.data.length;
    const from: number | null = raw?.meta?.from ?? null;
    const to: number | null = raw?.meta?.to ?? null;
    const lastPage: number = raw?.meta?.last_page ?? 1;
    const currentPage: number = raw?.meta?.current_page ?? 1;
    const prevUrl: string | null = raw?.links?.prev ?? null;
    const nextUrl: string | null = raw?.links?.next ?? null;
    const activeFieldLabel =
        searchField === "wolof"
            ? "Wolof"
            : searchField === "francais"
              ? "Français"
              : searchField === "anglais"
                ? "Anglais"
                : "Tous les champs";

    return (
        <AppLayout title="Dictionnaire">
            <div className="flex flex-col gap-8 h-full pb-8">
                <div className="bg-[#EFE8E2] rounded-4xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] mb-2">
                            Dictionnaire
                        </h1>
                        <p className="text-[#8A7B7B]">
                            Explorez plus de 5000 mots et expressions en Wolof.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div
                            ref={filterMenuRef}
                            className="flex flex-col gap-2 w-full md:w-auto md:min-w-88 relative"
                        >
                            <div className="relative w-full">
                                <svg
                                    viewBox="0 0 24 24"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A7B7B] w-4.5 h-4.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Chercher un mot..."
                                    className="w-full bg-white rounded-full py-3 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#8C5D5D] placeholder:text-[#8A7B7B] shadow-sm"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setFilterOpen((open) => !open)
                                    }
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
                                        {
                                            value: "all",
                                            label: "Tous les champs",
                                        },
                                        { value: "wolof", label: "Wolof" },
                                        {
                                            value: "francais",
                                            label: "Français",
                                        },
                                        { value: "anglais", label: "Anglais" },
                                    ].map((item) => {
                                        const active =
                                            searchField === item.value;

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
                    </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-white rounded-4xl border border-[#EFE8E2]/50 shadow-sm px-5 py-4">
                    <div>
                        <p className="text-sm font-black text-[#4A4040]">
                            {total} mots trouvés
                        </p>
                        <p className="text-xs text-[#8A7B7B] mt-1">
                            Recherche sur: {activeFieldLabel}
                            {searchQuery.trim()
                                ? ` · "${searchQuery.trim()}"`
                                : ""}
                        </p>
                    </div>
                    <div className="text-sm text-[#8A7B7B] font-medium">
                        Affichage {from ?? 0} à {to ?? 0} sur {total}
                    </div>
                </div>

                <div className="space-y-8">
                    {sortedLetters.length > 0 ? (
                        sortedLetters.map((letter) => (
                            <section key={letter} className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-2xl bg-[#4A4040] text-white flex items-center justify-center font-black text-lg shadow-sm">
                                        {letter}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-black text-[#4A4040] leading-tight">
                                            {letter === "-"
                                                ? "Autres caractères"
                                                : `Mots commençant par ${letter}`}
                                        </h2>
                                        <p className="text-xs text-[#8A7B7B] font-medium mt-0.5">
                                            {groupedWords[letter].length} mot
                                            {groupedWords[letter].length > 1
                                                ? "s"
                                                : ""}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                                    {groupedWords[letter].map((word) => (
                                        <Link
                                            key={word.id}
                                            href={`/words/${word.slug ?? word.id}`}
                                            className="group flex flex-col gap-4 bg-white rounded-4xl p-5 shadow-sm border border-[#EFE8E2]/50 hover:shadow-md hover:border-[#D7C1A3] transition-all"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <p className="font-black text-[#4A4040] text-lg leading-tight wrap-break-word">
                                                        {truncateText(
                                                            word.wolof,
                                                            30,
                                                        )}
                                                    </p>
                                                    <p className="text-xs text-[#8A7B7B] mt-1 uppercase tracking-[0.16em] font-bold">
                                                        Mot
                                                    </p>
                                                </div>
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    className="w-4 h-4 text-[#8A7B7B] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                                    <path d="M4 4v15.5" />
                                                    <path d="M20 4v15.5" />
                                                    <path d="M8 4v15" />
                                                </svg>
                                            </div>

                                            <div className="flex flex-col gap-2 border-t border-[#EFE8E2] pt-4">
                                                <div className="flex items-start gap-2">
                                                    <span className="text-[10px] font-black bg-[#EFE8E2] px-2 py-0.5 rounded-lg uppercase tracking-wider text-[#4A4040] shrink-0">
                                                        FR
                                                    </span>
                                                    <span className="text-[#6F6464] text-xs leading-relaxed">
                                                        {truncateText(
                                                            word.french,
                                                            30,
                                                        ) || "—"}
                                                    </span>
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <span className="text-[10px] font-black bg-white px-2 py-0.5 rounded-lg uppercase tracking-wider text-[#8A7B7B] border border-[#E7DED6] shrink-0">
                                                        EN
                                                    </span>
                                                    <span className="text-[#6F6464] text-xs leading-relaxed">
                                                        {truncateText(
                                                            word.english,
                                                            30,
                                                        ) || "—"}
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        ))
                    ) : (
                        <div className="col-span-full text-center text-[#8A7B7B] py-20 bg-white rounded-4xl border border-[#EFE8E2]/50">
                            <div className="w-20 h-20 bg-[#EFE8E2] rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-8 h-8 text-[#4A4040]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                            </div>
                            <p className="text-xl font-bold text-[#4A4040] mb-2">
                                Aucun mot trouve
                            </p>
                            <p>
                                Essayez une orthographe differente pour "
                                {searchQuery}"
                            </p>
                        </div>
                    )}
                </div>

                {lastPage > 1 && (
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white rounded-4xl border border-[#EFE8E2]/50 shadow-sm px-5 py-4">
                        <span className="text-sm text-[#8A7B7B] font-medium">
                            Page {currentPage} sur {lastPage} — {from} à {to}{" "}
                            sur {total} résultats
                        </span>
                        <div className="flex items-center gap-2">
                            {prevUrl && (
                                <Link
                                    href={prevUrl}
                                    className="px-4 py-2 rounded-xl bg-[#FBF9F8] border border-[#E7DED6] text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                >
                                    Précédent
                                </Link>
                            )}
                            {nextUrl && (
                                <Link
                                    href={nextUrl}
                                    className="px-4 py-2 rounded-xl bg-[#FBF9F8] border border-[#E7DED6] text-sm font-bold text-[#4A4040] hover:bg-[#EFE8E2] transition-colors"
                                >
                                    Suivant
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
