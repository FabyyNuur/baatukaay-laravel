import { Link, router } from "@inertiajs/react";
import { useMemo, useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import { type PaginatedData } from "@/types";

interface HomeWord {
    id: number;
    wolof: string;
    slug: string | null;
    french?: string;
    english?: string;
    francais?: string;
    anglais?: string;
}

interface Props {
    words: PaginatedData<HomeWord>;
    stats: {
        words: number;
        contributors: number;
    };
}

function formatCompact(value: number) {
    if (value >= 1000) {
        return `${(value / 1000).toFixed(1)}k+`;
    }
    return value.toString();
}

export default function Home({ words, stats }: Props) {
    const [searchQuery, setSearchQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const normalizedWords = useMemo(
        () =>
            words.data.map((word) => ({
                ...word,
                french: word.french ?? word.francais ?? "",
                english: word.english ?? word.anglais ?? "",
            })),
        [words.data],
    );

    const filteredWords = useMemo(
        () =>
            normalizedWords
                .filter((word) => {
                    const query = searchQuery.toLowerCase();
                    return (
                        word.wolof.toLowerCase().includes(query) ||
                        word.french.toLowerCase().includes(query) ||
                        word.english.toLowerCase().includes(query)
                    );
                })
                .slice(0, 5),
        [normalizedWords, searchQuery],
    );

    const handleSearch = () => {
        const query = searchQuery.trim();
        if (!query) return;
        router.get("/words", { q: query });
    };

    return (
        <AppLayout title="Accueil">
            <div className="flex flex-col gap-16 pb-16">
                <section className="relative w-full bg-[#EFE8E2] rounded-[40px] md:rounded-[60px] p-8 md:p-16 flex flex-col items-center justify-center text-center min-h-[520px]">
                    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none rounded-[40px] md:rounded-[60px]">
                        <div className="absolute top-[-15%] left-[-10%] w-[28rem] h-[28rem] bg-white/50 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-[-15%] right-[-10%] w-[28rem] h-[28rem] bg-[#D7C1A3]/40 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-md rounded-full text-[#8A7B7B] font-bold text-xs md:text-sm uppercase tracking-[0.25em] border border-white">
                            <span className="w-8 h-8 rounded-full bg-[#4A4040] text-white flex items-center justify-center">
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M9 18V5l12-2v13" />
                                    <circle cx="6" cy="18" r="3" />
                                    <circle cx="18" cy="16" r="3" />
                                </svg>
                            </span>
                            <span>Dictionnaire Wolof interactif</span>
                        </div>

                        <h1 className="mt-8 text-4xl md:text-6xl font-black text-[#4A4040] tracking-tight leading-[1.08]">
                            Explorez, apprenez et enrichissez la langue{" "}
                            <span className="text-[#8C5D5D] relative whitespace-nowrap">
                                Wolof
                                <svg
                                    className="absolute w-full h-3 -bottom-2 left-0 text-[#D7C1A3]"
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 5 Q 50 10 100 5"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        fill="transparent"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p className="mt-6 text-base md:text-lg text-[#8A7B7B] max-w-2xl font-medium">
                            La plateforme de reference pour decouvrir des
                            milliers de mots, leurs prononciations et
                            traductions.
                        </p>

                        <div className="w-full max-w-2xl relative mt-10">
                            <div
                                className={`bg-white rounded-full flex items-center p-2 shadow-xl border-2 transition-all duration-300 ${
                                    isFocused
                                        ? "border-[#8C5D5D] shadow-2xl scale-[1.02]"
                                        : "border-white"
                                }`}
                            >
                                <div className="pl-5 pr-3 text-[#8A7B7B]">
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-6 h-6"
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
                                <input
                                    type="text"
                                    placeholder="Rechercher un mot en Wolof, Francais ou Anglais..."
                                    className="bg-transparent border-none outline-none flex-1 text-base md:text-lg text-[#4A4040] placeholder:text-[#8A7B7B] py-4"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() =>
                                        setTimeout(
                                            () => setIsFocused(false),
                                            150,
                                        )
                                    }
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") {
                                            event.preventDefault();
                                            handleSearch();
                                        }
                                    }}
                                />
                                <button
                                    onClick={handleSearch}
                                    className="hidden md:inline-flex bg-[#4A4040] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#2A2020] transition-colors shadow-md items-center gap-2"
                                >
                                    Chercher
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {isFocused && searchQuery.length > 0 && (
                                <div className="absolute top-full mt-4 left-0 right-0 bg-white rounded-3xl shadow-2xl border border-[#EFE8E2] overflow-hidden z-50">
                                    {filteredWords.length > 0 ? (
                                        <div className="p-2">
                                            {filteredWords.map((word) => (
                                                <Link
                                                    key={word.id}
                                                    href={`/words/${
                                                        word.slug ?? word.id
                                                    }`}
                                                    className="p-4 hover:bg-[#FBF9F8] rounded-2xl cursor-pointer flex items-center justify-between group transition-colors"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-[#EFE8E2] rounded-full flex items-center justify-center text-[#4A4040]">
                                                            <svg
                                                                viewBox="0 0 24 24"
                                                                className="w-5 h-5"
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
                                                        <div>
                                                            <span className="font-bold text-lg text-[#4A4040]">
                                                                {word.wolof}
                                                            </span>
                                                            <span className="text-[#8A7B7B] ml-3 text-sm font-medium">
                                                                ({word.french} •{" "}
                                                                {word.english})
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        className="w-5 h-5 text-[#D7C1A3] group-hover:text-[#4A4040] transition-colors"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <path d="M5 12h14" />
                                                        <path d="m12 5 7 7-7 7" />
                                                    </svg>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-8 text-center flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-full bg-[#EFE8E2] text-[#8A7B7B] flex items-center justify-center mb-4">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    className="w-6 h-6"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <circle
                                                        cx="11"
                                                        cy="11"
                                                        r="8"
                                                    />
                                                    <path d="m21 21-4.3-4.3" />
                                                </svg>
                                            </div>
                                            <p className="text-[#8A7B7B] text-base font-medium">
                                                Aucun resultat pour "
                                                {searchQuery}"
                                            </p>
                                            <Link
                                                href="/words/create"
                                                className="mt-4 text-[#8C5D5D] font-bold hover:underline"
                                            >
                                                Proposer ce mot au dictionnaire
                                                ?
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    <Link
                        href="/words"
                        className="bg-white rounded-[40px] p-8 md:p-10 shadow-sm border border-[#EFE8E2] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#EFE8E2] rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110"></div>
                        <div className="w-16 h-16 bg-[#4A4040] text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-8 h-8"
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
                        <h2 className="text-2xl md:text-3xl font-black text-[#4A4040] mb-4">
                            Dictionnaire
                        </h2>
                        <p className="text-[#8A7B7B] grow text-base md:text-lg leading-relaxed">
                            Plus de 5000 mots avec traductions en francais et
                            anglais, exemples et prononciations.
                        </p>
                        <div className="mt-8 flex items-center text-[#4A4040] text-base md:text-lg font-bold group-hover:gap-3 transition-all">
                            Parcourir
                            <svg
                                viewBox="0 0 24 24"
                                className="w-5 h-5 ml-2"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </div>
                    </Link>

                    <Link
                        href="/games"
                        className="bg-[#8C5D5D] rounded-[40px] p-8 md:p-10 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110"></div>
                        <div className="w-16 h-16 bg-white text-[#8C5D5D] rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-8 h-8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect
                                    x="2"
                                    y="6"
                                    width="20"
                                    height="12"
                                    rx="4"
                                />
                                <path d="M6 12h4" />
                                <path d="M8 10v4" />
                                <circle cx="17" cy="11" r="1" />
                                <circle cx="19" cy="13" r="1" />
                            </svg>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
                            Jeux & Lecons
                        </h2>
                        <p className="text-white/80 flex-grow text-base md:text-lg leading-relaxed">
                            Apprenez le Wolof de facon ludique. Testez votre
                            vocabulaire avec nos mini-jeux visuels et auditifs.
                        </p>
                        <div className="mt-8 flex items-center text-white text-base md:text-lg font-bold group-hover:gap-3 transition-all">
                            Jouer maintenant
                            <svg
                                viewBox="0 0 24 24"
                                className="w-5 h-5 ml-2"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </div>
                    </Link>

                    <Link
                        href="/words/create"
                        className="bg-[#D7C1A3] rounded-[40px] p-8 md:p-10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110"></div>
                        <div className="w-16 h-16 bg-white text-[#8C5D5D] rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-8 h-8"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 3v18" />
                                <path d="M3 12h18" />
                            </svg>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-[#4A4040] mb-4">
                            Contribuer
                        </h2>
                        <p className="text-[#4A4040]/80 flex-grow text-base md:text-lg leading-relaxed font-medium">
                            La langue est vivante. Proposez de nouveaux mots et
                            aidez a enrichir notre base de donnees commune.
                        </p>
                        <div className="mt-8 flex items-center text-[#4A4040] text-base md:text-lg font-bold group-hover:gap-3 transition-all">
                            Participer
                            <svg
                                viewBox="0 0 24 24"
                                className="w-5 h-5 ml-2"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </div>
                    </Link>
                </section>

                <section className="bg-white rounded-[40px] p-8 md:p-12 border border-[#EFE8E2] shadow-sm flex flex-col lg:flex-row items-center gap-10">
                    <div className="flex-1">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#EFE8E2] text-[#8C5D5D] mb-6">
                            <svg
                                viewBox="0 0 24 24"
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M3 3v18h18" />
                                <path d="m6 15 4-4 4 4 6-6" />
                            </svg>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-[#4A4040] mb-4">
                            La communaute grandit
                        </h2>
                        <p className="text-[#8A7B7B] text-base md:text-lg mb-8 leading-relaxed">
                            Chaque jour, de nouveaux mots sont ajoutes par les
                            passionnes de la langue Wolof. Rejoignez des
                            milliers d'apprenants.
                        </p>

                        <div className="flex items-center gap-8">
                            <div>
                                <p className="text-3xl md:text-4xl font-black text-[#4A4040]">
                                    {formatCompact(stats.words)}
                                </p>
                                <p className="text-xs font-bold text-[#8A7B7B] uppercase tracking-wider mt-1">
                                    Mots valides
                                </p>
                            </div>
                            <div className="w-px bg-[#EFE8E2] h-10"></div>
                            <div>
                                <p className="text-3xl md:text-4xl font-black text-[#4A4040]">
                                    {formatCompact(stats.contributors)}
                                </p>
                                <p className="text-xs font-bold text-[#8A7B7B] uppercase tracking-wider mt-1">
                                    Contributeurs
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-[420px] bg-[#FBF9F8] rounded-[32px] p-8 border border-[#EFE8E2]">
                        <h3 className="font-bold text-[#4A4040] text-lg mb-6 flex items-center gap-3">
                            Mots populaires
                        </h3>
                        <div className="flex flex-col gap-4">
                            {normalizedWords.slice(0, 3).map((word, index) => (
                                <Link
                                    key={word.id}
                                    href={`/words/${word.slug ?? word.id}`}
                                    className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm cursor-pointer hover:border-[#D7C1A3] border border-transparent transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-[#D7C1A3] font-black text-xl">
                                            0{index + 1}
                                        </span>
                                        <div>
                                            <p className="font-bold text-[#4A4040] text-base">
                                                {word.wolof}
                                            </p>
                                            <p className="text-sm text-[#8A7B7B]">
                                                {word.french}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[#EFE8E2] flex items-center justify-center text-[#4A4040]">
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}
